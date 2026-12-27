/* CappyPasta - Matura z informatyki: logika aplikacji (drzewo zadań, edytor, uruchamianie, sprawdzanie). */
{
const K = window.KAPI, TS = K.tasks;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (n, cls) => '<svg class="i' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
const KEY = 'kapipasta-matura-v1';
const TYPE = { py: ['py', _t('Program (Python, C++, Java, C#)'), _t('KOD')], sql: ['sql', 'SQL'], ark: ['ark', _t('Arkusz')], quiz: ['quiz', 'Test'], info: ['info', 'Info'] };
let S = { cur: TS[0].id, code: {}, sql: {}, ark: {}, ans: {}, done: {}, big: false, pre: false, lang: 'py' };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') S = Object.assign(S, s); } catch (e) { /* bez pamięci */ }
let saveT = 0, toastT = 0, cur = 0, sqlTab = 0, running = false, ark = null, errLine = 0;
const up = {};                      // wgrane pliki: up[id][nazwa] = tekst (tylko w pamięci)
const sample = {}, tables = {}, setups = {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bez pamięci */ } };
const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(save, 300); };
const task = () => TS[cur];
const hasQ = (t) => t.q && t.q.length > 0;
const filesOf = (t) => { if (!t.files) return {}; if (!sample[t.id]) sample[t.id] = t.files(); return Object.assign({}, sample[t.id], up[t.id] || {}); };
const tableOf = (t) => tables[t.id] || (tables[t.id] = t.table());
const setupOf = (t) => setups[t.id] || (setups[t.id] = t.setup());

/* ---------- języki programowania ----------
   Python: Pyodide (pyrun.js). C++, Java, C#: CappySharp z CappyPasta - Algorytmy (clike.js + vendor/kapisharp). */
const LANG = {
  py: { name: 'Python', file: 'rozwiazanie.py', matura: true },
  cpp: { name: 'C++', file: 'main.cpp', matura: true },
  java: { name: 'Java', file: 'Main.java', matura: true },
  cs: { name: 'C#', file: 'Program.cs', matura: false },
};
const lang = () => (LANG[S.lang] ? S.lang : 'py');
const codeKey = (t, l) => (l || lang()) === 'py' ? t.id : t.id + '@' + (l || lang());
function starterOf(t, l) {
  l = l || lang();
  if (l === 'py') return t.starter || '';
  const names = Object.keys(t.files ? (sample[t.id] || (sample[t.id] = t.files())) : {});
  const f = names[0] || 'dane.txt';
  const more = names.length > 1 ? names.slice(1).join(', ') : '';
  const title = t.title.replace(/\*\//g, '');
  if (l === 'cpp') return '// ' + title + ' — C++\n' + (more ? _t('// Pozostałe pliki: ') + more + '\n' : '') +
    '#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ifstream plik("' + f + _t('");\n    string linia;\n    int ile = 0;\n    while (getline(plik, linia)) {\n        ile++;\n        // tu przetwarzaj kolejne wiersze\n    }\n    cout << "Wierszy: " << ile << endl;\n    return 0;\n}\n');
  if (l === 'java') return '// ' + title + ' — Java\n' + (more ? _t('// Pozostałe pliki: ') + more + '\n' : '') +
    'import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Scanner plik = new Scanner(new File("' + f + _t('"));\n        int ile = 0;\n        while (plik.hasNextLine()) {\n            String linia = plik.nextLine();\n            ile++;\n            // tu przetwarzaj kolejne wiersze\n        }\n        System.out.println("Wierszy: " + ile);\n    }\n}\n');
  return '// ' + title + _t(' — C# (ćwiczenie; na maturze C# jest niedozwolony)\n') + (more ? _t('// Pozostałe pliki: ') + more + '\n' : '') +
    'using System;\nusing System.IO;\n\nclass Program\n{\n    static void Main()\n    {\n        string[] wiersze = File.ReadAllLines("' + f + _t('");\n        int ile = 0;\n        foreach (string linia in wiersze)\n        {\n            ile++;\n            // tu przetwarzaj kolejne wiersze\n        }\n        Console.WriteLine("Wierszy: " + ile);\n    }\n}\n');
}
const codeOf = (t) => { const v = S.code[codeKey(t)]; return v !== undefined ? v : starterOf(t); };

/* ---------- toast ---------- */
function toast(msg, okIcon) { const t = $('#toast'); t.innerHTML = (okIcon ? ic('check') : '') + '<span>' + esc(msg) + '</span>'; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200); }

/* ---------- drzewo ---------- */
function renderTree() {
  const done = TS.filter(t => S.done[t.id]).length, total = TS.filter(hasQ).length;
  $('#ptxt').textContent = done + '/' + total; $('#pbar').style.width = (total ? done / total * 100 : 0) + '%';
  $('#treeSum').textContent = TS.length + _t(' pozycji');
  $('#tlist').innerHTML = K.CATS.map(c => {
    const ls = TS.filter(t => t.cat === c.id), d = ls.filter(t => S.done[t.id]).length, q = ls.filter(hasQ).length;
    const open = ls.some(t => t.id === task().id) || !S.closed || !S.closed[c.id];
    return '<details class="fold" data-c="' + c.id + '"' + (open ? ' open' : '') + '><summary>' + ic('arr', 'ar') + ic('fold', 'fd') + esc(c.name) + '<span class="cnt">' + (q ? d + '/' + q : '') + '</span></summary><ul>' +
      ls.map(t => { const i = TS.indexOf(t), ty = TYPE[t.kind]; return '<li><button class="row' + (i === cur ? ' cur' : '') + '" type="button" data-i="' + i + '"' + (i === cur ? ' aria-current="true"' : '') + '><span class="ty ' + ty[0] + '" title="' + ty[1] + '">' + (ty[2] || ty[0].toUpperCase()) + '</span><span class="nm">' + esc(t.title) + '</span>' + (S.done[t.id] ? ic('check', 'ok') + _t('<span class="vh">ukończone</span>') : '') + '</button></li>'; }).join('') + '</ul></details>';
  }).join('');
}
$('#tlist').addEventListener('click', e => { const b = e.target.closest('.row'); if (b) { go(+b.dataset.i); if (matchMedia('(max-width:1180px)').matches) { $('#tree').classList.remove('open'); $('#bTree').setAttribute('aria-expanded', 'false'); } } });
$('#tlist').addEventListener('toggle', e => { const d = e.target.closest('.fold'); if (!d) return; S.closed = S.closed || {}; S.closed[d.dataset.c] = !d.open; saveSoon(); }, true);

/* ---------- edytor ---------- */
const ta = $('#ta'), hl = $('#hl'), gut = $('#gut');
const PYK = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
const PYB = new Set('print range len int str float list dict set tuple open sum min max sorted abs map zip enumerate input round ord chr any all reversed bool pow divmod'.split(' '));
const SQK = new Set('SELECT FROM WHERE AND OR NOT ORDER BY GROUP HAVING JOIN INNER LEFT ON AS DESC ASC LIMIT DISTINCT COUNT SUM AVG MIN MAX ROUND LIKE IN IS NULL BETWEEN UNION CASE WHEN THEN ELSE END INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE'.split(' '));
const PYT = /(#.*$)|("""[\s\S]*?"""|'''[\s\S]*?'''|[fr]?"(?:[^"\\]|\\.)*"?|[fr]?'(?:[^'\\]|\\.)*'?)|(\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_À-ſ][\wÀ-ſ]*)|([^\s\w"'#]+)/g;
const CLT = /(\/\/.*$|\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(\b\d[\d_]*(?:\.\d+)?[fFlLdDmMuU]*\b)|([A-Za-z_À-ſ][\wÀ-ſ]*)|([^\s\w"'\/]+|\/)/g;
const CLK = new Set('auto bool break case catch char class const continue default delete do double else enum extern false float for foreach friend if in inline int long namespace new null nullptr private protected public return short signed sizeof static string struct switch template this throw throws true try typedef typename unsigned using var virtual void while import package final boolean byte extends implements interface super readonly out ref is as base override sealed decimal'.split(' '));
const CLB = new Set('cout cin endl cerr getline vector map set pair sort swap max min abs sqrt pow ifstream ofstream fstream to_string stoi System String Integer Long Math Scanner ArrayList HashMap List Dictionary Console File StreamReader StreamWriter Convert Array Arrays Collections StringBuilder printf println'.split(' '));
const SQT = /(--.*$)|('(?:[^']|'')*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_À-ſ][\wÀ-ſ]*)|([^\s\w'-]+|-)/g;
function highlight(src, sql, cl) {
  const R = sql ? SQT : cl ? CLT : PYT;
  return src.split('\n').map(line => {
    let o = '', i = 0;
    line.replace(R, (m, cm, st, nu, id, sy, off) => {
      o += esc(line.slice(i, off)); i = off + m.length;
      let c = '';
      if (cm) c = 'c'; else if (st) c = 's'; else if (nu) c = 'n'; else if (sy) c = 'o';
      else if (sql) c = SQK.has(id.toUpperCase()) ? 'k' : '';
      else if (cl) c = CLK.has(id) ? 'k' : CLB.has(id) ? 't' : /^\s*\(/.test(line.slice(off + m.length)) ? 'f' : '';
      else if (PYK.has(id)) c = 'k'; else if (PYB.has(id)) c = 't'; else if (/^\s*\(/.test(line.slice(off + m.length))) c = 'f';
      o += c ? '<span class="' + c + '">' + esc(m) + '</span>' : esc(m);
      return m;
    });
    return o + esc(line.slice(i));
  }).join('\n') + '\n';
}
const LH = () => parseFloat(getComputedStyle(ta).lineHeight) || 22;
function paint() {
  const t = task(), sql = t.kind === 'sql';
  hl.innerHTML = highlight(ta.value, sql, t.kind === 'py' && lang() !== 'py');
  const n = ta.value.split('\n').length, line = ta.value.slice(0, ta.selectionStart).split('\n').length;
  let g = ''; for (let i = 1; i <= n; i++) g += '<div class="' + (i === errLine ? 'x' : i === line ? 'c' : '') + '">' + i + '</div>';
  gut.innerHTML = g; sync();
  const col = ta.selectionStart - ta.value.lastIndexOf('\n', ta.selectionStart - 1);
  $('#cpos').textContent = line + ' : ' + col;
  $('#cl').style.top = (8 + (line - 1) * LH() - ta.scrollTop) + 'px';
  const xl = $('#xl'); if (errLine) { xl.style.display = 'block'; xl.style.top = (8 + (errLine - 1) * LH() - ta.scrollTop) + 'px'; } else xl.style.display = 'none';
}
function sync() { hl.parentElement.scrollTop = ta.scrollTop; hl.parentElement.scrollLeft = ta.scrollLeft; gut.scrollTop = ta.scrollTop; const line = ta.value.slice(0, ta.selectionStart).split('\n').length; $('#cl').style.top = (8 + (line - 1) * LH() - ta.scrollTop) + 'px'; if (errLine) $('#xl').style.top = (8 + (errLine - 1) * LH() - ta.scrollTop) + 'px'; }
ta.addEventListener('scroll', sync);
ta.addEventListener('input', () => { errLine = 0; storeCode(); paint(); });
['click', 'keyup'].forEach(ev => ta.addEventListener(ev, paint));
let escOut = false;
ta.addEventListener('keydown', e => {
  if (e.key === 'Escape') { escOut = true; return; }
  if (e.key === 'Tab' && !escOut) {
    e.preventDefault();
    const s = ta.selectionStart, en = ta.selectionEnd, v = ta.value;
    if (e.shiftKey) { const ls = v.lastIndexOf('\n', s - 1) + 1; if (v.slice(ls, ls + 4) === '    ') { ta.setRangeText('', ls, ls + 4, 'preserve'); } }
    else ta.setRangeText('    ', s, en, 'end');
    ta.dispatchEvent(new Event('input')); return;
  }
  if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && task().kind === 'py') {
    e.preventDefault();
    const s = ta.selectionStart, v = ta.value, ls = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(ls, s);
    let ind = (line.match(/^\s*/) || [''])[0]; if (lang() === 'py' ? /:\s*$/.test(line) : /\{\s*$/.test(line)) ind += '    ';
    ta.setRangeText('\n' + ind, s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input'));
  }
  escOut = false;
});
function storeCode() {
  const t = task();
  if (t.kind === 'py') S.code[codeKey(t)] = ta.value;
  else if (t.kind === 'sql') { S.sql[t.id] = S.sql[t.id] || []; S.sql[t.id][sqlTab] = ta.value; }
  saveSoon();
}
function setEditor(v) { ta.value = v; ta.scrollTop = 0; errLine = 0; paint(); }

/* ---------- panel dolny ---------- */
function bottomTab(which) {
  const o = which === 'out';
  $('#tOut').setAttribute('aria-selected', o); $('#tRes').setAttribute('aria-selected', !o);
  $('#tOut').tabIndex = o ? 0 : -1; $('#tRes').tabIndex = o ? -1 : 0;
  $('#pOut').hidden = !o; $('#pRes').hidden = o;
}
$('#tOut').addEventListener('click', () => bottomTab('out'));
$('#tRes').addEventListener('click', () => bottomTab('res'));
$('#bClr').addEventListener('click', () => { $('#out').innerHTML = ''; });
const out = (html) => { $('#out').innerHTML = html; bottomTab('out'); };
function rtable(set, max) {
  if (!set) return _t('<span class="in">(zapytanie nie zwróciło wierszy)</span>');
  const rows = set.values.slice(0, max || 200);
  return '<table class="rt"><thead><tr>' + set.columns.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(v => '<td' + (typeof v === 'number' ? ' class="n"' : '') + '>' + esc(v === null ? 'NULL' : v) + '</td>').join('') + '</tr>').join('') + '</tbody></table>' + (set.values.length > rows.length ? '<span class="in">… i ' + (set.values.length - rows.length) + _t(' kolejnych wierszy</span>') : '<span class="in">' + set.values.length + _t(' wierszy</span>'));
}

/* ---------- Python: stan ---------- */
KPY.onState((st, err) => {
  const m = { idle: '', loading: _t('Python: wczytywanie (ok. 10 MB, tylko za pierwszym razem)…'), ready: _t('Python gotowy'), error: _t('Python: błąd wczytywania') };
  if (lang() === 'py') $('#pyState').textContent = m[st] || ''; if (st === 'error' && err) out('<span class="er">' + esc(err) + '</span>');
});
KCL.onState(st => {
  const m = { idle: '', loading: LANG[lang()].name + _t(': wczytywanie interpretera…'), ready: LANG[lang()].name + _t(' gotowy (CappySharp)'), busy: LANG[lang()].name + _t(': program działa…'), fail: _t('Nie udało się wczytać interpretera') };
  if (lang() !== 'py') $('#pyState').textContent = m[st] || '';
});
function engState() { const l = lang(); $('#pyState').textContent = l === 'py' ? ({ ready: _t('Python gotowy'), loading: _t('Python: wczytywanie…') }[KPY.state] || '') : (KCL.state === 'ready' ? LANG[l].name + _t(' gotowy (CappySharp)') : ''); }

/* ---------- uruchamianie ---------- */
async function runCode() {
  const t = task();
  if (t.kind === 'py') {
    if (running) return;
    running = true; $('#bRun').disabled = true; $('#bStop').disabled = false;
    const l = lang();
    const note = l === 'py' ? (KPY.state !== 'ready' ? _t(' (pierwsze uruchomienie wczytuje Pythona — chwilę to potrwa)') : '') : ' (' + LANG[l].name + _t(' — interpreter CappySharp w przeglądarce)');
    out(_t('<span class="in">▶ Uruchamiam program…') + note + '</span>');
    const t0 = performance.now();
    const r = l === 'py' ? await KPY.run(ta.value, filesOf(t), { timeout: 20000 }) : await KCL.run(l, ta.value, filesOf(t), { timeout: 60000 });
    running = false; $('#bRun').disabled = false; $('#bStop').disabled = true;
    const ms = Math.round(performance.now() - t0);
    let h = r.out ? esc(r.out) + '\n' : '';
    if (!r.ok) { errLine = r.line || 0; h += '<span class="er">' + esc(_t(r.err)) + '</span>\n'; }
    else h += _t('<span class="okc">✓ Program zakończył działanie (') + ms + ' ms).</span>\n';
    for (const [n, c] of Object.entries(r.files || {})) h += _t('\n<span class="in">— plik utworzony przez program: ') + esc(n) + ' —</span>\n' + esc(c.length > 4000 ? c.slice(0, 4000) + '\n…' : c);
    if (r.warn) h += '\n<span class="er">' + esc(_t(r.warn)) + '</span>\n';
    if (!r.out && r.ok && !Object.keys(r.files || {}).length) h = _t('<span class="in">(program nic nie wypisał — użyj ') + ({ py: 'print()', cpp: 'cout', java: 'System.out.println()', cs: 'Console.WriteLine()' }[l]) + ')</span>\n' + h;
    if (l === 'cs') h += _t('\n<span class="in">Uwaga: C# nie jest dozwolony na maturze (dozwolone: C/C++, Java, Python).</span>');
    out(h); paint();
  } else if (t.kind === 'sql') {
    out(_t('<span class="in">▶ Wykonuję zapytanie…</span>'));
    const r = await KSQL.run(setupOf(t), ta.value);
    if (!r.ok) out(_t('<span class="er">Błąd SQL: ') + esc(_t(r.err)) + '</span>');
    else out(r.sets.length ? r.sets.map(s => rtable(s)).join('') : _t('<span class="in">(zapytanie nie zwróciło wierszy)</span>'));
  }
}
$('#bRun').addEventListener('click', runCode);
$('#bStop').addEventListener('click', () => (lang() === 'py' ? KPY.stop() : KCL.stop()));

/* ---------- sprawdzanie ---------- */
const normTok = (s) => String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ');
function same(given, want) {
  const a = normTok(given).split(' '), b = normTok(want).split(' ');
  if (a.length !== b.length) return false;
  return a.every((x, i) => { const y = b[i]; const nx = Number(x.replace(',', '.')), ny = Number(y.replace(',', '.')); if (x !== '' && y !== '' && !Number.isNaN(nx) && !Number.isNaN(ny)) return Math.abs(nx - ny) < 1e-9; return x === y; });
}
function want(t, q) {
  if (q.t === 'choice') return q.a;
  if (q.t === 'text') return q.a;
  if (t.kind === 'ark') return q.ref({}, tableOf(t));
  return q.ref(filesOf(t));
}
async function check() {
  const t = task(); if (!hasQ(t)) { toast(_t('Ta strona nie ma pytań do sprawdzenia.')); return; }
  readAnswers();
  const A = S.ans[t.id] || {}, res = [];
  for (let i = 0; i < t.q.length; i++) {
    const q = t.q[i];
    if (t.kind === 'sql') {
      const code = (S.sql[t.id] || [])[i] || '';
      if (!code.trim()) { res.push({ ok: false, why: _t('Brak zapytania w karcie „Zapytanie ') + (i + 1) + '”.' }); continue; }
      const [a, b] = await Promise.all([KSQL.run(setupOf(t), code), KSQL.run(setupOf(t), q.sql)]);
      if (!a.ok) { res.push({ ok: false, why: _t('Błąd SQL: ') + a.err }); continue; }
      if (!b.ok) { res.push({ ok: false, why: _t('Nie udało się wczytać modułu SQL.') }); continue; }
      const c = KSQL.same(a.sets[a.sets.length - 1], b.sets[0], q.ordered); res.push({ ok: c.ok, why: c.why });
    } else if (q.t === 'choice') {
      res.push({ ok: A[i] !== undefined && +A[i] === q.a, why: A[i] === undefined ? 'Nie wybrano odpowiedzi.' : '' });
    } else {
      const g = A[i] || ''; if (!g.trim()) { res.push({ ok: false, why: 'Brak odpowiedzi.' }); continue; }
      let w; try { w = want(t, q); } catch (e) { w = null; }
      const ok = Array.isArray(w) ? w.some(x => same(g, x)) : same(g, w);
      res.push({ ok, why: '' });
    }
  }
  const good = res.filter(r => r.ok).length, all = good === res.length;
  S.res = S.res || {}; S.res[t.id] = res.map(r => r.ok ? 1 : 0);
  if (all) { if (!S.done[t.id]) toast(_t('Brawo! Zadanie zaliczone.'), true); S.done[t.id] = true; }
  save(); renderTree(); renderTask(true);
  res.forEach((r, i) => { const li = document.querySelector('.qs>li[data-q="' + i + '"]'); if (li && r.why) { const p = document.createElement('p'); p.className = 'why'; p.textContent = r.why; li.appendChild(p); } });
  const ups = up[t.id] && Object.keys(up[t.id]).length;
  const rh = '<p class="rh ' + (all ? 'y' : 'no') + '">' + (all ? _t('Wszystko dobrze — ') : _t('Poprawnie ')) + good + _t(' z ') + res.length + '.</p><ul class="res">' + res.map((r, i) => '<li>' + (r.ok ? ic('check', 'y') : ic('x', 'no')) + _t('<span>Pytanie ') + (i + 1) + (r.ok ? _t(' — dobrze') : _t(' — jeszcze nie') + (r.why ? ': ' + esc(r.why) : '')) + '</span></li>').join('') + '</ul>' + (ups ? _t('<p class="in">Odpowiedzi porównano z wynikami policzonymi dla Twojego wgranego pliku.</p>') : '') + (!all ? _t('<p class="in">Sprawdź wskazówki pod treścią zadania. Na maturze liczy się też poprawność programu dla każdych danych — nie tylko dla tego pliku.</p>') : '');
  if (t.kind === 'py' || t.kind === 'sql') { $('#pRes').innerHTML = rh; bottomTab('res'); }
}
$('#bChk').addEventListener('click', check);
function readAnswers() {
  const t = task(); const A = S.ans[t.id] = S.ans[t.id] || {};
  document.querySelectorAll('#pTask .qs>li').forEach(li => {
    const i = +li.dataset.q, inp = li.querySelector('input[type=text]'), r = li.querySelector('input[type=radio]:checked');
    if (inp) A[i] = inp.value; else if (r) A[i] = r.value;
  });
  saveSoon();
}

/* ---------- panel zadania ---------- */
/* ---------- bibliografia ---------- */
function bibHtml() {
  const B = window.KAPI_BIB; if (!B) return _t('<p>Brak bibliografii.</p>');
  const tl = id => { const x = TS.find(t => t.id === id); return x ? '<a href="#' + esc(id) + '">' + esc(x.title) + '</a>' : ''; };
  let n = 0, h = _t('<p class="meta">CappyPasta - Matura z informatyki</p><h2>Bibliografia</h2><p class="lead">') + esc(B.intro) + '</p>';
  for (const g of B.groups) {
    h += '<h3>' + esc(g.name) + '</h3><ol class="bib" start="' + (n + 1) + '">';
    for (const i of g.items) {
      n++;
      h += '<li><span class="ba">' + esc(i.a) + '.</span> <i>' + esc(i.t) + '</i>' + (/[.?!]$/.test(i.t) ? ' ' : '. ') + esc(i.d.charAt(0).toUpperCase() + i.d.slice(1)) + '. <a href="' + esc(i.url) + '" target="_blank" rel="noopener" title="' + esc(i.url) + '">' + esc(new URL(i.url).hostname.replace(/^www\./, '')) + (/\.pdf$/i.test(i.url) ? ' (PDF)' : '') + ' ↗'+ '</a>'
        + (i.note ? '<span class="bn">' + esc(i.note) + '</span>' : '')
        + (i.used && i.used.length ? _t('<span class="bu">Wykorzystano w: ') + i.used.map(tl).filter(Boolean).join(', ') + '</span>' : '') + '</li>';
    }
    h += '</ol>';
  }
  h += _t('<h3>Treści przygotowane z użyciem AI</h3><p>') + esc(B.ai) + _t('</p><p class="bn">Adresy stron według stanu: ') + esc(B.updated) + '.</p>';
  return h;
}
let bibOn = false;
function showBib(fromHash) {
  const t = task(); if (t && (t.kind === 'py' || t.kind === 'sql')) storeCode();
  if (ark) { ark.destroy(); ark = null; }
  bibOn = true;
  document.querySelector('.app').classList.add('bibv');
  $('#edSec').hidden = true; $('#edSec').style.display = 'none'; $('#arkSec').hidden = true; $('#docSec').hidden = false;
  $('#mid').classList.add('solo');
  $('#bRun').disabled = true; $('#bStop').disabled = true;
  $('#crumb').innerHTML = _t('<b>Bibliografia</b>');
  document.title = _t('Bibliografia — CappyPasta - Matura z informatyki');
  $('#docSec').innerHTML = bibHtml(); $('#docSec').scrollTop = 0;
  $('#bBib').setAttribute('aria-current', 'page');
  if (!fromHash && location.hash !== '#bibliografia') { try { history.pushState(null, '', '#bibliografia'); } catch (e) { location.hash = 'bibliografia'; } }
  renderTree();
}
function srcBlock(t) {
  if (t.src === 'ai') return _t('<div class="ai"><b>© 2026 CappySoft.pl</b> — zadanie wygenerowano z użyciem AI.</div>');
  if (t.src === 'info') return _t('<div class="ai">Opracowanie: <b>© 2026 CappySoft.pl</b> na podstawie źródeł podanych w tekście (tekst przygotowany z użyciem AI). Wiążące są wyłącznie dokumenty CKE. Pełna lista źródeł: <a href="#bibliografia">Bibliografia</a>.</div>');
  return _t('<div class="ai"><b>Źródło zadania:</b> ') + esc(t.src.label) + _t(' Pełna treść, oryginalne pliki z danymi i zasady oceniania: <a href="') + esc(t.src.url) + _t('" target="_blank" rel="noopener">zestawienie arkuszy CKE</a>') + (t.src.extra ? ' · ' + t.src.extra : '') + _t('.<br>Treść streszczona i przeredagowana w CappyPaście; pytania mogą różnić się od oryginału.<br><b>Dane przykładowe: © 2026 CappySoft.pl</b> — wygenerowano z użyciem AI.</div>');
}
function qHtml(t) {
  const A = S.ans[t.id] || {}, R = (S.res || {})[t.id] || [];
  return '<ol class="qs">' + t.q.map((q, i) => {
    const st = R[i] === 1 ? 'y' : R[i] === 0 ? 'n' : '';
    const mk = st ? '<span class="mk ' + st + '">' + ic(st === 'y' ? 'check' : 'x') + '<span class="vh">' + (st === 'y' ? _t('dobrze') : _t('źle')) + '</span></span>' : '';
    let body;
    if (t.kind === 'sql') body = '<button class="btn sm" type="button" data-sqlq="' + i + _t('">Otwórz kartę „Zapytanie ') + (i + 1) + _t('”</button>');
    else if (q.t === 'choice') body = q.o.map((o, j) => '<label class="ch' + (st && +A[i] === j ? ' ' + st : '') + '"><input type="radio" name="q' + i + '" value="' + j + '"' + (A[i] !== undefined && +A[i] === j ? ' checked' : '') + '><span>' + esc(o) + '</span></label>').join('');
    else body = '<input type="text" id="ans-' + t.id + '-' + i + '" class="' + st + '" value="' + esc(A[i] || '') + _t('" autocomplete="off" spellcheck="false" aria-label="Odpowiedź na pytanie ') + (i + 1) + '">';
    return '<li data-q="' + i + '"><div class="ql"><span>' + esc(q.q) + '</span>' + mk + '</div>' + body + '</li>';
  }).join('') + '</ol>';
}
function renderTask(keepScroll) {
  const t = task(), p = $('#pTask'), sc = p.scrollTop, cat = K.CATS.find(c => c.id === t.cat);
  const tool = t.kind === 'py' || t.kind === 'sql' || t.kind === 'ark';
  let h = '<p class="meta">' + esc(cat.name) + ' · ' + TYPE[t.kind][1] + '</p><h2>' + esc(t.title) + '</h2>' + (t.topics ? '<p class="topics">' + esc(t.topics) + '</p>' : '');
  if (tool) {
    h += '<p class="goal">' + t.goal + '</p>';
    if (t.concepts) h += _t('<h3>Pojęcia</h3><dl class="props">') + t.concepts.map(([a, b]) => '<dt title="' + esc(a) + '">' + esc(a) + '</dt><dd>' + esc(b) + '</dd>').join('') + '</dl>';
  }
  if (hasQ(t)) {
    const R = (S.res || {})[t.id] || [];
    h += '<h3>' + (t.kind === 'sql' ? _t('Zapytania') : t.kind === 'info' ? _t('Sprawdź się') : _t('Odpowiedzi')) + '<span>' + R.filter(x => x === 1).length + '/' + t.q.length + '</span></h3>';
    if (t.kind === 'py') h += _t('<p class="mut" style="margin:0 0 6px;color:var(--mu);font-size:13px">Uruchom program, a wyniki przepisz do pól — jak do pliku wyniki.txt na maturze.</p>');
    if (t.kind === 'ark') h += _t('<p style="margin:0 0 6px;color:var(--mu);font-size:13px">Policz wyniki formułami w arkuszu i wpisz je tutaj. Ułamki możesz pisać z przecinkiem.</p>');
    h += qHtml(t) + '<div class="acts"><button class="btn pri" type="button" id="bChk2">' + ic('check') + _t('Sprawdź odpowiedzi</button></div>');
  }
  if (t.hints && t.hints.length) h += _t('<h3>Wskazówki</h3>') + t.hints.map((x, i) => _t('<details class="hx"><summary>Wskazówka ') + (i + 1) + '</summary><div><p style="margin:0">' + esc(x) + '</p></div></details>').join('');
  if (t.solution) h += _t('<details class="hx" id="solD"><summary>Przykładowe rozwiązanie</summary><div><p style="margin:6px 0;color:var(--mu);font-size:13px">Najpierw spróbuj sam — z rozwiązania uczysz się najwięcej, gdy porównasz je z własnym.</p>') + (t.kind === 'py' ? _t('<p style="margin:6px 0;color:var(--mu);font-size:13px">Rozwiązanie jest w Pythonie') + (lang() !== 'py' ? _t(' — w ') + LANG[lang()].name + _t(' algorytm jest ten sam, zmienia się tylko zapis. „Wstaw do edytora” przełączy język na Python.') : '.') + '</p>' : '') + '<pre>' + esc(t.solution) + '</pre>' + (t.kind === 'py' ? _t('<div class="acts"><button class="btn sm" type="button" id="bSolCopy">Kopiuj</button><button class="btn sm" type="button" id="bSolLoad">Wstaw do edytora</button></div>') : '') + '</div></details>';
  if (t.kind === 'sql') h += '<details class="hx"><summary>Struktura bazy</summary><div><pre>' + esc(setupOf(t).split('\n').filter(l => /^CREATE/.test(l)).join('\n')) + '</pre></div></details>';
  h += srcBlock(t);
  const i = cur; h += '<div class="lnav"><button type="button" id="lPrev"' + (i ? '' : ' disabled') + '>← ' + esc(i ? TS[i - 1].title : _t('Początek')) + '</button><button type="button" id="lNext"' + (i < TS.length - 1 ? '' : ' disabled') + '>' + esc(i < TS.length - 1 ? TS[i + 1].title : _t('Koniec')) + ' →</button></div>';
  p.innerHTML = h;
  if (keepScroll) p.scrollTop = sc;
  p.querySelectorAll('input').forEach(inp => inp.addEventListener(inp.type === 'radio' ? 'change' : 'input', readAnswers));
  p.querySelectorAll('input[type=text]').forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } }));
  const c2 = $('#bChk2'); if (c2) c2.addEventListener('click', check);
  $('#lPrev').addEventListener('click', () => go(cur - 1)); $('#lNext').addEventListener('click', () => go(cur + 1));
  p.querySelectorAll('[data-sqlq]').forEach(b => b.addEventListener('click', () => { pickSql(+b.dataset.sqlq); ta.focus(); }));
  const sl = $('#bSolLoad'); if (sl) sl.addEventListener('click', () => { if (lang() !== 'py') setLang('py'); if (ta.value.trim() && ta.value !== t.starter) { S.code[t.id + ':backup'] = ta.value; } setEditor(t.solution); storeCode(); toast(_t('Wstawiono rozwiązanie. Twój poprzedni kod jest pod „Przywróć mój kod”.')); renderEdTabs(); });
  const scp = $('#bSolCopy'); if (scp) scp.addEventListener('click', () => copy(t.solution));
}
function copy(text) { if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast(_t('Skopiowano.'), true), () => toast(_t('Nie udało się skopiować — zaznacz tekst i użyj Ctrl+C.'))); else toast(_t('Zaznacz tekst i użyj Ctrl+C.')); }

/* ---------- zakładka Dane ---------- */
function renderData() {
  const t = task(), p = $('#pData');
  if (t.kind !== 'py') { p.innerHTML = _t('<p style="color:var(--mu)">To zadanie nie ma osobnych plików z danymi.</p>'); return; }
  const f = filesOf(t), names = Object.keys(f);
  if (!names.length) { p.innerHTML = _t('<p style="color:var(--mu)">Ten program nie potrzebuje pliku z danymi.</p>'); return; }
  const isCke = typeof t.src === 'object';
  p.innerHTML = _t('<p style="margin:0 0 10px;color:var(--mu);font-size:13.5px">Program widzi te pliki w bieżącym folderze — otwierasz je przez <code>open("nazwa")</code>.') + (isCke ? _t(' Możesz wgrać <b>oryginalny plik z arkusza CKE</b> (o tej samej nazwie) — sprawdzanie policzy wzorcowe odpowiedzi dla Twojego pliku.') : _t(' Możesz wgrać własny plik w tym samym formacie, np. żeby przetestować przypadki brzegowe.')) + '</p>' +
    _t('<div class="upl"><label for="fUp">Wgraj plik z danymi</label><input type="file" id="fUp" accept=".txt,.csv,text/plain" multiple><span style="color:var(--mu);font-size:12.5px">Nazwa pliku musi być taka jak poniżej. Plik zostaje tylko w tej karcie przeglądarki.</span></div>') +
    '<ul class="files">' + names.map(n => { const s = f[n], lines = s.split('\n').filter(x => x !== '').length, mine = up[t.id] && up[t.id][n] !== undefined; return '<li><div class="fh"><b>' + esc(n) + '</b>' + (mine ? _t('<span class="flag">Twój plik</span>') : _t('<span class="flag" style="background:#ffffff10;color:var(--mu)">przykładowy</span>')) + '<span>' + lines + _t(' wierszy</span><span class="sp"><button class="btn sm" type="button" data-cp="') + esc(n) + _t('">Kopiuj</button><button class="btn sm" type="button" data-dl="') + esc(n) + _t('">Pobierz</button>') + (mine ? '<button class="btn sm" type="button" data-rs="' + esc(n) + _t('">Przywróć przykładowy</button>') : '') + '</span></div><pre>' + esc(s.split('\n').slice(0, 60).join('\n')) + (s.split('\n').length > 61 ? '\n…' : '') + '</pre></li>'; }).join('') + '</ul>';
  p.querySelector('#fUp').addEventListener('change', async e => {
    const fs = [...e.target.files]; let ok = 0, bad = [];
    for (const file of fs) { if (!(file.name in sample[t.id])) { bad.push(file.name); continue; } up[t.id] = up[t.id] || {}; up[t.id][file.name] = (await file.text()).replace(/\r\n/g, '\n'); ok++; }
    renderData(); if (ok) toast(_t('Wczytano plików: ') + ok + '.', true); if (bad.length) toast(_t('Pominięto: ') + bad.join(', ') + _t(' — nazwa musi być jedną z: ') + Object.keys(sample[t.id]).join(', '));
    if (S.res) delete S.res[t.id]; renderTask(true);
  });
  p.querySelectorAll('[data-cp]').forEach(b => b.addEventListener('click', () => copy(f[b.dataset.cp])));
  p.querySelectorAll('[data-dl]').forEach(b => b.addEventListener('click', () => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([f[b.dataset.dl]], { type: 'text/plain' })); a.download = b.dataset.dl; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { toast(_t('Pobieranie zablokowane — użyj „Kopiuj”.')); } }));
  p.querySelectorAll('[data-rs]').forEach(b => b.addEventListener('click', () => { delete up[t.id][b.dataset.rs]; if (S.res) delete S.res[t.id]; renderData(); renderTask(true); }));
}
function rightTab(which) {
  const d = which === 'data';
  $('#tTask').setAttribute('aria-selected', !d); $('#tData').setAttribute('aria-selected', d);
  $('#tTask').tabIndex = d ? -1 : 0; $('#tData').tabIndex = d ? 0 : -1;
  $('#pTask').hidden = d; $('#pData').hidden = !d;
  if (d) renderData();
}
$('#tTask').addEventListener('click', () => rightTab('task'));
$('#tData').addEventListener('click', () => rightTab('data'));

/* ---------- karty edytora ---------- */
function renderEdTabs() {
  const t = task(), bar = $('#edTabs');
  if (t.kind === 'py') {
    const l = lang(), bk = codeKey(t) + ':backup';
    bar.removeAttribute('role');
    bar.innerHTML = '<span class="tab" aria-selected="true">' + LANG[l].file + _t('</span><label class="lsel"><span class="sr">Język programowania</span><select id="langSel">') + Object.entries(LANG).map(([k, v]) => '<option value="' + k + '"' + (k === l ? ' selected' : '') + '>' + v.name + (v.matura ? '' : _t(' (nie na maturę)')) + '</option>').join('') + '</select></label><div class="tools">' + (S.code[bk] ? _t('<button class="tb" id="bBack" type="button">Przywróć mój kod</button>') : '') + _t('<button class="tb" id="bReset" type="button" title="Przywróć kod startowy">Kod startowy</button></div>');
    $('#langSel').addEventListener('change', e => setLang(e.target.value));
    const bb = $('#bBack'); if (bb) bb.addEventListener('click', () => { setEditor(S.code[bk]); delete S.code[bk]; storeCode(); renderEdTabs(); });
    $('#bReset').addEventListener('click', () => { const st = starterOf(t); if (ta.value !== st) S.code[bk] = ta.value; setEditor(st); storeCode(); renderEdTabs(); toast(_t('Przywrócono kod startowy. Poprzedni kod: „Przywróć mój kod”.')); });
  } else if (t.kind === 'sql') {
    const R = (S.res || {})[t.id] || [];
    bar.setAttribute('role', 'tablist');
    bar.innerHTML = t.q.map((q, i) => '<button class="tab" role="tab" type="button" data-t="' + i + '" aria-selected="' + (i === sqlTab) + '" tabindex="' + (i === sqlTab ? 0 : -1) + '"><span class="st ' + (R[i] === 1 ? 'y' : R[i] === 0 ? 'n' : '') + _t('"></span>Zapytanie ') + (i + 1) + '</button>').join('') + _t('<div class="tools"><button class="tb" id="bSchema" type="button">Pokaż tabele</button></div>');
    bar.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => pickSql(+b.dataset.t)));
    $('#bSchema').addEventListener('click', async () => { const names = [...setupOf(t).matchAll(/CREATE TABLE (\w+)/g)].map(m => m[1]); let h = ''; for (const n of names) { const r = await KSQL.run(setupOf(t), 'SELECT * FROM ' + n + ' LIMIT 12;'); h += '<b style="color:var(--ac)">' + esc(n) + '</b> (pierwsze wiersze)' + (r.ok ? rtable(r.sets[0]) : '<span class="er">' + esc(_t(r.err)) + '</span>') + '<br>'; } out(h); });
  }
}
function setLang(l) {
  if (!LANG[l] || l === lang()) return;
  const t = task(); if (t.kind === 'py') storeCode();
  S.lang = l; save();
  if (t.kind === 'py') { setEditor(codeOf(t)); renderEdTabs(); renderTask(true); if (l === 'py') KPY.preload(); else KCL.boot().catch(() => {}); engState(); }
  if (l === 'cs') toast(_t('C# możesz tu ćwiczyć, ale na maturze jest niedozwolony — wybierz C++, Javę albo Pythona.'));
  else if (l !== 'py') toast(LANG[l].name + _t(': kod działa w interpreterze w przeglądarce — wolniej niż po kompilacji, ale wyniki są te same.'));
}
function pickSql(i) {
  const t = task(); storeCode(); sqlTab = i;
  const arr = S.sql[t.id] || [];
  setEditor(arr[i] !== undefined ? arr[i] : '-- ' + t.q[i].q + '\n' + (i === 0 && t.starterSql ? t.starterSql : ''));
  renderEdTabs();
}

/* ---------- przejście do zadania ---------- */
function go(i, fromHash) {
  if (i < 0 || i >= TS.length) return;
  if (!bibOn && task() && (task().kind === 'py' || task().kind === 'sql')) storeCode();
  if (bibOn) { bibOn = false; document.querySelector('.app').classList.remove('bibv'); $('#bBib').removeAttribute('aria-current'); }
  cur = i; const t = task(); S.cur = t.id; save();
  if (!fromHash && location.hash.slice(1) !== t.id) { try { history.replaceState(null, '', '#' + t.id); } catch (e) { location.hash = t.id; } }
  document.title = t.title + _t(' — CappyPasta - Matura z informatyki');
  $('#crumb').innerHTML = esc(K.CATS.find(c => c.id === t.cat).name) + ' › <b>' + esc(t.title) + '</b>';
  $('#bPrev').disabled = i === 0; $('#bNext').disabled = i === TS.length - 1;
  const tool = t.kind === 'py' || t.kind === 'sql';
  $('#edSec').hidden = !tool; $('#edSec').style.display = tool ? 'flex' : 'none';
  $('#arkSec').hidden = t.kind !== 'ark'; $('#docSec').hidden = tool || t.kind === 'ark';
  $('#mid').classList.toggle('solo', !tool);
  $('#bRun').disabled = !tool; $('#bStop').disabled = true;
  $('#tData').hidden = t.kind !== 'py';
  rightTab('task');
  if (ark) { ark.destroy(); ark = null; }
  if (t.kind === 'py') { sqlTab = 0; setEditor(codeOf(t)); $('#edHelp').textContent = _t('Tab — wcięcie · Ctrl+Enter — uruchom'); if (lang() === 'py') { if (S.pre || KPY.state === 'idle') KPY.preload(); } else KCL.boot().catch(() => {}); engState(); }
  else if (t.kind === 'sql') { sqlTab = 0; pickSql(0); $('#edHelp').textContent = _t('Jedno zapytanie na kartę · Ctrl+Enter — wykonaj'); KSQL.load().catch(() => {}); }
  else if (t.kind === 'ark') { ark = KARK.create($('#arkSec'), { data: tableOf(t), cells: S.ark[t.id] || {}, onChange: c => { S.ark[t.id] = c; saveSoon(); }, say: toast }); }
  else renderDoc(t);
  renderEdTabs(); renderTask(); renderTree();
  $('#out').innerHTML = tool ? '<span class="in">' + (t.kind === 'py' ? _t('Napisz program i kliknij Uruchom. Wynik pojawi się tutaj.') : _t('Napisz zapytanie i kliknij Uruchom. Wynik pojawi się tutaj.')) + '</span>' : '';
  $('#pRes').innerHTML = ''; bottomTab('out');
  $('#pTask').scrollTop = 0; $('#docSec').scrollTop = 0;
}
function renderDoc(t) {
  const cat = K.CATS.find(c => c.id === t.cat);
  let h = '<p class="meta">' + esc(cat.name) + ' · ' + TYPE[t.kind][1] + '</p><h2>' + esc(t.title) + '</h2>';
  if (t.doc) h += t.doc;
  else {
    h += '<p class="lead">' + t.goal + '</p>';
    if (t.pre) h += '<pre class="pc">' + esc(t.pre) + '</pre>';
    if (t.concepts) h += _t('<h3>Pojęcia</h3><dl class="props">') + t.concepts.map(([a, b]) => '<dt title="' + esc(a) + '">' + esc(a) + '</dt><dd>' + esc(b) + '</dd>').join('') + '</dl>';
    h += _t('<p class="note" style="margin-top:22px">Odpowiedzi zaznaczasz w panelu „Zadanie” i klikasz <b>Sprawdź</b>.</p>');
  }
  h += srcBlock(t);
  $('#docSec').innerHTML = h;
}
$('#bPrev').addEventListener('click', () => go(cur - 1));
$('#bNext').addEventListener('click', () => go(cur + 1));
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h === 'bibliografia') { if (!bibOn) showBib(true); return; } const i = TS.findIndex(t => t.id === h); if (i >= 0 && (i !== cur || bibOn)) go(i, true); });
$('#bBib').addEventListener('click', () => showBib());

/* ---------- menu ---------- */
$('#bTree').addEventListener('click', () => { const o = $('#tree').classList.toggle('open'); $('#bTree').setAttribute('aria-expanded', o); });
$('#bSet').addEventListener('click', e => { const p = $('#setPop'), r = e.currentTarget.getBoundingClientRect(); p.hidden = !p.hidden; e.currentTarget.setAttribute('aria-expanded', !p.hidden); p.style.left = Math.min(r.left, innerWidth - 320) + 'px'; p.style.top = (r.bottom + 4 + scrollY) + 'px'; });
document.addEventListener('click', e => { if (!e.target.closest('#setPop,#bSet')) { $('#setPop').hidden = true; $('#bSet').setAttribute('aria-expanded', 'false'); } });
$('#oBig').checked = !!S.big; document.body.classList.toggle('big', !!S.big);
$('#oBig').addEventListener('change', e => { S.big = e.target.checked; document.body.classList.toggle('big', S.big); save(); paint(); });
$('#oPre').checked = !!S.pre;
$('#oPre').addEventListener('change', e => { S.pre = e.target.checked; save(); if (S.pre) KPY.preload(); });
$('#bPriv').addEventListener('click', () => { const d = $('#dlg'); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); });
$('#bDlgClose').addEventListener('click', () => $('#dlg').close());
$('#bWipe').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) { /* */ } S = { cur: TS[0].id, code: {}, sql: {}, ark: {}, ans: {}, done: {}, big: false, pre: false }; for (const k in up) delete up[k]; $('#dlg').close(); go(0); toast(_t('Usunięto postęp z tej przeglądarki.'), true); });
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (e.shiftKey) check(); else runCode(); }
});
addEventListener('claude:export', e => { try { e.detail.setRows('#tlist', TS.map(t => ({ 'Dział': K.CATS.find(c => c.id === t.cat).name, 'Zadanie': t.title, 'Rodzaj': TYPE[t.kind][1], 'Ukończone': S.done[t.id] ? _t('tak') : _t('nie') }))); } catch (x) { /* */ } });

/* ---------- start ---------- */
const startId = location.hash.slice(1) || S.cur;
let si = TS.findIndex(t => t.id === startId); if (si < 0) si = 0;
go(si, true);
if (startId === 'bibliografia') showBib(true);
else try { history.replaceState(null, '', '#' + TS[si].id); } catch (e) { /* */ }
}
