/* CappyPasta — moduł SQL (sql.js / SQLite w przeglądarce).
   Wielokrotnego użytku: window.KSQL.run(skryptTworzący, zapytanie) → Promise<{ok, sets:[{columns, values}], err}>
   oraz KSQL.same(a, b, uporządkowane) — porównanie wyników zapytań (nazwy kolumn nie mają znaczenia). */
(function (root) {
  'use strict';
  const BASE = 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/';
  let lib = null, loading = null;
  function load() {
    if (lib) return Promise.resolve(lib);
    if (loading) return loading;
    loading = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = BASE + 'sql-wasm.js';
      s.onload = () => root.initSqlJs({ locateFile: f => BASE + f }).then(L => { lib = L; res(L); }, rej);
      s.onerror = () => { loading = null; rej(new Error(_t('Nie udało się wczytać modułu SQL. Sprawdź połączenie z internetem.'))); };
      document.head.appendChild(s);
    });
    return loading;
  }
  const norm = (v) => {
    if (v === null || v === undefined) return 'NULL';
    if (typeof v === 'number') return String(Math.round(v * 1e6) / 1e6);
    const t = String(v).trim(); const n = Number(t);
    return t !== '' && !Number.isNaN(n) ? String(Math.round(n * 1e6) / 1e6) : t.toLowerCase();
  };
  root.KSQL = {
    load,
    async run(setup, query) {
      try {
        const L = await load();
        const db = new L.Database();
        try {
          db.run(setup);
          const q = String(query || '').trim();
          if (!q) return { ok: false, sets: [], err: _t('Zapytanie jest puste.') };
          const sets = db.exec(q);
          return { ok: true, sets };
        } finally { db.close(); }
      } catch (e) {
        return { ok: false, sets: [], err: String(e && e.message || e).replace(/^Error: /, '') };
      }
    },
    same(a, b, ordered) {
      const A = (a || { values: [] }).values.map(r => r.map(norm).join('\u0001'));
      const B = (b || { values: [] }).values.map(r => r.map(norm).join('\u0001'));
      if (A.length !== B.length) return { ok: false, why: _t('Zapytanie zwraca ') + A.length + _t(' wierszy, a powinno ') + B.length + '.' };
      const ca = a && a.columns ? a.columns.length : 0, cb = b && b.columns ? b.columns.length : 0;
      if (ca !== cb) return { ok: false, why: _t('Zapytanie zwraca ') + ca + _t(' kolumn, a powinno ') + cb + '.' };
      if (ordered) { for (let i = 0; i < A.length; i++) if (A[i] !== B[i]) return { ok: false, why: _t('Wiersz ') + (i + 1) + _t(' się nie zgadza (sprawdź też kolejność — ORDER BY).') }; return { ok: true }; }
      const sa = A.slice().sort(), sb = B.slice().sort();
      for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return { ok: false, why: _t('Wyniki się różnią — sprawdź warunki WHERE i wybrane kolumny.') };
      return { ok: true };
    }
  };
})(window);
