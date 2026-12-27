/* CappyPasta — mały arkusz kalkulacyjny z polskimi nazwami funkcji (jak w Excelu / LibreOffice Calc).
   Wielokrotnego użytku: window.KARK.create(element, {data, cells, onChange}) → {set(cells), value(adres), destroy()}.
   data — tablica wierszy (pierwszy wiersz to nagłówki), cells — formuły ucznia {"E2": "=C2*D2"}.
   Argumenty funkcji oddzielamy średnikiem: =JEŻELI(A2>5;"tak";"nie"). Ułamki: 2,5 lub 2.5. */
(function (root) {
  'use strict';
  class Er { constructor(c) { this.c = c; } toString() { return this.c; } }
  const DIV0 = new Er('#DZIEL/0!'), ARG = new Er('#ARG!'), NAME = new Er('#NAZWA?'), CYC = new Er('#CYKL!'), NA = new Er('#N/D!');
  const isE = v => v instanceof Er;
  const colName = i => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  const colIdx = s => { let n = 0; for (const ch of s) n = n * 26 + (ch.charCodeAt(0) - 64); return n - 1; };
  const parseRef = s => { const m = /^\$?([A-Z]{1,2})\$?(\d+)$/.exec(s); return m ? { c: colIdx(m[1]), r: +m[2] - 1 } : null; };
  const addr = (r, c) => colName(c) + (r + 1);

  /* ---------- tokeny i parser ---------- */
  const L = 'A-ZĄĆĘŁŃÓŚŹŻ';
  const TOK = new RegExp('\\s*(?:(\\d+(?:[.,]\\d+)?(?:[eE][-+]?\\d+)?)|("(?:[^"]|"")*")|(\\$?[A-Z]{1,2}\\$?\\d+(?::\\$?[A-Z]{1,2}\\$?\\d+)?)(?![' + L + '0-9.(])|([' + L + '][' + L + '0-9._]*)\\s*\\(|(PRAWDA|FAŁSZ|TRUE|FALSE)\\b|(<=|>=|<>|[-+*/^&=<>();,%]))', 'iyu');
  function tokenize(src) {
    const T = []; TOK.lastIndex = 0; let m;
    while (TOK.lastIndex < src.length) {
      const at = TOK.lastIndex;
      if (/^\s*$/.test(src.slice(at))) break;
      m = TOK.exec(src);
      if (!m) throw ARG;
      if (m[1] !== undefined) T.push({ t: 'n', v: Number(m[1].replace(',', '.')) });
      else if (m[2] !== undefined) T.push({ t: 's', v: m[2].slice(1, -1).replace(/""/g, '"') });
      else if (m[3] !== undefined) T.push({ t: 'r', v: m[3].toUpperCase() });
      else if (m[4] !== undefined) T.push({ t: 'f', v: m[4].toUpperCase() });
      else if (m[5] !== undefined) T.push({ t: 'b', v: /^(PRAWDA|TRUE)$/i.test(m[5]) });
      else T.push({ t: 'o', v: m[6] === ',' ? ';' : m[6] });
    }
    return T;
  }
  function parse(src) {
    const T = tokenize(src); let p = 0;
    const peek = () => T[p], isOp = v => T[p] && T[p].t === 'o' && T[p].v === v;
    const eat = v => { if (!isOp(v)) throw ARG; p++; };
    function cmp() { let a = cat(); while (T[p] && T[p].t === 'o' && ['=', '<>', '<', '>', '<=', '>='].includes(T[p].v)) { const o = T[p++].v; a = { k: 'b', o, a, b: cat() }; } return a; }
    function cat() { let a = add(); while (isOp('&')) { p++; a = { k: 'b', o: '&', a, b: add() }; } return a; }
    function add() { let a = mul(); while (isOp('+') || isOp('-')) { const o = T[p++].v; a = { k: 'b', o, a, b: mul() }; } return a; }
    function mul() { let a = pw(); while (isOp('*') || isOp('/')) { const o = T[p++].v; a = { k: 'b', o, a, b: pw() }; } return a; }
    function pw() { let a = un(); while (isOp('^')) { p++; a = { k: 'b', o: '^', a, b: un() }; } return a; }
    function un() { if (isOp('-')) { p++; return { k: 'neg', a: un() }; } if (isOp('+')) { p++; return un(); } let a = prim(); if (isOp('%')) { p++; a = { k: 'b', o: '/', a, b: { k: 'n', v: 100 } }; } return a; }
    function prim() {
      const t = peek(); if (!t) throw ARG;
      if (t.t === 'n' || t.t === 's' || t.t === 'b') { p++; return { k: 'n', v: t.v }; }
      if (t.t === 'r') { p++; const [x, y] = t.v.split(':'); return y ? { k: 'rg', a: parseRef(x), b: parseRef(y) } : { k: 'ref', a: parseRef(x) }; }
      if (t.t === 'f') { p++; const args = []; if (!isOp(')')) { args.push(cmp()); while (isOp(';')) { p++; args.push(cmp()); } } eat(')'); return { k: 'fn', n: t.v, args }; }
      if (isOp('(')) { p++; const e = cmp(); eat(')'); return e; }
      throw ARG;
    }
    const e = cmp(); if (p < T.length) throw ARG; return e;
  }

  /* ---------- wartości ---------- */
  const toNum = v => {
    if (isE(v)) return v;
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v ? 1 : 0;
    if (v === '' || v == null) return 0;
    const n = Number(String(v).trim().replace(',', '.'));
    return Number.isNaN(n) ? ARG : n;
  };
  const toStr = v => typeof v === 'number' ? fmt(v) : typeof v === 'boolean' ? (v ? 'PRAWDA' : 'FAŁSZ') : v == null ? '' : String(v);
  const toBool = v => typeof v === 'boolean' ? v : typeof v === 'number' ? v !== 0 : /^(prawda|true)$/i.test(String(v)) ? true : /^(fałsz|false|)$/i.test(String(v)) ? false : ARG;
  function fmt(n) { if (!Number.isFinite(n)) return '#LICZBA!'; const r = Math.round(n * 1e10) / 1e10; return String(r).replace('.', ','); }
  const flat = a => Array.isArray(a) ? a.flat(2) : [a];
  const nums = args => { const o = []; for (const a of args) { if (Array.isArray(a)) { for (const v of a.flat(2)) { if (isE(v)) throw v; if (typeof v === 'number') o.push(v); } } else { const n = toNum(a); if (isE(n)) throw n; o.push(n); } } return o; };
  function crit(c) {
    let s = typeof c === 'number' ? '=' + c : String(c);
    const m = /^(<=|>=|<>|=|<|>)?(.*)$/.exec(s); const op = m[1] || '=', val = m[2];
    const vn = Number(val.replace(',', '.')), numeric = val.trim() !== '' && !Number.isNaN(vn);
    const re = !numeric && /[*?]/.test(val) ? new RegExp('^' + val.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i') : null;
    return x => {
      if (x === '' || x == null) { if (op === '<>') return val !== ''; return op === '=' && val === ''; }
      let d;
      if (numeric && typeof x === 'number') d = x - vn;
      else if (numeric) { const xn = Number(String(x).replace(',', '.')); if (!Number.isNaN(xn) && String(x).trim() !== '') d = xn - vn; else return op === '<>'; }
      else { if (re) { const t = re.test(String(x)); return op === '<>' ? !t : op === '=' ? t : false; } const a = toStr(x).toLowerCase(), b = val.toLowerCase(); d = a < b ? -1 : a > b ? 1 : 0; }
      return op === '=' ? d === 0 : op === '<>' ? d !== 0 : op === '<' ? d < 0 : op === '>' ? d > 0 : op === '<=' ? d <= 0 : d >= 0;
    };
  }
  const dparts = v => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(v)); if (!m) throw ARG; return [+m[1], +m[2], +m[3]]; };
  const round = (x, d) => { const f = Math.pow(10, d); return Math.round((x + Math.sign(x) * 1e-12) * f) / f; };
  const F = {
    'SUMA': a => nums(a).reduce((s, x) => s + x, 0),
    'ŚREDNIA': a => { const v = nums(a); if (!v.length) throw DIV0; return v.reduce((s, x) => s + x, 0) / v.length; },
    'MIN': a => { const v = nums(a); return v.length ? Math.min(...v) : 0; },
    'MAX': a => { const v = nums(a); return v.length ? Math.max(...v) : 0; },
    'ILE.LICZB': a => flat(a).filter(v => typeof v === 'number').length,
    'ILE.NIEPUSTYCH': a => flat(a).filter(v => v !== '' && v != null).length,
    'LICZ.PUSTE': a => flat(a).filter(v => v === '' || v == null).length,
    'LICZ.JEŻELI': ([r, c]) => { const f = crit(c); return flat(r).filter(f).length; },
    'SUMA.JEŻELI': ([r, c, s]) => { const f = crit(c), R = flat(r), S = s === undefined ? R : flat(s); let t = 0; R.forEach((x, i) => { if (f(x) && typeof S[i] === 'number') t += S[i]; }); return t; },
    'ŚREDNIA.JEŻELI': ([r, c, s]) => { const f = crit(c), R = flat(r), S = s === undefined ? R : flat(s); let t = 0, n = 0; R.forEach((x, i) => { if (f(x) && typeof S[i] === 'number') { t += S[i]; n++; } }); if (!n) throw DIV0; return t / n; },
    'ORAZ': a => flat(a).every(v => { const b = toBool(v); if (isE(b)) throw b; return b; }),
    'LUB': a => flat(a).some(v => { const b = toBool(v); if (isE(b)) throw b; return b; }),
    'NIE': ([a]) => { const b = toBool(a); if (isE(b)) throw b; return !b; },
    'DŁ': ([a]) => toStr(a).length,
    'LEWY': ([a, n]) => toStr(a).slice(0, n === undefined ? 1 : toNum(n)),
    'PRAWY': ([a, n]) => { const s = toStr(a), k = n === undefined ? 1 : toNum(n); return k ? s.slice(-k) : ''; },
    'FRAGMENT.TEKSTU': ([a, st, n]) => toStr(a).substr(toNum(st) - 1, toNum(n)),
    'ZŁĄCZ.TEKSTY': a => flat(a).map(toStr).join(''),
    'LITERY.WIELKIE': ([a]) => toStr(a).toUpperCase(),
    'LITERY.MAŁE': ([a]) => toStr(a).toLowerCase(),
    'ZAOKR': ([a, d]) => round(toNum(a), d === undefined ? 0 : toNum(d)),
    'ZAOKR.DÓŁ': ([a, d]) => { const f = Math.pow(10, d === undefined ? 0 : toNum(d)); return Math.trunc(toNum(a) * f + 1e-9 * Math.sign(toNum(a))) / f; },
    'ZAOKR.GÓRA': ([a, d]) => { const f = Math.pow(10, d === undefined ? 0 : toNum(d)), x = toNum(a); return Math.sign(x) * Math.ceil(Math.abs(x) * f - 1e-9) / f; },
    'ZAOKR.DO.CAŁK': ([a]) => Math.floor(toNum(a)),
    'MOD': ([a, b]) => { const x = toNum(a), y = toNum(b); if (y === 0) throw DIV0; return x - y * Math.floor(x / y); },
    'ABS': ([a]) => Math.abs(toNum(a)),
    'PIERWIASTEK': ([a]) => { const x = toNum(a); if (x < 0) throw ARG; return Math.sqrt(x); },
    'POTĘGA': ([a, b]) => Math.pow(toNum(a), toNum(b)),
    'ROK': ([a]) => dparts(a)[0], 'MIESIĄC': ([a]) => dparts(a)[1], 'DZIEŃ': ([a]) => dparts(a)[2],
    'DZIEŃ.TYG': ([a, t]) => { const [y, m, d] = dparts(a); const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); const ty = t === undefined ? 1 : toNum(t); return ty === 2 ? (w + 6) % 7 + 1 : ty === 3 ? (w + 6) % 7 : w + 1; },
    'WYSZUKAJ.PIONOWO': ([v, r, k, ex]) => { const rows = Array.isArray(r) ? r : [[r]]; const col = toNum(k) - 1; const key = toStr(v).toLowerCase(); for (const row of rows) if (toStr(row[0]).toLowerCase() === key) return row[col] === undefined ? NA : row[col]; throw NA; },
    'PRAWDA': () => true, 'FAŁSZ': () => false
  };
  const AL = { SUM: 'SUMA', AVERAGE: 'ŚREDNIA', COUNT: 'ILE.LICZB', COUNTA: 'ILE.NIEPUSTYCH', COUNTIF: 'LICZ.JEŻELI', SUMIF: 'SUMA.JEŻELI', AVERAGEIF: 'ŚREDNIA.JEŻELI', AND: 'ORAZ', OR: 'LUB', NOT: 'NIE', LEN: 'DŁ', LEFT: 'LEWY', RIGHT: 'PRAWY', MID: 'FRAGMENT.TEKSTU', CONCATENATE: 'ZŁĄCZ.TEKSTY', CONCAT: 'ZŁĄCZ.TEKSTY', UPPER: 'LITERY.WIELKIE', LOWER: 'LITERY.MAŁE', ROUND: 'ZAOKR', ROUNDDOWN: 'ZAOKR.DÓŁ', ROUNDUP: 'ZAOKR.GÓRA', INT: 'ZAOKR.DO.CAŁK', SQRT: 'PIERWIASTEK', POWER: 'POTĘGA', YEAR: 'ROK', MONTH: 'MIESIĄC', DAY: 'DZIEŃ', WEEKDAY: 'DZIEŃ.TYG', VLOOKUP: 'WYSZUKAJ.PIONOWO', 'JEZELI': 'JEŻELI', 'LICZ.JEZELI': 'LICZ.JEŻELI', 'SREDNIA': 'ŚREDNIA', 'SUMA.JEZELI': 'SUMA.JEŻELI', 'DL': 'DŁ', IF: 'JEŻELI' };

  function create(el, opt) {
    const base = (opt.data || []).map(r => r.slice());
    let cells = Object.assign({}, opt.cells || {});
    const nC = Math.max(...base.map(r => r.length), 1) + 6, nR = base.length + 4;
    let sel = { r: 1, c: Math.max(...base.map(r => r.length), 1) }, cache = {}, stack = new Set(), astC = {};
    el.innerHTML = _t('<div class="fbar"><span class="adr" id="kAdr"></span><span class="fxl">fx</span><input id="kFx" autocomplete="off" spellcheck="false" aria-label="Zawartość komórki lub formuła"><button type="button" class="btn" id="kFill" title="Kopiuje formułę z zaznaczonej komórki do ostatniego wiersza danych (adresy względne się przesuwają)">Wypełnij w dół</button><button type="button" class="btn" id="kClr">Wyczyść kolumnę</button></div><div class="gw" tabindex="0" role="grid" aria-label="Arkusz: strzałki — wybór komórki, Enter — edycja"><table class="grid"><thead></thead><tbody></tbody></table></div><p class="ahelp">Kliknij komórkę i wpisz formułę, np. <code>=C2*D2</code>, potem Enter. Argumenty oddzielaj średnikiem: <code>=JEŻELI(C2&gt;5;1;0)</code>. Gotowe funkcje: SUMA, ŚREDNIA, MIN, MAX, ILE.LICZB, LICZ.JEŻELI, SUMA.JEŻELI, ŚREDNIA.JEŻELI, JEŻELI, ORAZ, LUB, DŁ, LEWY, PRAWY, FRAGMENT.TEKSTU, ZAOKR, MOD, ROK, MIESIĄC, DZIEŃ, DZIEŃ.TYG, WYSZUKAJ.PIONOWO. Zakres piszemy jako <code>C2:C81</code>, adres bezwzględny jako <code>$G$1</code>.</p>');
    const fx = el.querySelector('#kFx'), ad = el.querySelector('#kAdr'), gw = el.querySelector('.gw'), thead = el.querySelector('thead'), tbody = el.querySelector('tbody');
    thead.innerHTML = '<tr><th></th>' + Array.from({ length: nC }, (_, c) => '<th scope="col">' + colName(c) + '</th>').join('') + '</tr>';
    tbody.innerHTML = Array.from({ length: nR }, (_, r) => '<tr><th scope="row">' + (r + 1) + '</th>' + Array.from({ length: nC }, (_, c) => '<td data-r="' + r + '" data-c="' + c + '"></td>').join('') + '</tr>').join('');
    const raw = (r, c) => { const k = addr(r, c); if (k in cells) return cells[k]; const row = base[r]; return row && row[c] !== undefined ? row[c] : ''; };
    function lit(s) { if (typeof s === 'number') return s; if (s === '' || s == null) return ''; const t = String(s); if (/^-?\d+([.,]\d+)?$/.test(t.trim())) return Number(t.trim().replace(',', '.')); return t; }
    function val(r, c) {
      if (r < 0 || c < 0) return new Er('#ADR!');
      const k = addr(r, c); if (k in cache) return cache[k];
      const s = raw(r, c);
      if (typeof s !== 'string' || s[0] !== '=') return (cache[k] = lit(s));
      if (stack.has(k)) return CYC;
      stack.add(k); let v;
      try { const ast = astC[s] || (astC[s] = parse(s.slice(1))); v = ev(ast); if (Array.isArray(v)) v = v.flat(2)[0]; if (typeof v === 'number' && !Number.isFinite(v)) v = DIV0; }
      catch (e) { v = isE(e) ? e : ARG; }
      stack.delete(k); return (cache[k] = v === undefined ? '' : v);
    }
    function ev(n) {
      switch (n.k) {
        case 'n': return n.v;
        case 'ref': return val(n.a.r, n.a.c);
        case 'rg': { const r0 = Math.min(n.a.r, n.b.r), r1 = Math.max(n.a.r, n.b.r), c0 = Math.min(n.a.c, n.b.c), c1 = Math.max(n.a.c, n.b.c); const o = []; for (let r = r0; r <= r1; r++) { const row = []; for (let c = c0; c <= c1; c++) row.push(val(r, c)); o.push(row); } return o; }
        case 'neg': { const x = toNum(sc(ev(n.a))); if (isE(x)) throw x; return -x; }
        case 'fn': {
          const name = AL[n.n] || n.n;
          if (name === 'JEŻELI') { const c = toBool(sc(ev(n.args[0]))); if (isE(c)) throw c; const b = c ? n.args[1] : n.args[2]; return b === undefined ? c : sc(ev(b)); }
          if (name === 'JEŻELI.BŁĄD' || name === 'IFERROR') { const v = sc(ev(n.args[0])); return isE(v) ? sc(ev(n.args[1])) : v; }
          const f = F[name]; if (!f) throw NAME;
          const args = n.args.map(a => { const v = ev(a); if (!Array.isArray(v) && isE(v)) throw v; return v; });
          return f(args);
        }
        case 'b': {
          const a = sc(ev(n.a)), b = sc(ev(n.b));
          if (isE(a)) throw a; if (isE(b)) throw b;
          if (n.o === '&') return toStr(a) + toStr(b);
          if (['=', '<>', '<', '>', '<=', '>='].includes(n.o)) {
            let d; if (typeof a === 'string' || typeof b === 'string') { const x = toStr(a).toLowerCase(), y = toStr(b).toLowerCase(); d = x < y ? -1 : x > y ? 1 : 0; } else d = toNum(a) - toNum(b);
            return n.o === '=' ? d === 0 : n.o === '<>' ? d !== 0 : n.o === '<' ? d < 0 : n.o === '>' ? d > 0 : n.o === '<=' ? d <= 0 : d >= 0;
          }
          const x = toNum(a), y = toNum(b); if (isE(x)) throw x; if (isE(y)) throw y;
          if (n.o === '+') return x + y; if (n.o === '-') return x - y; if (n.o === '*') return x * y;
          if (n.o === '/') { if (y === 0) throw DIV0; return x / y; }
          return Math.pow(x, y);
        }
      }
      throw ARG;
    }
    const sc = v => Array.isArray(v) ? v.flat(2)[0] : v;
    function show(v) { return isE(v) ? v.c : typeof v === 'number' ? fmt(v) : typeof v === 'boolean' ? (v ? 'PRAWDA' : 'FAŁSZ') : String(v); }
    function render() {
      cache = {}; stack = new Set();
      for (const td of tbody.querySelectorAll('td')) {
        const r = +td.dataset.r, c = +td.dataset.c, v = val(r, c), s = raw(r, c);
        td.textContent = show(v);
        td.className = (typeof v === 'number' ? 'num' : '') + (isE(v) ? ' er' : '') + (typeof s === 'string' && s[0] === '=' ? ' fx' : '') + (r === 0 ? ' hd' : '') + (r === sel.r && c === sel.c ? ' sel' : '');
      }
      ad.textContent = addr(sel.r, sel.c);
      if (document.activeElement !== fx) fx.value = toStr(raw(sel.r, sel.c));
    }
    function pick(r, c, focusGrid) {
      sel = { r: Math.max(0, Math.min(nR - 1, r)), c: Math.max(0, Math.min(nC - 1, c)) };
      render();
      const td = tbody.querySelector('td[data-r="' + sel.r + '"][data-c="' + sel.c + '"]');
      if (td) td.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusGrid) gw.focus({ preventScroll: true });
    }
    function commit(v) {
      const k = addr(sel.r, sel.c), b = base[sel.r] && base[sel.r][sel.c] !== undefined ? String(base[sel.r][sel.c]) : '';
      if (v === b) delete cells[k]; else cells[k] = v;
      opt.onChange && opt.onChange(cells);
    }
    function shift(f, dr) {
      return f.split('"').map((part, i) => i % 2 ? part : part.replace(/(\$?)([A-Z]{1,2})(\$?)(\d+)(?![A-ZĄĆĘŁŃÓŚŹŻ(])/gi, (m, d1, col, d2, row) => d1 + col + d2 + (d2 ? row : (+row + dr)))).join('"');
    }
    tbody.addEventListener('mousedown', e => { const td = e.target.closest('td'); if (!td) return; e.preventDefault(); pick(+td.dataset.r, +td.dataset.c, true); });
    tbody.addEventListener('dblclick', e => { if (e.target.closest('td')) { fx.focus(); fx.select(); } });
    gw.addEventListener('keydown', e => {
      const k = e.key;
      if (k === 'ArrowUp') pick(sel.r - 1, sel.c); else if (k === 'ArrowDown') pick(sel.r + 1, sel.c);
      else if (k === 'ArrowLeft') pick(sel.r, sel.c - 1); else if (k === 'ArrowRight') pick(sel.r, sel.c + 1);
      else if (k === 'Enter' || k === 'F2') { fx.focus(); fx.select(); }
      else if (k === 'Delete' || k === 'Backspace') { commit(''); render(); }
      else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { fx.value = ''; fx.focus(); return; }
      else return;
      e.preventDefault();
    });
    fx.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); commit(fx.value.trim()); pick(sel.r + (e.shiftKey ? -1 : 1), sel.c, true); }
      else if (e.key === 'Tab') { e.preventDefault(); commit(fx.value.trim()); pick(sel.r, sel.c + (e.shiftKey ? -1 : 1), true); }
      else if (e.key === 'Escape') { e.preventDefault(); fx.value = toStr(raw(sel.r, sel.c)); gw.focus(); }
    });
    fx.addEventListener('blur', () => { const cur = toStr(raw(sel.r, sel.c)); if (fx.value.trim() !== cur) { commit(fx.value.trim()); render(); } });
    el.querySelector('#kFill').addEventListener('click', () => {
      const s = raw(sel.r, sel.c); if (typeof s !== 'string' || s[0] !== '=') { opt.say && opt.say(_t('Zaznacz komórkę z formułą (zaczyna się od =), którą chcesz skopiować w dół.')); return; }
      const last = base.length - 1; let n = 0;
      for (let r = sel.r + 1; r <= last; r++) { cells[addr(r, sel.c)] = shift(s, r - sel.r); n++; }
      opt.onChange && opt.onChange(cells); render(); opt.say && opt.say(_t('Skopiowano formułę do ') + n + _t(' komórek (do wiersza ') + (last + 1) + ').');
    });
    el.querySelector('#kClr').addEventListener('click', () => {
      const c = sel.c; for (let r = 0; r < nR; r++) delete cells[addr(r, c)];
      opt.onChange && opt.onChange(cells); render();
    });
    render();
    return {
      value(a) { const p = parseRef(a); cache = {}; return p ? val(p.r, p.c) : ARG; },
      set(c) { cells = Object.assign({}, c || {}); render(); },
      destroy() { el.innerHTML = ''; }
    };
  }
  root.KARK = { create, parse, colName, fmt };
})(window);
