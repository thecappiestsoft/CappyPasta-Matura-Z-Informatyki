/* CappyPasta — moduł uruchamiania Pythona (Pyodide w Web Workerze).
   Wielokrotnego użytku: window.KPY.run(kod, {plik: tekst}, {stdin, timeout}) → Promise<{ok, out, err, line, files}>.
   Kod ucznia działa w osobnym wątku: nieskończona pętla nie zawiesza strony (po limicie wątek jest restartowany). */
(function (root) {
  'use strict';
  const VER = '0.26.4';
  const BASE = 'https://cdn.jsdelivr.net/pyodide/v' + VER + '/full/';
  const SRC = `
importScripts('${BASE}pyodide.js');
let py = null;
const ready = loadPyodide({ indexURL: '${BASE}' }).then(p => { py = p; postMessage({ t: 'ready' }); }).catch(e => postMessage({ t: 'fail', err: String(e && e.message || e) }));
onmessage = async (e) => {
  const m = e.data; await ready;
  if (!py) return;
  const out = [];
  py.setStdout({ batched: s => out.push(s) });
  py.setStderr({ batched: s => out.push(s) });
  const inl = (m.stdin || '').split('\\n'); let k = 0;
  py.setStdin({ stdin: () => k < inl.length ? inl[k++] : undefined });
  try {
    for (const f of py.FS.readdir('.')) { if (f !== '.' && f !== '..') { try { py.FS.unlink(f); } catch (x) {} } }
    for (const [n, t] of Object.entries(m.files || {})) py.FS.writeFile(n, t);
  } catch (x) {}
  const before = new Set(Object.keys(m.files || {}));
  let ok = true, err = '';
  const g = py.globals.get('dict')();
  try { await py.runPythonAsync(m.code, { globals: g }); }
  catch (x) { ok = false; err = String(x && x.message || x); }
  finally { try { g.destroy(); } catch (x) {} }
  const files = {};
  try {
    for (const f of py.FS.readdir('.')) {
      if (f === '.' || f === '..' || before.has(f)) continue;
      try { const t = py.FS.readFile(f, { encoding: 'utf8' }); if (t.length < 200000) files[f] = t; } catch (x) {}
    }
  } catch (x) {}
  postMessage({ t: 'done', id: m.id, ok, out: out.join('\\n'), err, files });
};`;
  let w = null, st = 'idle', waitQ = [], pend = null, seq = 0, onState = () => {};
  function boot() {
    st = 'loading'; onState(st);
    const url = URL.createObjectURL(new Blob([SRC], { type: 'text/javascript' }));
    w = new Worker(url);
    w.onmessage = (e) => {
      const m = e.data;
      if (m.t === 'ready') { st = 'ready'; onState(st); waitQ.splice(0).forEach(f => f()); }
      else if (m.t === 'fail') { st = 'error'; onState(st, m.err); waitQ.splice(0).forEach(f => f()); }
      else if (m.t === 'done' && pend && pend.id === m.id) { const p = pend; pend = null; clearTimeout(p.tm); p.res(clean(m)); }
    };
    w.onerror = (e) => { st = 'error'; onState(st, e.message || _t('Nie udało się uruchomić Pythona.')); waitQ.splice(0).forEach(f => f()); };
  }
  function clean(m) {
    let line = 0, msg = m.err || '';
    if (msg) {
      const lines = msg.split('\n');
      const ex = lines.filter(l => /File "<exec>", line (\d+)/.test(l));
      if (ex.length) line = +ex[ex.length - 1].match(/line (\d+)/)[1];
      const i = lines.findIndex(l => /File "<exec>"/.test(l));
      msg = (i >= 0 ? lines.slice(i) : lines.slice(-4)).join('\n').replace(/File "<exec>", /g, '').trim();
    }
    return { ok: m.ok, out: m.out, err: msg, line, files: m.files };
  }
  function ensure() {
    if (!w || st === 'error') boot();
    return st === 'ready' ? Promise.resolve() : new Promise(r => waitQ.push(r));
  }
  root.KPY = {
    get state() { return st; },
    onState(f) { onState = f; },
    preload() { ensure(); },
    async run(code, files, opt) {
      opt = opt || {};
      await ensure();
      if (st !== 'ready') return { ok: false, out: '', err: _t('Nie udało się wczytać Pythona (Pyodide). Sprawdź połączenie z internetem i spróbuj ponownie.'), line: 0, files: {} };
      if (pend) return { ok: false, out: '', err: _t('Poprzedni program jeszcze działa.'), line: 0, files: {} };
      const id = ++seq;
      return new Promise(res => {
        const tm = setTimeout(() => {
          pend = null; w.terminate(); w = null; st = 'idle'; onState(st);
          res({ ok: false, out: '', err: _t('Przekroczono limit czasu (') + Math.round((opt.timeout || 15000) / 1000) + _t(' s). Może program ma nieskończoną pętlę? Python uruchomi się ponownie.'), line: 0, files: {} });
        }, opt.timeout || 15000);
        pend = { id, res, tm };
        w.postMessage({ id, code, files: files || {}, stdin: opt.stdin || '' });
      });
    },
    stop() { if (w) { w.terminate(); w = null; } if (pend) { clearTimeout(pend.tm); pend.res({ ok: false, out: '', err: _t('Zatrzymano program.'), line: 0, files: {} }); pend = null; } st = 'idle'; onState(st); }
  };
})(window);
