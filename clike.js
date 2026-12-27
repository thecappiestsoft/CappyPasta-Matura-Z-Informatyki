/* CappyPasta - Matura z informatyki: C++, Java i C# w przeglądarce.
   Silnik: CappySharp z CappyPasta - Algorytmy (vendor/kapisharp, licencja MIT, © 2026 CappySoft.pl) – pliki silnika są
   skopiowane bez zmian. Ten plik dodaje tylko to, czego wymaga matura: czytanie plików z danymi i zapis plików z wynikami.
     C#   – prawdziwe File.ReadAllLines / StreamReader / StreamWriter (wirtualny system plików CappySharp).
     C++  – ifstream/ofstream zamieniane na istringstream/ostringstream (te same numery linii w komunikatach).
     Java – Scanner(new File), BufferedReader(FileReader), PrintWriter/FileWriter zamieniane na odpowiedniki CappyJavy.
   API: KCL.run(lang, code, files, {stdin, timeout}) -> Promise<{ok, out, err, line, files, ms}>                       */
(function (G) {
  const ENGINE = ['cs/lexer.js', 'cs/parser.js', 'cs/runtime.js', 'cs/builtins.js', 'cs/check.js', 'cs/mstest.js',
    'java/jtrans.js', 'java/jruntime.js', 'java/junit.js',
    'cpp/ctrans.js', 'cpp/cemit.js', 'cpp/cproject.js', 'cpp/cruntime.js', 'cpp/cstd.js', 'cpp/cpptest.js'];
  const _t = typeof window !== 'undefined' && window._t || (s => s);   // w Workerze tekst jest po polsku, tłumaczy go app.js
  const MARK = '@@KAPIPLIK@@';            // początek bufora ostringstream / linii Javy, który ma trafić do pliku
  const MAIN = { cpp: 'main.cpp', java: 'Main.java', cs: 'Program.cs' };

  const lit = s => JSON.stringify(String(s).replace(/\r/g, '').replace(/[\u0000-\u0008\u000b-\u001f]/g, ''));
  const getFile = (files, name) => {
    const k = Object.keys(files).find(f => f === name || f.toLowerCase() === String(name).toLowerCase().replace(/^.*[\\/]/, ''));
    return k === undefined ? null : files[k];
  };
  // komentarze i napisy zastępujemy spacjami tylko na potrzeby wyszukiwania (pozycje się nie zmieniają)
  const mask = src => src.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));

  /* ---------- C++ ---------- */
  function prepCpp(src, files, missing) {
    let s = src;
    const ins = new Set(), outs = new Set();
    const nameOf = (raw) => { const n = raw.replace(/^.*[\\/]/, ''); if (getFile(files, n) === null) missing.add(n); return n; };
    s = s.replace(/#include\s*<fstream>/g, '#include <sstream>');
    // ifstream we("dane.txt");  fstream we("dane.txt", ios::in);
    s = s.replace(/\b(?:std::)?i?fstream(\s+)([A-Za-z_]\w*)\s*\(\s*"([^"]*)"\s*(?:,[^)]*)?\)/g, (m, sp, v, f) => { ins.add(v); const c = getFile(files, nameOf(f)); return 'std::istringstream' + sp + v + '(' + lit(c === null ? '' : c) + ')'; });
    s = s.replace(/\b(?:std::)?ofstream(\s+)([A-Za-z_]\w*)\s*\(\s*"([^"]*)"\s*(?:,[^)]*)?\)/g, (m, sp, v, f) => { outs.add(v); return 'std::ostringstream' + sp + v + '(' + lit(MARK + f.replace(/^.*[\\/]/, '') + MARK) + ')'; });
    // ifstream we;  ... we.open("dane.txt");
    s = s.replace(/\b(?:std::)?(i?f|of)stream(\s+)([A-Za-z_]\w*)\s*;/g, (m, k, sp, v) => { (k === 'of' ? outs : ins).add(v); return (k === 'of' ? 'std::ostringstream' : 'std::istringstream') + sp + v + ';'; });
    s = s.replace(/\b([A-Za-z_]\w*)\s*\.\s*open\s*\(\s*"([^"]*)"\s*(?:,[^)]*)?\)/g, (m, v, f) => {
      if (ins.has(v)) { const c = getFile(files, nameOf(f)); return v + '.str(' + lit(c === null ? '' : c) + ')'; }
      if (outs.has(v)) return v + '.str(' + lit(MARK + f.replace(/^.*[\\/]/, '') + MARK) + ')';
      return m;
    });
    for (const v of [...ins, ...outs]) {
      s = s.replace(new RegExp('\\b' + v + '\\s*\\.\\s*close\\s*\\(\\s*\\)', 'g'), v + '.clear()');
      s = s.replace(new RegExp('\\b' + v + '\\s*\\.\\s*is_open\\s*\\(\\s*\\)', 'g'), 'true');
    }
    return s;
  }

  /* ---------- Java ---------- */
  function prepJava(src, files, missing) {
    let s = src;
    const nameOf = (raw) => { const n = raw.replace(/^.*[\\/]/, ''); if (getFile(files, n) === null) missing.add(n); return n; };
    const content = f => { const c = getFile(files, nameOf(f)); return lit(c === null ? '' : c); };
    const readers = new Set(), writers = new Map(), fileVars = new Map();
    s = s.replace(/^[ \t]*import\s+java\.(io|nio)\.[\w.*]+\s*;/gm, m => ' '.repeat(m.length));
    // wyjątki plikowe Javy -> Exception (CappyJava ich nie zna, a w przeglądarce plik zawsze istnieje)
    s = s.replace(/\b(?:java\.io\.)?(?:FileNotFoundException|IOException|UncheckedIOException)\b/g, m => /throws/.test(m) ? m : 'Exception');
    // PrintWriter pw = new PrintWriter("wyniki.txt");  FileWriter / BufferedWriter(new FileWriter(...)) / PrintWriter(new FileWriter(...))
    s = s.replace(/\b(?:PrintWriter|FileWriter|BufferedWriter|PrintStream)(\s+)([A-Za-z_]\w*)\s*=\s*new\s+(?:(?:PrintWriter|BufferedWriter|PrintStream)\s*\(\s*)*(?:new\s+(?:FileWriter|File)\s*\(\s*)?"([^"]*)"[^;]*/g, (m, sp, v, f) => {
      writers.set(v, f.replace(/^.*[\\/]/, '')); return 'int' + sp + v + ' = 0';
    });
    // File f = new File("dane.txt");
    s = s.replace(/\bFile(\s+)([A-Za-z_]\w*)\s*=\s*new\s+File\s*\(\s*"([^"]*)"\s*\)/g, (m, sp, v, f) => { fileVars.set(v, f); return 'String' + sp + v + ' = ' + content(f); });
    s = s.replace(/new\s+File\s*\(\s*"([^"]*)"\s*\)/g, (m, f) => content(f));
    // Files.readAllLines(Paths.get("dane.txt")) / Path.of
    s = s.replace(/Files\s*\.\s*readAllLines\s*\(\s*(?:Paths\s*\.\s*get|Path\s*\.\s*of)\s*\(\s*"([^"]*)"\s*\)\s*\)/g, (m, f) => { const c = getFile(files, nameOf(f)); const lines = (c || '').replace(/\r/g, '').split('\n'); if (lines.length && lines[lines.length - 1] === '') lines.pop(); return 'new ArrayList<String>(Arrays.asList(' + (lines.length ? lines.map(lit).join(', ') : '') + '))'; });
    // BufferedReader br = new BufferedReader(new FileReader("dane.txt"));
    s = s.replace(/\b(?:BufferedReader|FileReader)(\s+)([A-Za-z_]\w*)\s*=\s*new\s+(?:BufferedReader\s*\(\s*new\s+FileReader|FileReader)\s*\(\s*("([^"]*)"|[A-Za-z_]\w*)\s*\)\s*\)?/g, (m, sp, v, arg, f) => {
      readers.add(v); const text = f !== undefined ? content(f) : (fileVars.has(arg) ? arg : lit(''));
      return 'Scanner' + sp + v + ' = new Scanner(' + text + ')';
    });
    for (const v of readers) {
      s = s.replace(new RegExp('\\b' + v + '\\s*\\.\\s*readLine\\s*\\(\\s*\\)', 'g'), '(' + v + '.hasNextLine() ? ' + v + '.nextLine() : null)');
      s = s.replace(new RegExp('\\b' + v + '\\s*\\.\\s*ready\\s*\\(\\s*\\)', 'g'), v + '.hasNextLine()');
    }
    for (const [v, f] of writers) {
      const pre = lit(MARK + f + MARK);
      s = s.replace(new RegExp('\\b' + v + '\\s*\\.\\s*(println|print|printf|format|write|append)\\s*\\(', 'g'), (m, meth) => {
        if (meth === 'printf' || meth === 'format') return 'System.out.print(' + pre + ' + String.format(';
        return 'System.out.' + (meth === 'println' ? 'println' : 'print') + '(' + pre + ' + (';
      });
      s = s.replace(new RegExp('\\b' + v + '\\s*\\.\\s*(close|flush)\\s*\\(\\s*\\)', 'g'), v + ' = 0');
      s = s.replace(new RegExp('\\b' + v + '\\s*\\.\\s*newLine\\s*\\(\\s*\\)', 'g'), 'System.out.print(' + pre + ' + "\\n")');
    }
    // dopisane "(" wyżej trzeba domknąć: println(X + (args)) -> dodajemy ")" przed końcowym ")"
    if (writers.size) s = closeWrapped(s, MARK);
    return s;
  }
  // po wstawieniu „System.out.print(MARK + (” trzeba dodać jeden nawias zamykający w miejscu końca wywołania
  function closeWrapped(s, mark) {
    const key = lit(mark).slice(0, -1); let out = '', i = 0;
    while (true) {
      const j = s.indexOf(key, i); if (j < 0) { out += s.slice(i); break; }
      const open = s.indexOf(' + (', j); const open2 = s.indexOf(' + String.format(', j);
      const o = [open, open2].filter(x => x >= 0).reduce((a, b) => Math.min(a, b), Infinity);
      if (o === Infinity) { out += s.slice(i); break; }
      let k = s.indexOf('(', o) + 1, depth = 1, q = null;
      for (; k < s.length && depth > 0; k++) { const ch = s[k]; if (q) { if (ch === '\\') k++; else if (ch === q) q = null; } else if (ch === '"' || ch === "'") q = ch; else if (ch === '(') depth++; else if (ch === ')') depth--; }
      // k stoi tuż za nawiasem zamykającym argumentów; jeśli argumentów nie było, wstawiamy pusty napis
      const inner = s.slice(s.indexOf('(', o) + 1, k - 1);
      out += s.slice(i, s.indexOf('(', o) + 1) + (inner.trim() ? inner : '""') + '))';
      i = k;
    }
    return out;
  }

  /* ---------- przechwytywanie plików wyjściowych ---------- */
  let CUR = null;   // { it, outFiles }
  function hook(CS) {
    if (CS.__kapiHook) return; CS.__kapiHook = true;
    const ib = CS.installBuiltins;
    CS.installBuiltins = function (it) { const r = ib.apply(this, arguments); if (CUR) { CUR.it = it; Object.assign(it.files, CUR.inFiles); } return r; };
    const P = CS.Interp.prototype;
    const w = P.write;
    P.write = function (t) {
      if (CUR && typeof t === 'string' && t.indexOf(MARK) >= 0) {
        // linia Javy: MARK nazwa MARK treść
        const re = new RegExp(MARK.replace(/[@]/g, '@') + '([^@]+)' + MARK, 'g');
        let rest = '', last = 0, m; let file = null;
        while ((m = re.exec(t))) { if (file === null) rest += t.slice(last, m.index); else CUR.outFiles[file] = (CUR.outFiles[file] || '') + t.slice(last, m.index); file = m[1]; last = re.lastIndex; }
        if (file !== null) CUR.outFiles[file] = (CUR.outFiles[file] || '') + t.slice(last); else rest += t.slice(last);
        if (rest) return w.call(this, rest); return;
      }
      return w.apply(this, arguments);
    };
    const ce = P.cemit;
    if (ce) P.cemit = function (s, t) { if (CUR && s && typeof s.buf === 'string' && s.buf.startsWith(MARK)) CUR.streams.add(s); return ce.apply(this, arguments); };
  }
  function collectCpp() {
    for (const s of CUR.streams) {
      const m = /^@@KAPIPLIK@@([^@]+)@@KAPIPLIK@@/.exec(s.buf); if (!m) continue;
      CUR.outFiles[m[1]] = (CUR.outFiles[m[1]] || '') + s.buf.slice(m[0].length);
    }
  }

  // wykonanie (w Workerze albo – gdy Worker jest niedostępny, np. file:// – w głównym wątku)
  function execute(CS, lang, code, files, stdin, maxSteps) {
    hook(CS);
    const missing = new Set();
    const main = MAIN[lang];
    let src = code;
    if (lang === 'cpp') src = prepCpp(code, files, missing);
    if (lang === 'java') src = prepJava(code, files, missing);
    CUR = { it: null, inFiles: lang === 'cs' ? Object.assign({}, files) : {}, outFiles: {}, streams: new Set() };
    const fn = { cpp: 'cppscript', java: 'jscript', cs: 'script' }[lang];
    const t0 = Date.now();
    let r;
    try { r = CS[fn]({ [main]: src }, main, stdin || '', { maxSteps: maxSteps || 400000000, echo: false }); }
    catch (e) { r = { err: String(e && e.message || e) }; }
    if (lang === 'cpp') collectCpp();
    const outFiles = CUR.outFiles;
    if (lang === 'cs' && CUR.it) for (const k of Object.keys(CUR.it.files)) if (!(k in files) || CUR.it.files[k] !== files[k]) outFiles[k] = CUR.it.files[k];
    CUR = null;
    const res = { ok: !r.err, out: r.out || '', err: r.err || '', line: r.line || null, files: outFiles, ms: Date.now() - t0, phase: r.phase || '' };
    if (res.err && /maximum number of steps|steps|zbyt wiele kroków/i.test(res.err)) res.err += _t('\nProgram wykonał zbyt wiele kroków – sprawdź, czy pętla się kończy.');
    if (missing.size) res.warn = _t('Nie ma plików: ') + [...missing].join(', ') + _t(' (dostępne: ') + Object.keys(files).join(', ') + ').';
    return res;
  }

  // ---- w Workerze ----
  if (typeof document === 'undefined' && typeof importScripts === 'function') {
    G.onmessage = (e) => {
      const d = e.data;
      if (d.t === 'init') { try { importScripts(...ENGINE.map(f => d.base + f)); postMessage({ t: 'ready' }); } catch (err) { postMessage({ t: 'fail', m: String(err) }); } return; }
      if (d.t === 'run') postMessage({ t: 'res', id: d.id, r: execute(G.CS, d.lang, d.code, d.files, d.stdin, d.maxSteps) });
    };
    G.KCL_PREP = { prepCpp, prepJava };
    return;
  }
  if (typeof document === 'undefined') { G.KCL_TEST = { execute, prepCpp, prepJava }; return; }

  // ---- w stronie ----
  const here = (document.currentScript && document.currentScript.src) || location.href;
  const BASE = new URL('vendor/kapisharp/', here).href;
  let worker = null, ready = null, seq = 0, state = 'idle', inline = false;
  const waiting = {}, listeners = new Set();
  const setState = s => { state = s; listeners.forEach(f => { try { f(s); } catch (e) { } }); };
  function loadInline() {
    if (G.CS && G.CS.cppscript) return Promise.resolve();
    return ENGINE.reduce((p, f) => p.then(() => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = BASE + f; sc.onload = res; sc.onerror = () => rej(new Error(_t('Nie udało się wczytać ') + f)); document.head.appendChild(sc); })), Promise.resolve());
  }
  function boot() {
    if (ready) return ready;
    setState('loading');
    ready = new Promise((res, rej) => {
      try {
        worker = new Worker(here);
        worker.onmessage = ev => {
          const m = ev.data;
          if (m.t === 'ready') { setState('ready'); res(); }
          else if (m.t === 'fail') { worker.terminate(); worker = null; inline = true; loadInline().then(() => { setState('ready'); res(); }, e => { setState('fail'); rej(e); }); }
          else if (m.t === 'res') { const w = waiting[m.id]; if (w) { clearTimeout(w.timer); delete waiting[m.id]; w.res(m.r); } }
        };
        worker.onerror = (e) => { e.preventDefault && e.preventDefault(); if (state !== 'loading') return; try { worker.terminate(); } catch (x) { } worker = null; inline = true; loadInline().then(() => { setState('ready'); res(); }, er => { setState('fail'); rej(er); }); };
        worker.postMessage({ t: 'init', base: BASE });
      } catch (e) { inline = true; loadInline().then(() => { setState('ready'); res(); }, er => { setState('fail'); rej(er); }); }
    });
    return ready;
  }
  function stop() {
    if (worker) { try { worker.terminate(); } catch (e) { } worker = null; ready = null; }
    for (const id in waiting) { clearTimeout(waiting[id].timer); waiting[id].res({ ok: false, out: '', err: _t('Program zatrzymany.'), files: {} }); delete waiting[id]; }
    setState('idle');
  }
  async function run(lang, code, files, opts) {
    opts = opts || {};
    await boot();
    setState('busy');
    if (inline) {
      await new Promise(r => setTimeout(r, 30));
      const r = execute(G.CS, lang, code, files || {}, opts.stdin, 60000000);
      setState('ready'); return r;
    }
    const timeout = opts.timeout || 20000;
    return new Promise(res => {
      const id = ++seq;
      waiting[id] = { res, timer: setTimeout(() => { delete waiting[id]; stop(); res({ ok: false, out: '', err: _t('Przekroczono limit czasu (') + Math.round(timeout / 1000) + _t(' s). Sprawdź, czy pętla się kończy, albo czy algorytm nie jest zbyt wolny.'), files: {} }); }, timeout) };
      worker.postMessage({ t: 'run', id, lang, code, files: files || {}, stdin: opts.stdin || '' });
    }).then(r => { if (state === 'busy') setState('ready'); return r; });
  }
  G.KCL = { run, boot, stop, onState(f) { listeners.add(f); return () => listeners.delete(f); }, get state() { return state; },
    LANGS: { cpp: 'C++ (CappyC++)', java: 'Java (CappyJava)', cs: 'C# (CappySharp)' } };
})(typeof globalThis !== 'undefined' ? globalThis : this);
