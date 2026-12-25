/* CappyPasta - Matura z informatyki: treść kursu.
   Każde zadanie: id, cat, title, kind ('info' | 'quiz' | 'py' | 'sql' | 'ark'), src ('ai' | obiekt źródła CKE),
   goal (HTML), concepts, files() — dane przykładowe (deterministyczne), q — pytania z funkcją wzorcowego rozwiązania ref(pliki). */
(function (root) {
  'use strict';
  /* ---------- narzędzia ---------- */
  const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pickr = (r, a) => a[Math.floor(r() * a.length)];
  const shuffle = (r, a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const L = (t) => String(t || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const N = (t) => String(t || '').split(/\s+/).filter(Boolean).map(Number);
  const isPrime = (n) => { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const ndiv = (n) => { let c = 0; for (let d = 1; d * d <= n; d++) if (n % d === 0) c += d * d === n ? 1 : 2; return c; };
  const caesar = (s, k) => s.replace(/[A-Z]/g, ch => String.fromCharCode(65 + ((ch.charCodeAt(0) - 65 + k) % 26 + 26) % 26));
  const fact = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880];
  const AI = 'ai';

  const CATS = [
    { id: 'egz', name: 'Egzamin i formuły' },
    { id: 'zp', name: 'Zakres podstawowy' },
    { id: 'zr', name: 'Zakres rozszerzony' },
    { id: 'cke', name: 'Arkusze CKE z lat poprzednich' }
  ];

  const ARCH = 'https://www.otouczelnie.pl/artykul/28729/Arkusze-maturalne-informatyka-PDF-i-odpowiedzi';
  const cke = (rok, zad, extra) => ({ kind: 'cke', label: 'Arkusz CKE, egzamin maturalny z informatyki, poziom rozszerzony, maj ' + rok + ' (Formuła 2015), zadanie ' + zad + '.', url: ARCH, extra });

  const T = [];

  /* =====================================================================
     EGZAMIN I FORMUŁY
     ===================================================================== */
  T.push({
    id: 'f2023', cat: 'egz', title: 'Formuła 2023 — jak wygląda matura', kind: 'info', src: 'info',
    topics: 'poziom rozszerzony · 210 minut · komputer',
    doc: `
<p class="lead">Informatykę w Formule 2023 zdajesz wyłącznie na <b>poziomie rozszerzonym</b>, przy komputerze. Arkusz łączy zadania „na papierze” (analiza algorytmu, prawda/fałsz, systemy liczbowe) z zadaniami na komputerze, w których piszesz program, korzystasz z arkusza kalkulacyjnego i bazy danych.</p>
<div class="facts">
  <div><b>210 min</b><span>czas pracy</span></div>
  <div><b>50 pkt</b><span>maksymalny wynik</span></div>
  <div><b>3 języki</b><span>C/C++, Java, Python</span></div>
  <div><b>bez progu</b><span>przedmiot dodatkowy, wynik w %</span></div>
</div>
<h3>Z czego zdajesz</h3>
<p>Wymagania egzaminacyjne pochodzą z podstawy programowej informatyki dla liceum i technikum. Obejmują <b>zakres podstawowy</b> oraz <b>zakres rozszerzony</b>. Na rozszerzeniu musisz więc umieć także wszystko z zakresu podstawowego. Dlatego ten kurs ma oba działy.</p>
<ol class="steps">
  <li><b>Algorytmika i programowanie</b> — wczytywanie danych z pliku, pętle, napisy, liczby pierwsze, NWD, sortowanie, wyszukiwanie binarne, rekurencja, metoda połowienia, szybkie potęgowanie, schemat Hornera, algorytm zachłanny.</li>
  <li><b>Reprezentacja danych</b> — systemy liczbowe (2, 8, 16), kod U2, operacje bitowe, liczby ułamkowe.</li>
  <li><b>Arkusz kalkulacyjny</b> — formuły, LICZ.JEŻELI, SUMA.JEŻELI, JEŻELI, symulacje „dzień po dniu”, wykresy.</li>
  <li><b>Bazy danych</b> — zapytania SQL: SELECT, WHERE, ORDER BY, GROUP BY, HAVING, złączenia tabel.</li>
  <li><b>Analiza algorytmów</b> — śledzenie pseudokodu, złożoność obliczeniowa, poprawność.</li>
</ol>
<h3>Jak pracować w CappyPaście</h3>
<ul>
  <li>Zadania programistyczne rozwiązujesz w Pythonie, który działa w przeglądarce. Na maturze możesz wybrać też C/C++ albo Javę — algorytmy są te same.</li>
  <li>Dane (np. <code>liczby.txt</code>) są już wczytane. W zakładce <b>Dane</b> podejrzysz plik i możesz wgrać oryginalny plik z arkusza CKE.</li>
  <li>Odpowiedzi wpisujesz w pola pod treścią zadania i klikasz <b>Sprawdź</b>, tak jak na maturze przepisujesz wyniki do pliku <code>wyniki.txt</code>.</li>
</ul>
<p class="note">Organizację egzaminu (godziny, dozwolone programy, wersje środowisk) zawsze sprawdzaj w aktualnych komunikatach CKE i w szkole. Ten kurs ich nie zastępuje.</p>`,
    q: [
      { t: 'choice', q: 'Na jakim poziomie zdaje się informatykę w Formule 2023?', o: ['Tylko na podstawowym', 'Tylko na rozszerzonym', 'Na obu do wyboru'], a: 1 },
      { t: 'choice', q: 'Które języki programowania można wybrać na egzaminie?', o: ['C/C++, Java, Python', 'Python i JavaScript', 'Dowolny język', 'Tylko Python'], a: 0 },
      { t: 'choice', q: 'Czy egzamin na poziomie rozszerzonym ma próg zdawalności 30%?', o: ['Tak, jak na poziomie podstawowym', 'Nie — wynik podaje się w procentach, bez progu'], a: 1 },
      { t: 'choice', q: 'Czy na rozszerzeniu obowiązują też wymagania z zakresu podstawowego?', o: ['Tak', 'Nie'], a: 0 }
    ]
  });

  T.push({
    id: 'f2015', cat: 'egz', title: 'Formuła 2015 — kogo dotyczy', kind: 'info', src: 'info',
    topics: 'starsze arkusze · ta sama algorytmika',
    doc: `
<p class="lead">Formuła 2015 to wcześniejsza wersja matury. Zdają w niej absolwenci, którzy przystępowali już do matury w tej formule (m.in. absolwenci 3-letniego liceum i 4-letniego technikum sprzed reformy). Komunikat CKE o informatyce na 2027 rok obejmuje <b>obie formuły</b>.</p>
<h3>Po co uczniowi Formuły 2023 stare arkusze?</h3>
<p>Arkusze z lat 2015–2022 są w Formule 2015, ale zadania programistyczne mają tę samą budowę: plik z danymi, kilka podpunktów, wyniki do pliku. To najlepszy darmowy trening. Dlatego w dziale <b>Arkusze CKE z lat poprzednich</b> znajdziesz osiem zadań z tych lat — z treścią streszczoną własnymi słowami i linkiem do oryginału.</p>
<div class="cmp">
  <div><h4>Formuła 2015</h4><ul><li>Arkusze 2015–2022 (i nadal dla części zdających)</li><li>Programowanie, arkusz, bazy danych, teoria</li><li>Języki: C/C++, Java, Python</li></ul></div>
  <div><h4>Formuła 2023</h4><ul><li>Arkusze od maja 2023</li><li>Te same działy, wymagania z nowej podstawy programowej</li><li>Języki: C/C++, Java, Python</li></ul></div>
</div>
<p class="note">Jeśli nie wiesz, w której formule zdajesz — zapytaj w sekretariacie szkoły. To zależy od roku ukończenia szkoły i typu szkoły.</p>`,
    q: [
      { t: 'choice', q: 'W której formule są arkusze z lat 2015–2022?', o: ['Formuła 2015', 'Formuła 2023'], a: 0 },
      { t: 'choice', q: 'Czy zadania programistyczne ze starych arkuszy są dobrym treningiem do Formuły 2023?', o: ['Tak — budowa zadań i algorytmy są podobne', 'Nie — nowa matura nie ma programowania'], a: 0 }
    ]
  });

  T.push({
    id: 'kom2027', cat: 'egz', title: 'Komunikat CKE na 2027 — co nowego', kind: 'info', src: 'info',
    topics: 'wtyczki AI · OpenOffice · terminy',
    doc: `
<p class="lead">20 sierpnia 2026 r. dyrektor CKE ogłosił komunikat o egzaminie maturalnym z informatyki w 2027 r. Określa on systemy operacyjne, programy i języki programowania, z których można korzystać na egzaminie (Formuła 2023 i Formuła 2015).</p>
<div class="facts">
  <div><b>AI wyłączone</b><span>wtyczki generujące kod i asystenci w pakietach biurowych</span></div>
  <div><b>C/C++, Java, Python</b><span>języki bez zmian</span></div>
  <div><b>2028</b><span>koniec OpenOffice na liście programów</span></div>
  <div><b>maj / czerwiec</b><span>termin główny / dodatkowy 2027</span></div>
</div>
<h3>Najważniejsze</h3>
<ol class="steps">
  <li>Na stanowiskach egzaminacyjnych trzeba <b>odinstalować wtyczki AI</b>, które automatycznie generują kod w środowiskach programistycznych. Jeśli nie da się ich odinstalować — trzeba je wyłączyć. Dotyczy to także asystentów AI w pakietach biurowych (komunikat podaje przykład Copilota).</li>
  <li>Zdający nadal piszą programy w <b>C/C++, Javie lub Pythonie</b>.</li>
  <li><b>Od 2028 r.</b> nie będzie można wybrać OpenOffice / Apache OpenOffice jako programu użytkowego.</li>
</ol>
<h3>Co to znaczy dla Ciebie</h3>
<p>Ćwicz tak, jak będzie na egzaminie: <b>bez podpowiedzi AI w edytorze</b>. CappyPasta nie podpowiada kodu. Wskazówki i przykładowe rozwiązanie otwierasz sam, dopiero gdy spróbujesz. Dzięki temu na maturze nie zaskoczy Cię pusty edytor.</p>
<p class="src">Źródła: <a href="https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_EM_Komunikat_o_egzaminie_z_informatyki_2027_fin.pdf" target="_blank" rel="noopener">komunikat CKE z 20.08.2026 (PDF)</a> · <a href="https://www.maturalnie.pl/wiadomosci/matura-2027-informatyka-komunikat-cke/" target="_blank" rel="noopener">omówienie na maturalnie.pl</a> · <a href="https://bip.cke.gov.pl/artykul/286/1999/harmonogram-komunikaty-i-informacje" target="_blank" rel="noopener">BIP CKE — komunikaty 2026/2027</a>. Moc urzędową ma tylko pełny tekst komunikatu CKE.</p>`,
    q: [
      { t: 'choice', q: 'Co trzeba zrobić z wtyczkami AI, które generują kod w środowisku programistycznym?', o: ['Nic, można z nich korzystać', 'Odinstalować, a jeśli się nie da — wyłączyć', 'Używać tylko do sprawdzania wyników'], a: 1 },
      { t: 'text', q: 'Od którego roku nie będzie można wybrać OpenOffice / Apache OpenOffice? (rok)', a: '2028' },
      { t: 'choice', q: 'Czy zmieniła się lista języków programowania?', o: ['Tak, doszedł JavaScript', 'Nie — C/C++, Java, Python', 'Tak, usunięto Javę'], a: 1 }
    ]
  });

  T.push({
    id: 'ark2023', cat: 'egz', title: 'Arkusze Formuły 2023 (2023–2026)', kind: 'info', src: 'info',
    topics: 'pełne arkusze do pracy offline',
    doc: `
<p class="lead">Pełne arkusze z lat 2023–2026 (Formuła 2023) rozwiązuj w całości, z zegarem ustawionym na 210 minut — najlepiej w środowisku, które wybierzesz na maturę. Arkusze, pliki z danymi i zasady oceniania publikują CKE i okręgowe komisje egzaminacyjne.</p>
<ul class="links">
  <li><a href="https://www.otouczelnie.pl/artykul/28729/Arkusze-maturalne-informatyka-PDF-i-odpowiedzi" target="_blank" rel="noopener">Zestawienie arkuszy z informatyki z kolejnych lat (obie formuły)</a> — otouczelnie.pl</li>
  <li><a href="https://www.oke.poznan.pl/files/cms/875/minp_r0_100_a_2505_arkusz.pdf" target="_blank" rel="noopener">Arkusz maj 2025, Formuła 2023 (PDF)</a> — OKE Poznań</li>
  <li><a href="https://www.oke.poznan.pl/files/cms/829/minp_r0_100_2405_zasady.pdf" target="_blank" rel="noopener">Zasady oceniania maj 2024 (PDF)</a> — OKE Poznań</li>
  <li><a href="https://www.oke.krakow.pl/inf/filedata/w2025/MAT/EM_informatyka_2025_LUB.pdf" target="_blank" rel="noopener">Sprawozdanie z egzaminu 2025 — typowe błędy maturzystów</a> — OKE Kraków</li>
  <li><a href="https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/informatyka" target="_blank" rel="noopener">Podstawa programowa informatyki i materiały „Misja matura”</a> — Zintegrowana Platforma Edukacyjna</li>
</ul>
<h3>Jak wykorzystać je z CappyPastą</h3>
<ol class="steps">
  <li>Pobierz arkusz i pliki z danymi ze strony CKE/OKE.</li>
  <li>Zadania z programowania rozwiązuj w edytorze dowolnego zadania z Pythonem: wgraj plik w zakładce <b>Dane</b> i uruchom program.</li>
  <li>Wyniki porównaj z zasadami oceniania — oceniaj też, czy Twój program jest poprawny dla każdego przypadku, a nie tylko dla jednego pliku.</li>
</ol>
<p class="note">Treści arkuszy z lat 2023–2026 nie zostały tu przepisane. Korzystaj z oryginałów pod linkami powyżej.</p>`,
    q: []
  });

  /* =====================================================================
     ZAKRES PODSTAWOWY
     ===================================================================== */
  T.push({
    id: 'systemy', cat: 'zp', title: 'Systemy liczbowe', kind: 'quiz', src: AI,
    topics: 'dwójkowy · ósemkowy · szesnastkowy',
    goal: 'Zamieniaj liczby między systemami: 2, 8, 10 i 16. Na maturze to szybkie punkty — licz na kartce, bez kalkulatora.',
    concepts: [['zapis pozycyjny', 'cyfra × podstawa^pozycja, np. 1011₂ = 8 + 0 + 2 + 1 = 11'], ['10 → 2', 'dziel przez 2 i zapisuj reszty od końca'], ['2 ↔ 16', 'grupuj bity po 4 od prawej: 1111 = F'], ['2 ↔ 8', 'grupuj bity po 3 od prawej: 111 = 7']],
    q: [
      { t: 'text', q: 'Zapisz 45₁₀ w systemie dwójkowym.', a: '101101' },
      { t: 'text', q: 'Zapisz 11010110₂ w systemie dziesiętnym.', a: '214' },
      { t: 'text', q: 'Zapisz 2F₁₆ w systemie dziesiętnym.', a: '47' },
      { t: 'text', q: 'Zapisz 255₁₀ w systemie szesnastkowym.', a: 'FF' },
      { t: 'text', q: 'Oblicz 1011₂ + 0110₂ (wynik dwójkowo).', a: '10001' },
      { t: 'text', q: 'Zapisz 157₈ w systemie dziesiętnym.', a: '111' },
      { t: 'text', q: 'Oblicz 1010₂ · 11₂ (wynik dwójkowo).', a: '11110' }
    ],
    hints: ['45 = 32 + 8 + 4 + 1.', '2F₁₆ = 2·16 + 15.', '157₈ = 1·64 + 5·8 + 7.']
  });

  T.push({
    id: 'start', cat: 'zp', title: 'Pierwszy program: liczby.txt', kind: 'py', src: AI,
    topics: 'open() · pętla · sum · max',
    goal: 'W pliku <code>liczby.txt</code> jest 200 liczb całkowitych z przedziału [1, 10000], każda w osobnym wierszu. Napisz program, który wczyta liczby i obliczy odpowiedzi.',
    concepts: [['open("liczby.txt")', 'otwiera plik; pętla for wiersz in plik czyta kolejne wiersze'], ['int(w)', 'zamienia tekst na liczbę całkowitą'], ['x % 2 == 0', 'liczba parzysta'], ['round(x, 2)', 'zaokrąglenie do 2 miejsc po przecinku']],
    files() { const r = rng(11); return { 'liczby.txt': Array.from({ length: 200 }, () => ri(r, 1, 10000)).join('\n') + '\n' }; },
    starter: '# Wczytanie liczb z pliku liczby.txt (każda w osobnym wierszu)\nwith open("liczby.txt") as plik:\n    liczby = [int(w) for w in plik]\n\nprint("Wczytano liczb:", len(liczby))\n\n# Twój kod:\n',
    q: [
      { q: 'Suma wszystkich liczb', ref: f => String(N(f['liczby.txt']).reduce((s, x) => s + x, 0)) },
      { q: 'Największa liczba', ref: f => String(Math.max(...N(f['liczby.txt']))) },
      { q: 'Ile liczb jest parzystych?', ref: f => String(N(f['liczby.txt']).filter(x => x % 2 === 0).length) },
      { q: 'Średnia arytmetyczna (zaokrąglona do 2 miejsc po przecinku)', ref: f => { const a = N(f['liczby.txt']); return (a.reduce((s, x) => s + x, 0) / a.length).toFixed(2); } }
    ],
    hints: ['sum(liczby) i max(liczby) to gotowe funkcje Pythona. Na maturze warto też umieć napisać je pętlą.', 'Parzyste policzysz tak: sum(1 for x in liczby if x % 2 == 0).', 'Średnia = suma / liczba elementów. Wypisz ją przez print(f"{sr:.2f}").'],
    solution: 'with open("liczby.txt") as plik:\n    liczby = [int(w) for w in plik]\n\nsuma = 0\nnajw = liczby[0]\nparzyste = 0\nfor x in liczby:\n    suma += x\n    if x > najw:\n        najw = x\n    if x % 2 == 0:\n        parzyste += 1\n\nprint(suma)\nprint(najw)\nprint(parzyste)\nprint(f"{suma / len(liczby):.2f}")\n'
  });

  T.push({
    id: 'pierwsze', cat: 'zp', title: 'Dzielniki i liczby pierwsze', kind: 'py', src: AI,
    topics: 'test pierwszości · liczba dzielników',
    goal: 'W pliku <code>liczby.txt</code> jest 150 liczb naturalnych z przedziału [2, 5000]. Sprawdź, które są pierwsze, i znajdź liczbę o największej liczbie dzielników.',
    concepts: [['liczba pierwsza', 'ma dokładnie dwa dzielniki: 1 i samą siebie'], ['test do √n', 'wystarczy sprawdzać dzielniki d, dla których d·d ≤ n'], ['dzielniki parami', 'jeśli d dzieli n, to n // d też dzieli n']],
    files() { const r = rng(22); return { 'liczby.txt': Array.from({ length: 150 }, () => ri(r, 2, 5000)).join('\n') + '\n' }; },
    starter: 'def czy_pierwsza(n):\n    # uzupełnij: sprawdzaj dzielniki od 2 do pierwiastka z n\n    return True\n\n\nwith open("liczby.txt") as plik:\n    liczby = [int(w) for w in plik]\n\n',
    q: [
      { q: 'Ile liczb w pliku jest pierwszych?', ref: f => String(N(f['liczby.txt']).filter(isPrime).length) },
      { q: 'Największa liczba pierwsza w pliku', ref: f => String(Math.max(...N(f['liczby.txt']).filter(isPrime))) },
      { q: 'Liczba z największą liczbą dzielników (przy remisie — pierwsza w pliku)', ref: f => { let b = 0, bv = 0; for (const x of N(f['liczby.txt'])) { const d = ndiv(x); if (d > b) { b = d; bv = x; } } return String(bv); } }
    ],
    hints: ['Pętla: d = 2; while d * d <= n: if n % d == 0: return False; d += 1.', 'Licząc dzielniki, idź do √n i dodawaj 2 za każdą parę (d, n//d). Gdy d·d == n, dodaj 1.'],
    solution: 'def czy_pierwsza(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\n\ndef ile_dzielnikow(n):\n    ile = 0\n    d = 1\n    while d * d <= n:\n        if n % d == 0:\n            ile += 1 if d * d == n else 2\n        d += 1\n    return ile\n\n\nwith open("liczby.txt") as plik:\n    liczby = [int(w) for w in plik]\n\npierwsze = [x for x in liczby if czy_pierwsza(x)]\nprint(len(pierwsze))\nprint(max(pierwsze))\n\nnajl, najx = 0, 0\nfor x in liczby:\n    k = ile_dzielnikow(x)\n    if k > najl:\n        najl, najx = k, x\nprint(najx)\n'
  });

  T.push({
    id: 'nwd', cat: 'zp', title: 'NWD i NWW — algorytm Euklidesa', kind: 'py', src: AI,
    topics: 'Euklides · względnie pierwsze · NWW',
    goal: 'W pliku <code>pary.txt</code> jest 100 wierszy. W każdym są dwie liczby naturalne z przedziału [1, 1000], oddzielone spacją. Użyj algorytmu Euklidesa.',
    concepts: [['NWD(a, b)', 'dopóki b ≠ 0: (a, b) ← (b, a mod b); wynik to a'], ['względnie pierwsze', 'NWD(a, b) = 1'], ['NWW(a, b)', 'a · b / NWD(a, b)']],
    files() { const r = rng(33); const o = []; for (let i = 0; i < 100; i++) { if (r() < .35) { const g = ri(r, 2, 40); o.push(g * ri(r, 1, Math.floor(1000 / g)) + ' ' + g * ri(r, 1, Math.floor(1000 / g))); } else o.push(ri(r, 1, 1000) + ' ' + ri(r, 1, 1000)); } return { 'pary.txt': o.join('\n') + '\n' }; },
    starter: 'def nwd(a, b):\n    # algorytm Euklidesa — uzupełnij\n    return 1\n\n\nwith open("pary.txt") as plik:\n    for wiersz in plik:\n        a, b = map(int, wiersz.split())\n        # ...\n',
    q: [
      { q: 'Ile par to liczby względnie pierwsze?', ref: f => String(L(f['pary.txt']).map(N).filter(([a, b]) => gcd(a, b) === 1).length) },
      { q: 'Suma NWD wszystkich par', ref: f => String(L(f['pary.txt']).map(N).reduce((s, [a, b]) => s + gcd(a, b), 0)) },
      { q: 'Największa NWW spośród wszystkich par', ref: f => String(Math.max(...L(f['pary.txt']).map(N).map(([a, b]) => a / gcd(a, b) * b))) }
    ],
    hints: ['W Pythonie: while b: a, b = b, a % b.', 'NWW licz jako a // nwd(a, b) * b — unikasz dużych liczb pośrednich.'],
    solution: 'def nwd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\n\nwzgl = 0\nsuma = 0\nnww_max = 0\nwith open("pary.txt") as plik:\n    for wiersz in plik:\n        a, b = map(int, wiersz.split())\n        g = nwd(a, b)\n        if g == 1:\n            wzgl += 1\n        suma += g\n        nww_max = max(nww_max, a // g * b)\n\nprint(wzgl)\nprint(suma)\nprint(nww_max)\n'
  });

  const genWord = (r, a, b) => Array.from({ length: ri(r, a, b) }, () => pickr(r, 'abcdeiklmnoprstuwyz')).join('');
  T.push({
    id: 'napisy', cat: 'zp', title: 'Napisy: palindromy i anagramy', kind: 'py', src: AI,
    topics: 'odwracanie · sortowanie liter · Counter',
    goal: 'W pliku <code>slowa.txt</code> jest 120 wierszy. W każdym są dwa słowa z małych liter, oddzielone spacją.',
    concepts: [['palindrom', 'słowo czytane od tyłu jest takie samo: s == s[::-1]'], ['anagram', 'te same litery w innej kolejności: sorted(a) == sorted(b)'], ['len(s)', 'długość napisu']],
    files() {
      const r = rng(44), o = [];
      for (let i = 0; i < 120; i++) {
        let a = genWord(r, 3, 9);
        if (r() < .25) { const h = genWord(r, 1, 5); a = h + (r() < .5 ? pickr(r, 'aeiou') : '') + h.split('').reverse().join(''); }
        let b = r() < .3 ? shuffle(r, a.split('')).join('') : genWord(r, 3, 9);
        o.push(a + ' ' + b);
      }
      return { 'slowa.txt': o.join('\n') + '\n' };
    },
    starter: 'with open("slowa.txt") as plik:\n    for wiersz in plik:\n        a, b = wiersz.split()\n        # ...\n',
    q: [
      { q: 'W ilu wierszach pierwsze słowo jest palindromem?', ref: f => String(L(f['slowa.txt']).filter(l => { const a = l.split(/\s+/)[0]; return a === a.split('').reverse().join(''); }).length) },
      { q: 'W ilu wierszach słowa są anagramami (ten sam zestaw liter)?', ref: f => String(L(f['slowa.txt']).filter(l => { const [a, b] = l.split(/\s+/); return a.split('').sort().join('') === b.split('').sort().join(''); }).length) },
      { q: 'Najdłuższy palindrom wśród wszystkich słów w pliku (przy remisie — pierwszy)', ref: f => { let best = ''; for (const l of L(f['slowa.txt'])) for (const w of l.split(/\s+/)) if (w === w.split('').reverse().join('') && w.length > best.length) best = w; return best; } }
    ],
    hints: ['Odwrócony napis: s[::-1].', 'Dwa słowa są anagramami, gdy sorted(a) == sorted(b).', 'Przeglądaj słowa po kolei i zapamiętuj palindrom tylko wtedy, gdy jest ściśle dłuższy od dotychczasowego.'],
    solution: 'pal = 0\nana = 0\nnajdl = ""\nwith open("slowa.txt") as plik:\n    for wiersz in plik:\n        a, b = wiersz.split()\n        if a == a[::-1]:\n            pal += 1\n        if sorted(a) == sorted(b):\n            ana += 1\n        for w in (a, b):\n            if w == w[::-1] and len(w) > len(najdl):\n                najdl = w\nprint(pal)\nprint(ana)\nprint(najdl)\n'
  });

  const VOC = ['KAPIBARA', 'MATURA', 'PROGRAM', 'PYTHON', 'PLIK', 'DANE', 'ALGORYTM', 'LISTA', 'PETLA', 'WARUNEK', 'FUNKCJA', 'TABELA', 'ZADANIE', 'SZKOLA', 'WYNIK', 'LICZBA', 'NAPIS', 'KLUCZ', 'SZYFR', 'RZEKA', 'TRAWA', 'SLONCE', 'WODA', 'OBIAD', 'KOD'];
  T.push({
    id: 'cezar', cat: 'zp', title: 'Szyfr Cezara', kind: 'py', src: AI,
    topics: 'ord · chr · reszta z dzielenia',
    goal: 'Plik <code>tajne.txt</code> zawiera 20 wierszy tekstu zaszyfrowanego <b>szyfrem Cezara z kluczem 5</b>. Każda wielka litera A–Z jest przesunięta o 5 pozycji w prawo (Z → E). Spacje się nie zmieniają.',
    concepts: [['ord("A")', '65 — kod znaku'], ['chr(65)', '"A" — znak o kodzie'], ['szyfrowanie', 'nowa = (stara − 65 + k) mod 26 + 65'], ['klucz > 26', 'działa jak klucz mod 26 (107 mod 26 = 3)']],
    files() { const r = rng(55), o = []; for (let i = 0; i < 20; i++) { const n = ri(r, 3, 6), w = []; for (let j = 0; j < n; j++) w.push(pickr(r, VOC)); o.push(caesar(w.join(' '), 5)); } return { 'tajne.txt': o.join('\n') + '\n' }; },
    starter: 'def szyfruj(tekst, k):\n    wynik = ""\n    for z in tekst:\n        if "A" <= z <= "Z":\n            wynik += z  # uzupełnij przesunięcie\n        else:\n            wynik += z\n    return wynik\n\n\nwith open("tajne.txt") as plik:\n    wiersze = [w.rstrip("\\n") for w in plik]\n',
    q: [
      { q: 'Pierwszy wiersz po odszyfrowaniu', ref: f => caesar(L(f['tajne.txt'])[0] || '', -5) },
      { q: 'Ile odszyfrowanych wierszy zawiera słowo KAPIBARA?', ref: f => String(L(f['tajne.txt']).filter(l => caesar(l, -5).split(/\s+/).includes('KAPIBARA')).length) },
      { q: 'Zaszyfruj słowo MATURA kluczem 107', ref: () => caesar('MATURA', 107) }
    ],
    hints: ['Odszyfrowanie to szyfrowanie kluczem −5 (albo 21).', 'chr((ord(z) - 65 + k) % 26 + 65) — w Pythonie % zawsze daje wynik nieujemny.', '107 % 26 = 3.'],
    solution: 'def szyfruj(tekst, k):\n    wynik = ""\n    for z in tekst:\n        if "A" <= z <= "Z":\n            wynik += chr((ord(z) - 65 + k) % 26 + 65)\n        else:\n            wynik += z\n    return wynik\n\n\nwith open("tajne.txt") as plik:\n    wiersze = [w.rstrip("\\n") for w in plik]\n\njawne = [szyfruj(w, -5) for w in wiersze]\nprint(jawne[0])\nprint(sum(1 for w in jawne if "KAPIBARA" in w.split()))\nprint(szyfruj("MATURA", 107))\n'
  });

  const TEA = [['Matcha', 42.5], ['Sencha', 18.9], ['Earl Grey', 12.4], ['Rooibos', 15.2], ['Yerba Mate', 21.75]];
  const dayStr = (i, y, m, d) => { const t = new Date(Date.UTC(y, m - 1, d + i)); return t.toISOString().slice(0, 10); };
  T.push({
    id: 'arkusz1', cat: 'zp', title: 'Arkusz: herbaciarnia', kind: 'ark', src: AI,
    topics: 'formuły · LICZ.JEŻELI · SUMA.JEŻELI',
    goal: 'W arkuszu są transakcje herbaciarni z pierwszych miesięcy 2026 r.: data, herbata, ilość opakowań i cena za opakowanie (zł). Dopisz kolumnę z wartością transakcji i odpowiedz na pytania.',
    concepts: [['=C2*D2', 'mnożenie wartości z dwóch komórek'], ['Wypełnij w dół', 'kopiuje formułę do kolejnych wierszy; C2 zmienia się w C3, C4…'], ['=LICZ.JEŻELI(B2:B81;"Matcha")', 'liczy komórki spełniające warunek'], ['=SUMA.JEŻELI(B2:B81;"Sencha";C2:C81)', 'sumuje wartości z wierszy spełniających warunek']],
    table() { const r = rng(66), rows = [['Data', 'Herbata', 'Ilość', 'Cena']]; for (let i = 0; i < 80; i++) { const t = pickr(r, TEA); rows.push([dayStr(Math.floor(i * 1.3), 2026, 1, 2), t[0], ri(r, 1, 12), t[1]]); } return rows; },
    q: [
      { q: 'Łączny przychód ze wszystkich transakcji (zł, 2 miejsca po przecinku)', ref: (f, t) => t.slice(1).reduce((s, x) => s + x[2] * x[3], 0).toFixed(2) },
      { q: 'Ile było transakcji herbaty Matcha?', ref: (f, t) => String(t.slice(1).filter(x => x[1] === 'Matcha').length) },
      { q: 'Łączna liczba sprzedanych opakowań Senchy', ref: (f, t) => String(t.slice(1).filter(x => x[1] === 'Sencha').reduce((s, x) => s + x[2], 0)) },
      { q: 'Która herbata przyniosła największy przychód? (nazwa)', ref: (f, t) => { const m = {}; t.slice(1).forEach(x => m[x[1]] = (m[x[1]] || 0) + x[2] * x[3]); return Object.entries(m).sort((a, b) => b[1] - a[1])[0][0]; } }
    ],
    hints: ['W E1 wpisz nagłówek „Wartość”, w E2 formułę =C2*D2, potem „Wypełnij w dół”.', 'Przychód łączny: =SUMA(E2:E81).', 'Dla każdej herbaty możesz w osobnej komórce policzyć =SUMA.JEŻELI(B2:B81;"Matcha";E2:E81).'],
    solution: 'E1: Wartość\nE2: =C2*D2   → Wypełnij w dół\nG2: =SUMA(E2:E81)\nG3: =LICZ.JEŻELI(B2:B81;"Matcha")\nG4: =SUMA.JEŻELI(B2:B81;"Sencha";C2:C81)\nH2…H6: =SUMA.JEŻELI($B$2:$B$81;"Matcha";$E$2:$E$81) — i tak dla każdej herbaty'
  });

  const CAPS = ['Kapi', 'Bara', 'Pestka', 'Orzeszek', 'Mango', 'Fasola', 'Kluska', 'Tofu', 'Rzepka', 'Bąbel', 'Miodek', 'Pianka', 'Rumba', 'Kakao', 'Melon', 'Figa', 'Kiwi', 'Pralinka', 'Grzanka', 'Wafel', 'Bułka', 'Puszek', 'Żelka', 'Imbir', 'Cynamon', 'Jagoda', 'Groszek', 'Kokos', 'Śliwka', 'Bazyl'];
  const sqlEsc = s => "'" + String(s).replace(/'/g, "''") + "'";
  T.push({
    id: 'sql1', cat: 'zp', title: 'Baza danych: SELECT i WHERE', kind: 'sql', src: AI,
    topics: 'SELECT · WHERE · ORDER BY · COUNT · ROUND',
    goal: 'Baza ogrodu zoologicznego ma tabelę <code>kapibary(id, imie, wiek, waga, wybieg)</code>. Wiek jest w latach, waga w kilogramach. Dla każdego pytania napisz jedno zapytanie SQL.',
    concepts: [['SELECT kolumny FROM tabela', 'wybór kolumn'], ['WHERE warunek', 'filtrowanie wierszy, tekst w apostrofach: wybieg = \'Staw\''], ['ORDER BY kolumna DESC', 'sortowanie malejąco'], ['COUNT(*), MAX(), AVG()', 'funkcje agregujące; ROUND(x, 1) zaokrągla']],
    setup() { const r = rng(77); let s = 'CREATE TABLE kapibary(id INTEGER PRIMARY KEY, imie TEXT, wiek INTEGER, waga REAL, wybieg TEXT);\n'; const used = new Set(); CAPS.forEach((n, i) => { let w; do { w = ri(r, 350, 660) / 10; } while (used.has(w)); used.add(w); s += 'INSERT INTO kapibary VALUES(' + (i + 1) + ',' + sqlEsc(n) + ',' + ri(r, 1, 11) + ',' + w + ',' + sqlEsc(pickr(r, ['Bagno', 'Łąka', 'Staw'])) + ');\n'; }); return s; },
    q: [
      { q: 'Imiona i wagi kapibar z wybiegu Staw, od najcięższej do najlżejszej', sql: "SELECT imie, waga FROM kapibary WHERE wybieg = 'Staw' ORDER BY waga DESC;", ordered: true },
      { q: 'Ile kapibar ma co najmniej 5 lat?', sql: 'SELECT COUNT(*) FROM kapibary WHERE wiek >= 5;' },
      { q: 'Imię najcięższej kapibary', sql: 'SELECT imie FROM kapibary ORDER BY waga DESC LIMIT 1;' },
      { q: 'Średnia waga kapibar z wybiegu Łąka, zaokrąglona do 1 miejsca po przecinku', sql: "SELECT ROUND(AVG(waga), 1) FROM kapibary WHERE wybieg = 'Łąka';" }
    ],
    hints: ['Tekst w SQL zapisujemy w apostrofach: \'Staw\'.', 'Najcięższa: ORDER BY waga DESC LIMIT 1 albo WHERE waga = (SELECT MAX(waga) FROM kapibary).'],
    starterSql: 'SELECT * FROM kapibary;'
  });

  T.push({
    id: 'sieci', cat: 'zp', title: 'Sieci, bezpieczeństwo i prawo', kind: 'quiz', src: AI,
    topics: 'adresy IP · DNS · porty · licencje · 2FA',
    goal: 'Pytania zamknięte z zakresu sieci komputerowych, bezpieczeństwa i prawa autorskiego — tak jak w części teoretycznej arkusza.',
    concepts: [['/24', 'maska 255.255.255.0 — 256 adresów, z czego 254 dla hostów'], ['adresy prywatne', '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16'], ['DNS', 'tłumaczy nazwy domen na adresy IP']],
    q: [
      { t: 'choice', q: 'Ile adresów można przydzielić urządzeniom w sieci 192.168.10.0/24?', o: ['256', '255', '254', '24'], a: 2 },
      { t: 'choice', q: 'Do czego służy DNS?', o: ['Do automatycznego przydzielania adresów IP', 'Do zamiany nazw domen na adresy IP', 'Do szyfrowania połączeń', 'Do wysyłania poczty'], a: 1 },
      { t: 'choice', q: 'Domyślny port protokołu HTTPS to', o: ['80', '21', '443', '25'], a: 2 },
      { t: 'choice', q: 'Który adres należy do puli adresów prywatnych?', o: ['8.8.8.8', '10.12.0.5', '172.40.1.1', '193.0.2.1'], a: 1 },
      { t: 'choice', q: 'Licencja GNU GPL pozwala', o: ['używać programu tylko w celach niekomercyjnych', 'modyfikować i rozpowszechniać program, jeśli zmieniony kod też udostępnisz na licencji GPL', 'zamknąć kod źródłowy po modyfikacji', 'korzystać z programu tylko przez 30 dni'], a: 1 },
      { t: 'choice', q: 'Uwierzytelnianie dwuskładnikowe (2FA) polega na', o: ['podaniu hasła dwa razy', 'potwierdzeniu tożsamości dwoma różnymi sposobami, np. hasłem i kodem z aplikacji', 'używaniu dwóch kont', 'zmianie hasła co dwa tygodnie'], a: 1 },
      { t: 'choice', q: 'Phishing to', o: ['podszywanie się pod zaufaną instytucję, żeby wyłudzić dane', 'wirus niszczący dysk', 'atak przez przeciążenie serwera', 'kopia zapasowa w chmurze'], a: 0 }
    ]
  });

  T.push({
    id: 'pseudokod', cat: 'zp', title: 'Analiza algorytmu w pseudokodzie', kind: 'quiz', src: AI,
    topics: 'śledzenie pętli · wynik algorytmu',
    goal: 'Prześledź algorytmy na kartce — tak jak w zadaniach „uzupełnij tabelę” na maturze. Możesz sprawdzić się, przepisując je do Pythona w innym zadaniu.',
    pre: 'Algorytm A\n  s ← 0\n  dla i = 1, 2, …, n wykonuj\n      jeżeli (i mod 3 = 0) lub (i mod 5 = 0)\n          s ← s + i\n  wypisz s\n\nAlgorytm B\n  x ← n;  k ← 0\n  dopóki x > 0 wykonuj\n      k ← k + (x mod 10)\n      x ← x div 10\n  wypisz k\n\nAlgorytm C\n  x ← n;  k ← 0\n  dopóki x > 1 wykonuj\n      jeżeli x jest parzyste:  x ← x div 2\n      w przeciwnym razie:      x ← 3·x + 1\n      k ← k + 1\n  wypisz k',
    q: [
      { t: 'text', q: 'Algorytm A: co wypisze dla n = 10?', a: '33' },
      { t: 'text', q: 'Algorytm A: co wypisze dla n = 20?', a: '98' },
      { t: 'text', q: 'Algorytm B: co wypisze dla n = 2026?', a: '10' },
      { t: 'choice', q: 'Algorytm B oblicza', o: ['liczbę cyfr n', 'sumę cyfr n', 'odwrócenie liczby n', 'resztę z dzielenia n przez 10'], a: 1 },
      { t: 'text', q: 'Algorytm C: co wypisze dla n = 6?', a: '8' }
    ]
  });

  /* =====================================================================
     ZAKRES ROZSZERZONY
     ===================================================================== */
  T.push({
    id: 'rekurencja', cat: 'zr', title: 'Rekurencja — analiza wywołań', kind: 'quiz', src: AI,
    topics: 'drzewo wywołań · szybkie potęgowanie rekurencyjne',
    goal: 'Prześledź funkcje rekurencyjne. Narysuj drzewo wywołań — to najpewniejszy sposób, żeby nie pomylić się w liczeniu.',
    pre: 'funkcja F(n)\n    jeżeli n ≤ 1:  zwróć 1\n    zwróć F(n − 1) + F(n − 2) + 1\n\nfunkcja P(a, b)          // b ≥ 0\n    jeżeli b = 0:  zwróć 1\n    jeżeli b parzyste:\n        t ← P(a, b div 2)\n        zwróć t · t\n    zwróć a · P(a, b − 1)',
    q: [
      { t: 'text', q: 'Ile wynosi F(5)?', a: '15' },
      { t: 'text', q: 'Ile razy łącznie zostanie wywołana funkcja F przy obliczaniu F(4) (licząc pierwsze wywołanie)?', a: '9' },
      { t: 'choice', q: 'Jak rośnie liczba wywołań F(n) wraz z n?', o: ['liniowo', 'logarytmicznie', 'wykładniczo', 'jest stała'], a: 2 },
      { t: 'text', q: 'Ile wynosi P(2, 10)?', a: '1024' },
      { t: 'text', q: 'Ile razy łącznie zostanie wywołana funkcja P przy obliczaniu P(2, 10)?', a: '6' },
      { t: 'choice', q: 'Funkcja P to przykład', o: ['metody zachłannej', 'szybkiego potęgowania (dziel i zwyciężaj)', 'wyszukiwania binarnego', 'sita Eratostenesa'], a: 1 }
    ],
    hints: ['F(0)=F(1)=1, F(2)=3, F(3)=5…', 'P(2,10) → P(2,5) → P(2,4) → P(2,2) → P(2,1) → P(2,0).']
  });

  T.push({
    id: 'binarne', cat: 'zr', title: 'Wyszukiwanie binarne', kind: 'py', src: AI,
    topics: 'połowienie przedziału · O(log n)',
    goal: 'Plik <code>posortowane.txt</code> zawiera 1000 różnych liczb naturalnych w kolejności rosnącej. Plik <code>zapytania.txt</code> zawiera 60 liczb. Dla każdej liczby z zapytań sprawdź <b>wyszukiwaniem binarnym</b>, czy występuje w pierwszym pliku i na której pozycji (numerujemy od 1).',
    concepts: [['lewy, prawy', 'granice przeszukiwanego przedziału'], ['środek', '(lewy + prawy) // 2'], ['złożoność', 'O(log n) — dla 1000 elementów najwyżej 10 kroków']],
    files() { const r = rng(88), s = new Set(); while (s.size < 1000) s.add(ri(r, 1, 20000)); const a = [...s].sort((x, y) => x - y); const q = []; for (let i = 0; i < 60; i++) q.push(r() < .5 ? pickr(r, a) : ri(r, 1, 20000)); return { 'posortowane.txt': a.join('\n') + '\n', 'zapytania.txt': q.join('\n') + '\n' }; },
    starter: 'def szukaj(t, x):\n    lewy, prawy = 0, len(t) - 1\n    # uzupełnij: zwróć indeks x w t albo -1\n    return -1\n\n\nwith open("posortowane.txt") as p:\n    t = [int(w) for w in p]\nwith open("zapytania.txt") as p:\n    zap = [int(w) for w in p]\n',
    q: [
      { q: 'Ile liczb z zapytań występuje w pliku posortowane.txt?', ref: f => { const a = N(f['posortowane.txt']), s = new Set(a); return String(N(f['zapytania.txt']).filter(x => s.has(x)).length); } },
      { q: 'Suma pozycji (od 1) znalezionych liczb', ref: f => { const a = N(f['posortowane.txt']), m = new Map(a.map((x, i) => [x, i + 1])); return String(N(f['zapytania.txt']).reduce((s, x) => s + (m.get(x) || 0), 0)); } },
      { q: 'Ile co najwyżej porównań ze środkowym elementem wykona wyszukiwanie binarne w ciągu 1000 elementów?', ref: () => '10' }
    ],
    hints: ['while lewy <= prawy: s = (lewy + prawy) // 2; jeśli t[s] == x → znaleziono; jeśli t[s] < x → lewy = s + 1; inaczej prawy = s − 1.', 'Liczba kroków to ⌊log₂ n⌋ + 1.'],
    solution: 'def szukaj(t, x):\n    lewy, prawy = 0, len(t) - 1\n    while lewy <= prawy:\n        s = (lewy + prawy) // 2\n        if t[s] == x:\n            return s\n        if t[s] < x:\n            lewy = s + 1\n        else:\n            prawy = s - 1\n    return -1\n\n\nwith open("posortowane.txt") as p:\n    t = [int(w) for w in p]\nwith open("zapytania.txt") as p:\n    zap = [int(w) for w in p]\n\nile = 0\nsuma = 0\nfor x in zap:\n    i = szukaj(t, x)\n    if i >= 0:\n        ile += 1\n        suma += i + 1\nprint(ile)\nprint(suma)\n\n# maksymalna liczba kroków: ile razy można połowić 1000 elementów\nn, kroki = 1000, 0\nwhile n > 0:\n    n //= 2\n    kroki += 1\nprint(kroki)\n'
  });

  const bis = (f, a, b, eps) => { while (b - a > eps) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
  T.push({
    id: 'polowienie', cat: 'zr', title: 'Metoda połowienia przedziału', kind: 'py', src: AI,
    topics: 'miejsce zerowe · pierwiastek · dokładność',
    goal: 'Funkcja <code>f(x) = x³ − 2x − 5</code> ma w przedziale [2, 3] dokładnie jedno miejsce zerowe (f(2) &lt; 0, f(3) &gt; 0). Znajdź je metodą połowienia przedziału. Ten program nie potrzebuje pliku z danymi.',
    concepts: [['warunek', 'jeśli f(a)·f(s) ≤ 0, miejsce zerowe jest w [a, s]; inaczej w [s, b]'], ['dokładność', 'kończ, gdy b − a < ε'], ['liczba kroków', 'po k krokach długość przedziału to (b − a) / 2^k']],
    starter: 'def f(x):\n    return x**3 - 2*x - 5\n\n\na, b = 2.0, 3.0\n# uzupełnij pętlę połowienia\n',
    q: [
      { q: 'Miejsce zerowe f, zaokrąglone do 3 miejsc po przecinku', ref: () => bis(x => x ** 3 - 2 * x - 5, 2, 3, 1e-10).toFixed(3) },
      { q: 'Ile kroków połowienia trzeba wykonać, żeby z przedziału o długości 1 otrzymać przedział krótszy niż 0,001?', ref: () => '10' },
      { q: '√7 obliczony metodą połowienia (miejsce zerowe x² − 7 w [2, 3]), zaokrąglony do 4 miejsc', ref: () => bis(x => x * x - 7, 2, 3, 1e-10).toFixed(4) }
    ],
    hints: ['while b - a > 1e-9: s = (a + b) / 2; …', '2^10 = 1024 > 1000.'],
    solution: 'def polowienie(f, a, b, eps=1e-9):\n    while b - a > eps:\n        s = (a + b) / 2\n        if f(a) * f(s) <= 0:\n            b = s\n        else:\n            a = s\n    return (a + b) / 2\n\n\nprint(f"{polowienie(lambda x: x**3 - 2*x - 5, 2, 3):.3f}")\n\nk, d = 0, 1.0\nwhile d >= 0.001:\n    d /= 2\n    k += 1\nprint(k)\n\nprint(f"{polowienie(lambda x: x*x - 7, 2, 3):.4f}")\n'
  });

  const invCount = (a) => { let c = 0; const ms = (x) => { if (x.length < 2) return x; const m = x.length >> 1, l = ms(x.slice(0, m)), r = ms(x.slice(m)), o = []; let i = 0, j = 0; while (i < l.length && j < r.length) { if (l[i] <= r[j]) o.push(l[i++]); else { c += l.length - i; o.push(r[j++]); } } return o.concat(l.slice(i), r.slice(j)); }; ms(a); return c; };
  T.push({
    id: 'scalanie', cat: 'zr', title: 'Sortowanie przez scalanie', kind: 'py', src: AI,
    topics: 'dziel i zwyciężaj · O(n log n) · inwersje',
    goal: 'W pliku <code>dane.txt</code> jest 501 liczb naturalnych. Zaimplementuj <b>sortowanie przez scalanie</b> (bez sort() i sorted()) i przy okazji policz <b>inwersje</b>, czyli pary (i, j), dla których i &lt; j i t[i] &gt; t[j].',
    concepts: [['dziel', 'podziel ciąg na dwie połowy i posortuj każdą rekurencyjnie'], ['scal', 'łącz dwie posortowane połowy, biorąc mniejszy z początkowych elementów'], ['inwersje', 'gdy bierzesz element z prawej połowy, tworzy on inwersję z każdym pozostałym elementem lewej']],
    files() { const r = rng(99); return { 'dane.txt': Array.from({ length: 501 }, () => ri(r, 1, 100000)).join('\n') + '\n' }; },
    starter: 'def scal_sort(t):\n    # zwróć (posortowana_lista, liczba_inwersji)\n    if len(t) <= 1:\n        return t, 0\n    # ...\n    return t, 0\n\n\nwith open("dane.txt") as p:\n    t = [int(w) for w in p]\n',
    q: [
      { q: 'Liczba inwersji w ciągu z pliku', ref: f => String(invCount(N(f['dane.txt']))) },
      { q: 'Mediana (środkowy element po posortowaniu)', ref: f => { const a = N(f['dane.txt']).sort((x, y) => x - y); return String(a[(a.length - 1) >> 1]); } },
      { q: 'Suma 10 najmniejszych liczb', ref: f => String(N(f['dane.txt']).sort((x, y) => x - y).slice(0, 10).reduce((s, x) => s + x, 0)) }
    ],
    hints: ['Podział: s = len(t) // 2; lewa, il = scal_sort(t[:s]); prawa, ip = scal_sort(t[s:]).', 'W scalaniu: gdy prawa[j] < lewa[i], dodaj len(lewa) − i do licznika inwersji.', 'Uwaga: przy równych elementach bierz najpierw z lewej (≤), bo równe liczby nie tworzą inwersji.'],
    solution: 'def scal_sort(t):\n    if len(t) <= 1:\n        return t, 0\n    s = len(t) // 2\n    lewa, il = scal_sort(t[:s])\n    prawa, ip = scal_sort(t[s:])\n    wynik = []\n    inw = il + ip\n    i = j = 0\n    while i < len(lewa) and j < len(prawa):\n        if lewa[i] <= prawa[j]:\n            wynik.append(lewa[i]); i += 1\n        else:\n            wynik.append(prawa[j]); j += 1\n            inw += len(lewa) - i\n    wynik += lewa[i:] + prawa[j:]\n    return wynik, inw\n\n\nwith open("dane.txt") as p:\n    t = [int(w) for w in p]\n\nposort, inw = scal_sort(t)\nprint(inw)\nprint(posort[(len(posort) - 1) // 2])\nprint(sum(posort[:10]))\n'
  });

  const sieve = (n) => { const s = new Uint8Array(n + 1); s[0] = s[1] = 1; for (let i = 2; i * i <= n; i++) if (!s[i]) for (let j = i * i; j <= n; j += i) s[j] = 1; return s; };
  T.push({
    id: 'sito', cat: 'zr', title: 'Sito Eratostenesa', kind: 'py', src: AI,
    topics: 'tablica wykreśleń · liczby bliźniacze',
    goal: 'Zaimplementuj sito Eratostenesa i odpowiedz na pytania. Test pierwszości liczby po liczbie będzie tu za wolny — sito policzy wszystko w ułamku sekundy. Ten program nie potrzebuje pliku z danymi.',
    concepts: [['sito', 'tablica wartości logicznych; dla każdej pierwszej p wykreśl p², p²+p, p²+2p…'], ['złożoność', 'O(n log log n)'], ['liczby bliźniacze', 'para liczb pierwszych różniących się o 2, np. (11, 13)']],
    starter: 'N = 2_000_000\npierwsza = [True] * (N + 1)\npierwsza[0] = pierwsza[1] = False\n# uzupełnij sito\n',
    q: [
      { q: 'Ile jest liczb pierwszych nie większych niż 1 000 000?', ref: () => { const s = sieve(1e6); let c = 0; for (let i = 0; i <= 1e6; i++) if (!s[i]) c++; return String(c); } },
      { q: 'Suma liczb pierwszych mniejszych niż 2 000 000', ref: () => { const s = sieve(2e6); let c = 0; for (let i = 0; i < 2e6; i++) if (!s[i]) c += i; return String(c); } },
      { q: 'Ile jest par liczb bliźniaczych (p, p + 2), w których p + 2 ≤ 1000?', ref: () => { const s = sieve(1000); let c = 0; for (let p = 2; p + 2 <= 1000; p++) if (!s[p] && !s[p + 2]) c++; return String(c); } }
    ],
    hints: ['p = 2; while p * p <= N: if pierwsza[p]: for k in range(p*p, N+1, p): pierwsza[k] = False; p += 1', 'Szybciej: pierwsza[p*p::p] = [False] * len(range(p*p, N+1, p)).'],
    solution: 'N = 2_000_000\npierwsza = [True] * (N + 1)\npierwsza[0] = pierwsza[1] = False\np = 2\nwhile p * p <= N:\n    if pierwsza[p]:\n        pierwsza[p*p::p] = [False] * len(range(p*p, N + 1, p))\n    p += 1\n\nprint(sum(1 for i in range(1_000_001) if pierwsza[i]))\nprint(sum(i for i in range(N) if pierwsza[i]))\nprint(sum(1 for p in range(2, 999) if pierwsza[p] and pierwsza[p + 2]))\n'
  });

  T.push({
    id: 'horner', cat: 'zr', title: 'Szybkie potęgowanie i schemat Hornera', kind: 'py', src: AI,
    topics: 'potęgowanie modularne · wielomiany · systemy liczbowe',
    goal: 'Ćwicz dwa algorytmy „liczbowe”: szybkie potęgowanie (z resztą z dzielenia) i schemat Hornera. Plik <code>binarne.txt</code> zawiera 100 liczb zapisanych dwójkowo — zamień je na dziesiętne schematem Hornera.',
    concepts: [['szybkie potęgowanie', 'a^b: jeśli b parzyste → (a^(b/2))², inaczej a·a^(b−1); O(log b) mnożeń'], ['modulo', 'licz resztę po każdym mnożeniu, żeby liczby nie rosły'], ['Horner', 'w = 0; dla każdego współczynnika: w = w·x + a — dla liczby dwójkowej x = 2']],
    files() { const r = rng(111); return { 'binarne.txt': Array.from({ length: 100 }, () => '1' + Array.from({ length: ri(r, 4, 29) }, () => r() < .5 ? '0' : '1').join('')).join('\n') + '\n' }; },
    starter: 'def potega_mod(a, b, m):\n    # szybkie potęgowanie — bez operatora ** i bez pow()\n    return 1\n\n\ndef horner(wsp, x):\n    # wsp — współczynniki od najwyższej potęgi\n    return 0\n',
    q: [
      { q: '3^1000 mod 1 000 000 007', ref: () => { let r = 1n, a = 3n, b = 1000n; const m = 1000000007n; while (b > 0n) { if (b & 1n) r = r * a % m; a = a * a % m; b >>= 1n; } return String(r); } },
      { q: 'Wartość wielomianu W(x) = 2x⁴ − 3x³ + x − 7 dla x = 5', ref: () => String([2, -3, 0, 1, -7].reduce((w, a) => w * 5 + a, 0)) },
      { q: 'Suma wartości dziesiętnych wszystkich liczb z pliku binarne.txt', ref: f => String(L(f['binarne.txt']).reduce((s, b) => s + parseInt(b, 2), 0)) },
      { q: 'Ile mnożeń wykona schemat Hornera dla wielomianu stopnia 4?', ref: () => '4' }
    ],
    hints: ['Iteracyjnie: wynik = 1; while b > 0: if b % 2 == 1: wynik = wynik * a % m; a = a * a % m; b //= 2.', 'Pamiętaj o współczynniku 0 przy x²: [2, -3, 0, 1, -7].', 'Liczba dwójkowa „1011” to wielomian o współczynnikach [1, 0, 1, 1] w punkcie x = 2.'],
    solution: 'def potega_mod(a, b, m):\n    wynik = 1\n    a %= m\n    while b > 0:\n        if b % 2 == 1:\n            wynik = wynik * a % m\n        a = a * a % m\n        b //= 2\n    return wynik\n\n\ndef horner(wsp, x):\n    w = 0\n    for a in wsp:\n        w = w * x + a\n    return w\n\n\nprint(potega_mod(3, 1000, 1_000_000_007))\nprint(horner([2, -3, 0, 1, -7], 5))\n\nsuma = 0\nwith open("binarne.txt") as p:\n    for w in p:\n        suma += horner([int(c) for c in w.strip()], 2)\nprint(suma)\nprint(4)\n'
  });

  T.push({
    id: 'u2', cat: 'zr', title: 'Kod U2, bity i ułamki', kind: 'quiz', src: AI,
    topics: 'U2 · XOR · przesunięcia · ułamki dwójkowe',
    goal: 'Reprezentacja liczb w komputerze. Licz na kartce, a wynik wpisz bez spacji.',
    concepts: [['U2', 'najstarszy bit ma wagę ujemną: −128 dla 8 bitów'], ['−x w U2', 'zaneguj bity x i dodaj 1'], ['x << k', 'przesunięcie w lewo = mnożenie przez 2^k'], ['ułamek → 2', 'mnóż część ułamkową przez 2 i zapisuj części całkowite']],
    q: [
      { t: 'text', q: 'Zapisz −5 w 8-bitowym kodzie U2.', a: '11111011' },
      { t: 'text', q: 'Jaką liczbę dziesiętną oznacza 10010110 w 8-bitowym U2?', a: '-106' },
      { t: 'choice', q: 'Zakres liczb w 8-bitowym U2 to', o: ['0 … 255', '−127 … 127', '−128 … 127', '−256 … 255'], a: 2 },
      { t: 'text', q: 'Oblicz 1010₂ XOR 0110₂ (4 bity).', a: '1100' },
      { t: 'text', q: 'Ile wynosi 13 << 2 (dziesiętnie)?', a: '52' },
      { t: 'text', q: 'Zapisz 0,625₁₀ jako ułamek dwójkowy (np. 0.11).', a: ['0.101', '0,101'] },
      { t: 'choice', q: 'Liczba 0,1₁₀ w systemie dwójkowym ma rozwinięcie', o: ['skończone: 0.1', 'skończone: 0.0001', 'nieskończone okresowe', 'nie da się jej zapisać'], a: 2 }
    ]
  });

  const NOM = [500, 200, 100, 50, 20, 10, 5, 2, 1];
  const coins = (k) => { let c = 0; for (const n of NOM) { c += Math.floor(k / n); k %= n; } return c; };
  T.push({
    id: 'zachlanny', cat: 'zr', title: 'Algorytm zachłanny: wydawanie reszty', kind: 'py', src: AI,
    topics: 'metoda zachłanna · kiedy zawodzi',
    goal: 'Kasa wydaje kwoty w złotych nominałami 500, 200, 100, 50, 20, 10, 5, 2, 1, zawsze biorąc <b>największy możliwy</b> nominał. Plik <code>kwoty.txt</code> zawiera 100 kwot (1–999 zł).',
    concepts: [['metoda zachłanna', 'w każdym kroku wybierz lokalnie najlepszą opcję'], ['kiedy działa', 'dla polskich nominałów daje najmniejszą liczbę monet i banknotów'], ['kiedy zawodzi', 'dla nietypowych nominałów, np. {1, 3, 4}']],
    files() { const r = rng(121); return { 'kwoty.txt': Array.from({ length: 100 }, () => ri(r, 1, 999)).join('\n') + '\n' }; },
    starter: 'NOMINALY = [500, 200, 100, 50, 20, 10, 5, 2, 1]\n\n\ndef ile_sztuk(kwota):\n    # metoda zachłanna\n    return 0\n\n\nwith open("kwoty.txt") as p:\n    kwoty = [int(w) for w in p]\n',
    q: [
      { q: 'Łączna liczba monet i banknotów wydanych dla wszystkich kwot', ref: f => String(N(f['kwoty.txt']).reduce((s, k) => s + coins(k), 0)) },
      { q: 'Kwota, która wymaga najwięcej monet i banknotów (przy remisie — pierwsza w pliku)', ref: f => { let b = -1, bv = 0; for (const k of N(f['kwoty.txt'])) { const c = coins(k); if (c > b) { b = c; bv = k; } } return String(bv); } },
      { q: 'Nominały {1, 3, 4}, kwota 6: ile monet wyda algorytm zachłanny?', ref: () => '3' },
      { q: 'Nominały {1, 3, 4}, kwota 6: jaka jest najmniejsza możliwa liczba monet?', ref: () => '2' }
    ],
    hints: ['for n in NOMINALY: ile += kwota // n; kwota %= n', 'Zachłannie: 6 = 4 + 1 + 1. A da się 3 + 3.'],
    solution: 'NOMINALY = [500, 200, 100, 50, 20, 10, 5, 2, 1]\n\n\ndef ile_sztuk(kwota):\n    ile = 0\n    for n in NOMINALY:\n        ile += kwota // n\n        kwota %= n\n    return ile\n\n\nwith open("kwoty.txt") as p:\n    kwoty = [int(w) for w in p]\n\nprint(sum(ile_sztuk(k) for k in kwoty))\nnaj = kwoty[0]\nfor k in kwoty:\n    if ile_sztuk(k) > ile_sztuk(naj):\n        naj = k\nprint(naj)\n\n\n# {1, 3, 4} i kwota 6: zachłannie kontra optymalnie (programowanie dynamiczne)\ndef zachlannie(kwota, nom):\n    ile = 0\n    for n in sorted(nom, reverse=True):\n        ile += kwota // n\n        kwota %= n\n    return ile\n\n\nnom = [1, 3, 4]\nnajmniej = [0] + [10**9] * 6\nfor k in range(1, 7):\n    for n in nom:\n        if n <= k:\n            najmniej[k] = min(najmniej[k], najmniej[k - n] + 1)\nprint(zachlannie(6, nom), najmniej[6])\n'
  });

  T.push({
    id: 'sql2', cat: 'zr', title: 'SQL: złączenia i grupowanie', kind: 'sql', src: AI,
    topics: 'JOIN · GROUP BY · HAVING · LIKE',
    goal: 'Baza zawodów pływackich kapibar ma dwie tabele: <code>zawodnicy(id, imie, osrodek)</code> i <code>starty(id, id_zawodnika, data, czas)</code>. Czas jest w sekundach, data w formacie RRRR-MM-DD. Napisz zapytania.',
    concepts: [['JOIN … ON', 'łączy wiersze dwóch tabel: starty.id_zawodnika = zawodnicy.id'], ['GROUP BY', 'grupuje wiersze; funkcje COUNT, MIN, AVG liczą wynik dla grupy'], ['HAVING', 'warunek na grupach (po GROUP BY)'], ['LIKE \'2026-03%\'', 'tekst zaczynający się od 2026-03']],
    setup() {
      const r = rng(131), O = ['Bagienko', 'Rzeczka', 'Stawik', 'Oczko'];
      let s = 'CREATE TABLE zawodnicy(id INTEGER PRIMARY KEY, imie TEXT, osrodek TEXT);\nCREATE TABLE starty(id INTEGER PRIMARY KEY, id_zawodnika INTEGER, data TEXT, czas REAL);\n';
      const sk = {}; CAPS.slice(0, 18).forEach((n, i) => { const o = O[i % 4]; sk[i + 1] = { 'Bagienko': 50, 'Rzeczka': 57, 'Stawik': 61, 'Oczko': 66 }[o] + i * 0.37; s += 'INSERT INTO zawodnicy VALUES(' + (i + 1) + ',' + sqlEsc(n) + ',' + sqlEsc(o) + ');\n'; });
      const cnt = { 1: 3, 2: 9, 3: 6, 4: 4 }; let id = 1;
      for (let z = 1; z <= 18; z++) { const k = 2 + ((z * 7) % 5) + (z % 4 === 2 ? 2 : 0); for (let j = 0; j < k; j++) { const d = dayStr(ri(r, 0, 120), 2026, 1, 10); s += 'INSERT INTO starty VALUES(' + (id++) + ',' + z + ',' + sqlEsc(d) + ',' + (Math.round((sk[z] + ri(r, -40, 40) / 10) * 100) / 100) + ');\n'; } }
      return s;
    },
    q: [
      { q: 'Dla każdego ośrodka: nazwa i liczba startów jego zawodników, od największej liczby startów', sql: 'SELECT z.osrodek, COUNT(*) AS ile FROM starty s JOIN zawodnicy z ON s.id_zawodnika = z.id GROUP BY z.osrodek ORDER BY ile DESC;', ordered: true },
      { q: 'Imię każdego zawodnika i jego najlepszy (najmniejszy) czas, od najlepszego wyniku', sql: 'SELECT z.imie, MIN(s.czas) AS najlepszy FROM starty s JOIN zawodnicy z ON s.id_zawodnika = z.id GROUP BY z.id ORDER BY najlepszy;', ordered: true },
      { q: 'Ośrodki, których średni czas startu jest mniejszy niż 60 s (sama nazwa ośrodka)', sql: 'SELECT z.osrodek FROM starty s JOIN zawodnicy z ON s.id_zawodnika = z.id GROUP BY z.osrodek HAVING AVG(s.czas) < 60;' },
      { q: 'Ile startów odbyło się w marcu 2026?', sql: "SELECT COUNT(*) FROM starty WHERE data LIKE '2026-03%';" }
    ],
    hints: ['Zacznij od: SELECT * FROM starty s JOIN zawodnicy z ON s.id_zawodnika = z.id LIMIT 10;', 'Warunek na wynik funkcji agregującej (AVG) piszemy w HAVING, nie w WHERE.'],
    starterSql: 'SELECT * FROM zawodnicy;'
  });

  const tank = (t) => { let s = 500, dow = 0, over = 0, first = 0; t.slice(1).forEach(row => { s += row[2] * 12; if (s > 1000) { s = 1000; over++; if (!first) first = row[0]; } s -= 70; if (s < 150) { s += 250; dow++; } }); return { s, dow, first }; };
  T.push({
    id: 'arkusz2', cat: 'zr', title: 'Arkusz: symulacja zbiornika', kind: 'ark', src: AI,
    topics: 'symulacja dzień po dniu · JEŻELI · MIN',
    goal: 'Ogród zbiera deszczówkę do zbiornika o pojemności <b>1000 l</b>. Rano 1. dnia jest w nim <b>500 l</b>. Każdego dnia kolejno: <br>1) dopływa <b>12 l na każdy mm opadu</b>; nadmiar ponad 1000 l się przelewa (stan = 1000); <br>2) ogród zużywa <b>70 l</b>; <br>3) jeśli po podlaniu zostało mniej niż <b>150 l</b>, wieczorem dowozi się <b>250 l</b>. <br>W arkuszu są dni i opady. Zasymuluj 60 dni.',
    concepts: [['stan wczorajszy', 'w wierszu 3 odwołujesz się do wyniku z wiersza 2 — tak buduje się symulację'], ['=MIN(1000;E2+C3*12)', 'przycięcie do pojemności'], ['=JEŻELI(G3<150;250;0)', 'dowóz tylko, gdy trzeba']],
    table() { const r = rng(141), rows = [['Dzień', 'Data', 'Opad_mm']]; for (let i = 0; i < 60; i++) rows.push([i + 1, dayStr(i, 2026, 6, 1), r() < .62 ? 0 : ri(r, 1, r() < .2 ? 60 : 14)]); return rows; },
    q: [
      { q: 'Stan zbiornika na koniec 60. dnia (l)', ref: (f, t) => String(tank(t).s) },
      { q: 'Ile razy dowożono wodę?', ref: (f, t) => String(tank(t).dow) },
      { q: 'Numer pierwszego dnia, w którym woda się przelała (0, jeśli nigdy)', ref: (f, t) => String(tank(t).first) }
    ],
    hints: ['Proponowane kolumny: D — stan po opadzie, E — po zużyciu, F — dowóz, G — stan na koniec dnia.', 'D2: =MIN(1000;500+C2*12), a od D3: =MIN(1000;G2+C3*12).', 'E2: =D2-70; F2: =JEŻELI(E2<150;250;0); G2: =E2+F2. Przelanie: =JEŻELI(G1+C2*12>1000;1;0) — albo porównaj w osobnej kolumnie.'],
    solution: 'D1: Po opadzie   D2: =MIN(1000;500+C2*12)   D3: =MIN(1000;G2+C3*12) → Wypełnij w dół\nE1: Po podlaniu  E2: =D2-70 → w dół\nF1: Dowóz        F2: =JEŻELI(E2<150;250;0) → w dół\nG1: Koniec dnia  G2: =E2+F2 → w dół\nH1: Przelanie    H2: =JEŻELI(500+C2*12>1000;1;0)   H3: =JEŻELI(G2+C3*12>1000;1;0) → w dół\nOdpowiedzi: G61, =LICZ.JEŻELI(F2:F61;250), pierwszy wiersz z 1 w kolumnie H'
  });

  T.push({
    id: 'zlozonosc', cat: 'zr', title: 'Złożoność obliczeniowa', kind: 'quiz', src: AI,
    topics: 'O(log n) · O(n log n) · O(n²) · zliczanie operacji',
    goal: 'Dopasuj złożoność do algorytmu i policz liczbę wykonań instrukcji w pętlach.',
    pre: 'licznik ← 0\ndla i = 1, 2, …, n wykonuj\n    dla j = i, i+1, …, n wykonuj\n        licznik ← licznik + 1',
    q: [
      { t: 'choice', q: 'Wyszukiwanie binarne w posortowanej tablicy n elementów', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], a: 1 },
      { t: 'choice', q: 'Sortowanie bąbelkowe w przypadku pesymistycznym', o: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'], a: 2 },
      { t: 'choice', q: 'Sortowanie przez scalanie', o: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], a: 1 },
      { t: 'choice', q: 'Test pierwszości przez sprawdzanie dzielników do √n', o: ['O(log n)', 'O(√n)', 'O(n)', 'O(n²)'], a: 1 },
      { t: 'choice', q: 'Liczba mnożeń w szybkim potęgowaniu aᵇ', o: ['O(b)', 'O(log b)', 'O(b²)', 'O(1)'], a: 1 },
      { t: 'text', q: 'Pseudokod powyżej: ile wynosi licznik dla n = 10?', a: '55' },
      { t: 'text', q: 'Pseudokod powyżej: ile wynosi licznik dla n = 100?', a: '5050' }
    ]
  });

  /* =====================================================================
     ARKUSZE CKE — treść streszczona, dane przykładowe wygenerowane
     ===================================================================== */
  const binCmp = (a, b) => a.length !== b.length ? a.length - b.length : a < b ? -1 : a > b ? 1 : 0;
  T.push({
    id: 'cke2015', cat: 'cke', title: 'Maj 2015: liczby binarne', kind: 'py',
    src: cke(2015, 4, 'Por. omówienie: <a href="https://rcre.opolskie.pl/wp-content/uploads/sites/3/2020/05/Przygotowanie-uczniów-do-matury-z-informatyki-poprzez-opracowanie-algorytmów-zadania-4.1-na-maturze-z-2015-r.pdf" target="_blank" rel="noopener">RCRE Opole</a>.'),
    topics: 'napisy z zer i jedynek · podzielność · porównywanie długich liczb',
    goal: 'W pliku <code>liczby.txt</code> jest 1000 liczb naturalnych zapisanych <b>dwójkowo</b>, każda w osobnym wierszu, bez zer wiodących. W oryginale liczby mają do 250 cyfr — są za duże dla zwykłego typu całkowitego w C++, więc porównuj je jako napisy.',
    concepts: [['podzielność przez 2', 'ostatnia cyfra to 0'], ['podzielność przez 8', 'trzy ostatnie cyfry to 000'], ['porównanie bez zer wiodących', 'dłuższy napis = większa liczba; przy równej długości porównaj napisy']],
    files() { const r = rng(2015), o = []; for (let i = 0; i < 1000; i++) { const n = ri(r, 1, 40); o.push('1' + Array.from({ length: n - 1 }, () => r() < .5 ? '0' : '1').join('')); } o[ri(r, 0, 999)] = '1' + '0'.repeat(49); o[ri(r, 0, 999)] = '1'; return { 'liczby.txt': o.join('\n') + '\n' }; },
    starter: 'with open("liczby.txt") as p:\n    liczby = [w.strip() for w in p]\n\n',
    q: [
      { q: 'Ile liczb ma w zapisie więcej zer niż jedynek?', ref: f => String(L(f['liczby.txt']).filter(s => s.split('0').length - 1 > s.split('1').length - 1).length) },
      { q: 'Ile liczb jest podzielnych przez 2?', ref: f => String(L(f['liczby.txt']).filter(s => s.endsWith('0')).length) },
      { q: 'Ile liczb jest podzielnych przez 8?', ref: f => String(L(f['liczby.txt']).filter(s => s.length >= 4 && s.endsWith('000')).length) },
      { q: 'Numer wiersza z najmniejszą liczbą (przy remisie — pierwszy)', ref: f => { const a = L(f['liczby.txt']); let b = 0; a.forEach((s, i) => { if (binCmp(s, a[b]) < 0) b = i; }); return String(b + 1); } },
      { q: 'Numer wiersza z największą liczbą (przy remisie — pierwszy)', ref: f => { const a = L(f['liczby.txt']); let b = 0; a.forEach((s, i) => { if (binCmp(s, a[b]) > 0) b = i; }); return String(b + 1); } }
    ],
    hints: ['s.count("0") > s.count("1").', 'Liczba 0 nie występuje (liczby są naturalne bez zer wiodących), więc „000” na końcu oznacza podzielność przez 8, jeśli liczba ma co najmniej 4 cyfry.', 'Klucz porównania: (len(s), s).'],
    solution: 'with open("liczby.txt") as p:\n    liczby = [w.strip() for w in p]\n\nprint(sum(1 for s in liczby if s.count("0") > s.count("1")))\nprint(sum(1 for s in liczby if s.endswith("0")))\nprint(sum(1 for s in liczby if len(s) >= 4 and s.endswith("000")))\n\nklucz = lambda i: (len(liczby[i]), liczby[i])\nnajm = min(range(len(liczby)), key=klucz)\nnajw = max(range(len(liczby)), key=klucz)\nprint(najm + 1)\nprint(najw + 1)\n'
  });

  T.push({
    id: 'cke2016', cat: 'cke', title: 'Maj 2016: szyfr Cezara', kind: 'py', src: cke(2016, 6),
    topics: 'szyfrowanie · deszyfrowanie · wykrywanie błędów',
    goal: 'Trzy pliki ze słowami z wielkich liter A–Z:<br><code>dane_6_1.txt</code> — 100 słów do zaszyfrowania kluczem <b>107</b>;<br><code>dane_6_2.txt</code> — w każdym wierszu słowo zaszyfrowane i klucz, którym je zaszyfrowano;<br><code>dane_6_3.txt</code> — w każdym wierszu słowo jawne i jego szyfrogram. Niektóre szyfrogramy nie powstały z jednego klucza Cezara — znajdź je.',
    concepts: [['klucz k', 'działa jak k mod 26'], ['sprawdzenie pary', 'przesunięcie (szyfr[i] − jawne[i]) mod 26 musi być takie samo dla każdej litery']],
    files() {
      const r = rng(2016), W = () => Array.from({ length: ri(r, 3, 12) }, () => String.fromCharCode(65 + ri(r, 0, 25))).join('');
      const a = Array.from({ length: 100 }, W);
      const b = Array.from({ length: 100 }, () => { const w = W(), k = ri(r, 1, 300); return caesar(w, k) + ' ' + k; });
      const c = Array.from({ length: 100 }, () => { const w = W(); let s = caesar(w, ri(r, 1, 25)); if (r() < .12) { const i = ri(r, 0, s.length - 1); s = s.slice(0, i) + String.fromCharCode(65 + (s.charCodeAt(i) - 65 + ri(r, 1, 25)) % 26) + s.slice(i + 1); } return w + ' ' + s; });
      return { 'dane_6_1.txt': a.join('\n') + '\n', 'dane_6_2.txt': b.join('\n') + '\n', 'dane_6_3.txt': c.join('\n') + '\n' };
    },
    starter: 'def szyfruj(s, k):\n    return "".join(chr((ord(z) - 65 + k) % 26 + 65) for z in s)\n\n',
    q: [
      { q: 'Szyfrogram pierwszego słowa z dane_6_1.txt (klucz 107)', ref: f => caesar(L(f['dane_6_1.txt'])[0] || '', 107) },
      { q: 'Szyfrogram ostatniego słowa z dane_6_1.txt', ref: f => { const a = L(f['dane_6_1.txt']); return caesar(a[a.length - 1] || '', 107); } },
      { q: 'Odszyfrowane pierwsze słowo z dane_6_2.txt', ref: f => { const [s, k] = (L(f['dane_6_2.txt'])[0] || '').split(/\s+/); return caesar(s || '', -(+k || 0)); } },
      { q: 'Ile par w dane_6_3.txt NIE jest poprawnie zaszyfrowanych jednym kluczem?', ref: f => String(bad3(f).length) },
      { q: 'Pierwsze słowo jawne z takiej błędnej pary', ref: f => bad3(f)[0] || '' }
    ],
    hints: ['Odszyfrowanie kluczem k to szyfrowanie kluczem −k.', 'Dla pary (j, s): różnice (ord(s[i]) − ord(j[i])) % 26 muszą być równe dla wszystkich i (i długości słów też).'],
    solution: 'def szyfruj(s, k):\n    return "".join(chr((ord(z) - 65 + k) % 26 + 65) for z in s)\n\n\nwith open("dane_6_1.txt") as p:\n    a = [w.strip() for w in p if w.strip()]\nprint(szyfruj(a[0], 107))\nprint(szyfruj(a[-1], 107))\n\nwith open("dane_6_2.txt") as p:\n    s, k = p.readline().split()\nprint(szyfruj(s, -int(k)))\n\nzle = []\nwith open("dane_6_3.txt") as p:\n    for w in p:\n        j, s = w.split()\n        roznice = {(ord(y) - ord(x)) % 26 for x, y in zip(j, s)}\n        if len(j) != len(s) or len(roznice) != 1:\n            zle.append(j)\nprint(len(zle))\nprint(zle[0])\n'
  });
  function bad3(f) { const o = []; for (const l of L(f['dane_6_3.txt'])) { const [j, s] = l.split(/\s+/); if (!j || !s) continue; const d = new Set(); for (let i = 0; i < Math.min(j.length, s.length); i++) d.add(((s.charCodeAt(i) - j.charCodeAt(i)) % 26 + 26) % 26); if (j.length !== s.length || d.size !== 1) o.push(j); } return o; }

  const img = (f) => L(f['dane.txt']).map(N);
  T.push({
    id: 'cke2017', cat: 'cke', title: 'Maj 2017: obraz z pikseli', kind: 'py', src: cke(2017, 6),
    topics: 'tablica dwuwymiarowa · symetria · sąsiedzi',
    goal: 'Plik <code>dane.txt</code> opisuje czarno-biały obraz: każdy wiersz to wiersz pikseli, liczby 0–255 (jasność) oddzielone spacjami. W oryginale obraz ma 200 × 320 pikseli; dane przykładowe są mniejsze — Twój program ma działać dla dowolnego rozmiaru.',
    concepts: [['symetria w pionie', 'wiersz jest symetryczny, gdy czytany od końca jest taki sam'], ['piksele sąsiednie', 'stykają się bokiem: góra, dół, lewo, prawo'], ['kontrastujące', 'różnica jasności z którymś sąsiadem większa niż 128'], ['linia pionowa', 'kolejne piksele w kolumnie o tej samej jasności']],
    files() {
      const r = rng(2017), H = 40, W = 60, o = [];
      for (let y = 0; y < H; y++) { let row = []; for (let x = 0; x < W; x++) row.push(Math.max(0, Math.min(255, Math.round(120 + 90 * Math.sin(x / 7 + y / 11) + ri(r, -15, 15))))); if (r() < .4) { for (let x = 0; x < W / 2; x++) row[W - 1 - x] = row[x]; } o.push(row); }
      const cx = ri(r, 5, W - 5), y0 = ri(r, 2, 10), v = ri(r, 0, 255); for (let y = y0; y < y0 + 23; y++) o[y][cx] = v;
      o[ri(r, 0, H - 1)][ri(r, 0, W - 1)] = 255; o[ri(r, 0, H - 1)][ri(r, 0, W - 1)] = 3; o[ri(r, 0, H - 1)][ri(r, 0, W - 1)] = 250;
      return { 'dane.txt': o.map(r => r.join(' ')).join('\n') + '\n' };
    },
    starter: 'with open("dane.txt") as p:\n    obraz = [list(map(int, w.split())) for w in p if w.strip()]\n\nH, W = len(obraz), len(obraz[0])\nprint("Rozmiar:", H, "x", W)\n',
    q: [
      { q: 'Jasność najjaśniejszego piksela', ref: f => String(Math.max(...img(f).flat())) },
      { q: 'Jasność najciemniejszego piksela', ref: f => String(Math.min(...img(f).flat())) },
      { q: 'Najmniejsza liczba wierszy, które trzeba usunąć, żeby obraz był symetryczny w pionie', ref: f => String(img(f).filter(r => r.join() !== r.slice().reverse().join()).length) },
      { q: 'Liczba pikseli kontrastujących z co najmniej jednym sąsiadem', ref: f => { const o = img(f); let c = 0; for (let y = 0; y < o.length; y++) for (let x = 0; x < o[y].length; x++) { const v = o[y][x]; if ([[y - 1, x], [y + 1, x], [y, x - 1], [y, x + 1]].some(([a, b]) => o[a] && o[a][b] !== undefined && Math.abs(o[a][b] - v) > 128)) c++; } return String(c); } },
      { q: 'Długość najdłuższej linii pionowej (kolejne piksele w kolumnie o tej samej jasności)', ref: f => { const o = img(f); let best = 0; for (let x = 0; x < o[0].length; x++) { let k = 0; for (let y = 0; y < o.length; y++) { k = y && o[y][x] === o[y - 1][x] ? k + 1 : 1; best = Math.max(best, k); } } return String(best); } }
    ],
    hints: ['Wiersz symetryczny: w == w[::-1]. Wystarczy usunąć wszystkie niesymetryczne wiersze.', 'Sprawdzając sąsiadów, pilnuj brzegów obrazu: 0 <= y < H i 0 <= x < W.', 'Linię pionową licz w każdej kolumnie osobno: licznik rośnie, gdy piksel jest równy poprzedniemu, inaczej wraca do 1.'],
    solution: 'with open("dane.txt") as p:\n    obraz = [list(map(int, w.split())) for w in p if w.strip()]\nH, W = len(obraz), len(obraz[0])\n\nprint(max(max(w) for w in obraz))\nprint(min(min(w) for w in obraz))\nprint(sum(1 for w in obraz if w != w[::-1]))\n\nkontr = 0\nfor y in range(H):\n    for x in range(W):\n        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):\n            a, b = y + dy, x + dx\n            if 0 <= a < H and 0 <= b < W and abs(obraz[a][b] - obraz[y][x]) > 128:\n                kontr += 1\n                break\nprint(kontr)\n\nnaj = 0\nfor x in range(W):\n    k = 0\n    for y in range(H):\n        k = k + 1 if y > 0 and obraz[y][x] == obraz[y - 1][x] else 1\n        naj = max(naj, k)\nprint(naj)\n'
  });

  const distinct = (w) => new Set(w).size;
  const okDist = (w) => { const c = w.split('').map(x => x.charCodeAt(0)); return Math.max(...c) - Math.min(...c) <= 10; };
  T.push({
    id: 'cke2018', cat: 'cke', title: 'Maj 2018: sygnały', kind: 'py', src: cke(2018, 4),
    topics: 'indeksowanie · zbiory liter · odległość w alfabecie',
    goal: 'Plik <code>sygnaly.txt</code> zawiera 1000 słów z wielkich liter A–Z, każde w osobnym wierszu. Co 40. słowo (40., 80., …) ma co najmniej 10 liter.',
    concepts: [['co 40. słowo', 'indeksy 39, 79, … w liście numerowanej od 0'], ['10. litera', 'słowo[9]'], ['różne litery', 'len(set(słowo))'], ['odległość liter', 'różnica kodów ord(); warunek: max − min ≤ 10']],
    files() {
      const r = rng(2018), msg = 'KAPIBARYZDAJAMATURENAPIEC', o = [];
      for (let i = 1; i <= 1000; i++) {
        let w;
        if (i % 40 === 0) { w = Array.from({ length: ri(r, 10, 16) }, () => String.fromCharCode(65 + ri(r, 0, 25))); w[9] = msg[i / 40 - 1]; w = w.join(''); }
        else if (r() < .08) { const b = ri(r, 0, 15); w = Array.from({ length: ri(r, 2, 8) }, () => String.fromCharCode(65 + b + ri(r, 0, 10))).join(''); }
        else w = Array.from({ length: ri(r, 1, 18) }, () => String.fromCharCode(65 + ri(r, 0, 25))).join('');
        o.push(w);
      }
      return { 'sygnaly.txt': o.join('\n') + '\n' };
    },
    starter: 'with open("sygnaly.txt") as p:\n    slowa = [w.strip() for w in p]\n\n',
    q: [
      { q: 'Przesłanie z 10. liter co 40. słowa', ref: f => { const a = L(f['sygnaly.txt']); let s = ''; for (let i = 39; i < a.length; i += 40) s += a[i][9] || ''; return s; } },
      { q: 'Słowo o największej liczbie różnych liter (przy remisie — pierwsze)', ref: f => { let b = ''; for (const w of L(f['sygnaly.txt'])) if (distinct(w) > distinct(b)) b = w; return b; } },
      { q: 'Liczba różnych liter w tym słowie', ref: f => String(Math.max(...L(f['sygnaly.txt']).map(distinct))) },
      { q: 'Ile słów ma litery odległe od siebie w alfabecie o co najwyżej 10?', ref: f => String(L(f['sygnaly.txt']).filter(okDist).length) },
      { q: 'Pierwsze takie słowo w pliku', ref: f => L(f['sygnaly.txt']).find(okDist) || '' }
    ],
    hints: ['slowa[39::40] daje co 40. słowo.', 'Dla warunku z odległością wystarczy porównać najmniejszą i największą literę słowa: ord(max(w)) − ord(min(w)) <= 10.'],
    solution: 'with open("sygnaly.txt") as p:\n    slowa = [w.strip() for w in p]\n\nprint("".join(w[9] for w in slowa[39::40]))\n\nnaj = ""\nfor w in slowa:\n    if len(set(w)) > len(set(naj)):\n        naj = w\nprint(naj, len(set(naj)))\n\ndobre = [w for w in slowa if ord(max(w)) - ord(min(w)) <= 10]\nprint(len(dobre))\nprint(dobre[0])\n'
  });

  const pow3 = (n) => { if (n < 1) return false; while (n % 3 === 0) n /= 3; return n === 1; };
  const factSum = (n) => String(n).split('').reduce((s, d) => s + fact[+d], 0) === n;
  const gcdRun = (a) => { let best = { len: 0, first: 0, g: 0 }; for (let i = 0; i < a.length; i++) { let g = a[i], j = i; while (j + 1 < a.length && gcd(g, a[j + 1]) > 1) { g = gcd(g, a[j + 1]); j++; } if (j - i + 1 > best.len) best = { len: j - i + 1, first: a[i], g }; } return best; };
  T.push({
    id: 'cke2019', cat: 'cke', title: 'Maj 2019: potęgi, silnie i NWD', kind: 'py', src: cke(2019, 4),
    topics: 'potęgi trójki · silnia cyfr · najdłuższy ciąg z NWD > 1',
    goal: 'Plik <code>liczby.txt</code> zawiera 500 liczb naturalnych (nie większych niż 100 000), każda w osobnym wierszu.',
    concepts: [['potęga trójki', '1, 3, 9, 27… — dziel przez 3, dopóki się da; na końcu ma zostać 1'], ['suma silni cyfr', '145 = 1! + 4! + 5!'], ['ciąg z NWD > 1', 'kolejne liczby z pliku, których wspólny NWD jest większy niż 1']],
    files() {
      const r = rng(2019), a = Array.from({ length: 500 }, () => ri(r, 2, 100000));
      [1, 3, 81, 6561, 59049, 145, 40585, 2, 729].forEach(v => a[ri(r, 0, 499)] = v);
      const s = ri(r, 100, 400); for (let i = 0; i < 9; i++) a[s + i] = 7 * ri(r, 2, 14000) * (i % 2 ? 1 : 1);
      return { 'liczby.txt': a.join('\n') + '\n' };
    },
    starter: 'from math import gcd\n\nwith open("liczby.txt") as p:\n    liczby = [int(w) for w in p]\n\n',
    q: [
      { q: 'Ile liczb jest potęgami liczby 3?', ref: f => String(N(f['liczby.txt']).filter(pow3).length) },
      { q: 'Liczby równe sumie silni swoich cyfr — w kolejności z pliku, oddzielone spacją', ref: f => N(f['liczby.txt']).filter(factSum).join(' ') },
      { q: 'Najdłuższy ciąg kolejnych liczb o NWD > 1: pierwsza liczba ciągu', ref: f => String(gcdRun(N(f['liczby.txt'])).first) },
      { q: 'Długość tego ciągu', ref: f => String(gcdRun(N(f['liczby.txt'])).len) },
      { q: 'NWD wszystkich liczb tego ciągu', ref: f => String(gcdRun(N(f['liczby.txt'])).g) }
    ],
    hints: ['Silnie cyfr 0–9 policz raz i trzymaj w liście.', 'Dla każdego początku i rozszerzaj ciąg, dopóki gcd(g, liczby[j]) > 1, aktualizując g.'],
    solution: 'from math import gcd\n\nwith open("liczby.txt") as p:\n    liczby = [int(w) for w in p]\n\n\ndef potega3(n):\n    while n % 3 == 0:\n        n //= 3\n    return n == 1\n\n\nprint(sum(1 for x in liczby if potega3(x)))\n\nsil = [1]\nfor i in range(1, 10):\n    sil.append(sil[-1] * i)\nprint(*[x for x in liczby if sum(sil[int(c)] for c in str(x)) == x])\n\nnaj = (0, 0, 0)  # długość, pierwsza, NWD\nfor i in range(len(liczby)):\n    g, j = liczby[i], i\n    while j + 1 < len(liczby) and gcd(g, liczby[j + 1]) > 1:\n        g = gcd(g, liczby[j + 1])\n        j += 1\n    if j - i + 1 > naj[0]:\n        naj = (j - i + 1, liczby[i], g)\nprint(naj[1], naj[0], naj[2])\n'
  });

  const gold = (n) => { for (let p = 2; p <= n / 2; p++) if (isPrime(p) && isPrime(n - p)) return [p, n - p]; return null; };
  const run = (w) => { let b = w[0] || '', k = 1, c = 1; for (let i = 1; i < w.length; i++) { c = w[i] === w[i - 1] ? c + 1 : 1; if (c > k) { k = c; b = w[i]; } } return [b.repeat(k), k]; };
  T.push({
    id: 'cke2020', cat: 'cke', title: 'Maj 2020: pary liczb i słów', kind: 'py', src: cke(2020, 4),
    topics: 'hipoteza Goldbacha · najdłuższy fragment · porządek par',
    goal: 'Plik <code>pary.txt</code> ma 100 wierszy. W każdym jest liczba naturalna i słowo z małych liter, oddzielone spacją.',
    concepts: [['Goldbach', 'liczba parzysta > 4 jest sumą dwóch liczb pierwszych; największa różnica — najmniejsza możliwa pierwsza p'], ['fragment jednakowych liter', 'np. w „abbbc” najdłuższy to „bbb”'], ['porządek par', 'najpierw mniejsza liczba, przy równych — słowo wcześniejsze alfabetycznie']],
    files() {
      const r = rng(2020), o = [];
      for (let i = 0; i < 100; i++) {
        let w = ''; const n = ri(r, 1, 20); while (w.length < n) w += pickr(r, 'abcde').repeat(r() < .2 ? ri(r, 2, 5) : 1); w = w.slice(0, n);
        const k = r() < .25 ? w.length : (r() < .5 ? 2 * ri(r, 3, 50) : ri(r, 1, 100));
        o.push(k + ' ' + w);
      }
      return { 'pary.txt': o.join('\n') + '\n' };
    },
    starter: 'with open("pary.txt") as p:\n    pary = [(int(a), b) for a, b in (w.split() for w in p if w.strip())]\n\n',
    q: [
      { q: 'Największa liczba parzysta > 4 z pliku i jej rozkład o największej różnicy — „liczba p q” (p ≤ q)', ref: f => { const ev = L(f['pary.txt']).map(l => +l.split(/\s+/)[0]).filter(x => x > 4 && x % 2 === 0); if (!ev.length) return ''; const m = Math.max(...ev), g = gold(m); return m + ' ' + g[0] + ' ' + g[1]; } },
      { q: 'Słowo z najdłuższym fragmentem jednakowych liter (pierwsze w pliku) — podaj „fragment długość”', ref: f => { let b = ['', 0]; for (const l of L(f['pary.txt'])) { const x = run(l.split(/\s+/)[1] || ''); if (x[1] > b[1]) b = x; } return b[0] + ' ' + b[1]; } },
      { q: 'Najmniejsza para, w której liczba równa się długości słowa — „liczba słowo”', ref: f => { const c = L(f['pary.txt']).map(l => l.split(/\s+/)).filter(([a, b]) => +a === (b || '').length).sort((x, y) => (+x[0] - +y[0]) || (x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0)); return c.length ? c[0][0] + ' ' + c[0][1] : ''; } }
    ],
    hints: ['Rozkład o największej różnicy: szukaj od najmniejszego p = 2, 3, 5… — pierwsze p, dla którego n − p też jest pierwsze.', 'W Pythonie krotki porównują się po kolei: min(lista_par) daje od razu najmniejszą parę.'],
    solution: 'def pierwsza(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\n\nwith open("pary.txt") as p:\n    pary = [(int(a), b) for a, b in (w.split() for w in p if w.strip())]\n\nm = max(n for n, s in pary if n > 4 and n % 2 == 0)\nfor q in range(2, m):\n    if pierwsza(q) and pierwsza(m - q):\n        print(m, q, m - q)\n        break\n\nnaj_frag, naj_dl = "", 0\nfor n, s in pary:\n    dl = 1\n    for i in range(1, len(s)):\n        dl = dl + 1 if s[i] == s[i - 1] else 1\n        if dl > naj_dl:\n            naj_dl, naj_frag = dl, s[i] * dl\n    if naj_dl == 0:\n        naj_dl, naj_frag = 1, s[0]\nprint(naj_frag, naj_dl)\n\nprint(*min((n, s) for n, s in pary if n == len(s)))\n'
  });

  const instr = (f) => {
    const a = L(f['instrukcje.txt']).map(l => l.split(/\s+/)); let s = [];
    let bt = '', bl = 0, ct = '', cl = 0; const cnt = {};
    for (const [op, x] of a) {
      cl = op === ct ? cl + 1 : 1; ct = op; if (cl > bl) { bl = cl; bt = op; }
      if (op === 'DOPISZ') { s.push(x); cnt[x] = (cnt[x] || 0) + 1; }
      else if (op === 'ZMIEN') { if (s.length) s[s.length - 1] = x; }
      else if (op === 'USUN') { s.splice(Math.max(0, s.length - (+x || 1))); }
      else if (op === 'PRZESUN') { const i = s.indexOf(x); if (i >= 0) s[i] = x === 'Z' ? 'A' : String.fromCharCode(x.charCodeAt(0) + 1); }
    }
    let ml = '', mc = 0; for (const [k, v] of Object.entries(cnt)) if (v > mc || (v === mc && k < ml)) { mc = v; ml = k; }
    return { len: s.length, bt, bl, ml, mc, s: s.join('') };
  };
  T.push({
    id: 'cke2021', cat: 'cke', title: 'Maj 2021: instrukcje', kind: 'py', src: cke(2021, 4),
    topics: 'symulacja · najdłuższa seria · zliczanie',
    goal: 'Plik <code>instrukcje.txt</code> zawiera 2000 instrukcji, które budują napis (na początku pusty). Każda instrukcja to polecenie i argument:<br><code>DOPISZ X</code> — dopisz literę X na końcu;<br><code>ZMIEN X</code> — zamień ostatnią literę na X;<br><code>USUN 1</code> — usuń ostatnią literę;<br><code>PRZESUN X</code> — pierwsze wystąpienie litery X zamień na następną literę alfabetu (Z → A); jeśli X nie występuje, nic się nie dzieje.',
    concepts: [['lista znaków', 'napis trzymaj jako listę — łatwo zmieniać i usuwać ostatni znak'], ['seria', 'licznik kolejnych instrukcji tego samego rodzaju; zeruj go, gdy rodzaj się zmienia'], ['słownik', 'licznik[litera] += 1']],
    files() {
      const r = rng(2021), o = []; let len = 0; let last = 'DOPISZ', streak = 0;
      for (let i = 0; i < 2000; i++) {
        let op; if (i > 1400 && i < 1407) op = 'DOPISZ'; else { const x = r(); op = x < .45 ? 'DOPISZ' : x < .65 ? 'ZMIEN' : x < .85 ? 'USUN' : 'PRZESUN'; if (r() < .35 && streak < 4) op = last; }
        if ((op === 'ZMIEN' || op === 'USUN') && len === 0) op = 'DOPISZ';
        streak = op === last ? streak + 1 : 1; last = op;
        const L2 = String.fromCharCode(65 + Math.floor(r() * r() * 26));
        if (op === 'DOPISZ') { len++; o.push('DOPISZ ' + L2); } else if (op === 'USUN') { len--; o.push('USUN 1'); } else o.push(op + ' ' + L2);
      }
      return { 'instrukcje.txt': o.join('\n') + '\n' };
    },
    starter: 'with open("instrukcje.txt") as p:\n    instrukcje = [w.split() for w in p if w.strip()]\n\nnapis = []\n',
    q: [
      { q: 'Długość napisu po wykonaniu wszystkich instrukcji', ref: f => String(instr(f).len) },
      { q: 'Rodzaj instrukcji w najdłuższej serii kolejnych instrukcji tego samego rodzaju', ref: f => instr(f).bt },
      { q: 'Długość tej serii', ref: f => String(instr(f).bl) },
      { q: 'Najczęściej dopisywana litera', ref: f => instr(f).ml },
      { q: 'Ile razy ją dopisano?', ref: f => String(instr(f).mc) },
      { q: 'Napis końcowy (skopiuj z wyjścia programu)', ref: f => instr(f).s }
    ],
    hints: ['PRZESUN: i = napis.index(x) jeśli x in napis; nowa litera: "A" if x == "Z" else chr(ord(x) + 1).', 'Serię licz w tej samej pętli, w której wykonujesz instrukcje.'],
    solution: 'with open("instrukcje.txt") as p:\n    instrukcje = [w.split() for w in p if w.strip()]\n\nnapis = []\nlicznik = {}\nseria_typ, seria = "", 0\nnaj_typ, naj = "", 0\nfor op, x in instrukcje:\n    seria = seria + 1 if op == seria_typ else 1\n    seria_typ = op\n    if seria > naj:\n        naj, naj_typ = seria, op\n    if op == "DOPISZ":\n        napis.append(x)\n        licznik[x] = licznik.get(x, 0) + 1\n    elif op == "ZMIEN":\n        napis[-1] = x\n    elif op == "USUN":\n        napis.pop()\n    elif op == "PRZESUN" and x in napis:\n        i = napis.index(x)\n        napis[i] = "A" if x == "Z" else chr(ord(x) + 1)\n\nprint(len(napis))\nprint(naj_typ, naj)\nlit = min(licznik, key=lambda k: (-licznik[k], k))\nprint(lit, licznik[lit])\nprint("".join(napis))\n'
  });

  const pf = (n) => { const o = []; for (let d = 2; d * d <= n; d++) while (n % d === 0) { o.push(d); n /= d; } if (n > 1) o.push(n); return o; };
  const chains = (a, k) => { const v = [...a].sort((x, y) => x - y); let dp = v.map(() => 1); for (let s = 2; s <= k; s++) { dp = v.map((x, i) => { let t = 0; for (let j = 0; j < i; j++) if (x % v[j] === 0) t += dp[j]; return t; }); } return dp.reduce((s, x) => s + x, 0); };
  T.push({
    id: 'cke2022', cat: 'cke', title: 'Maj 2022: cyfry, czynniki i trójki', kind: 'py', src: cke(2022, 4),
    topics: 'cyfry · rozkład na czynniki · łańcuchy podzielności',
    goal: 'Plik <code>liczby.txt</code> zawiera 200 <b>różnych</b> liczb naturalnych (nie większych niż 100 000), każda w osobnym wierszu. Trójka (x, y, z) liczb z pliku jest <b>dobra</b>, gdy y jest podzielne przez x, a z przez y. Analogicznie definiujemy dobrą piątkę.',
    concepts: [['pierwsza/ostatnia cyfra', 'str(x)[0] i str(x)[-1]'], ['czynniki pierwsze', 'dziel przez d = 2, 3, 4…, dopóki się da; liczba z powtórzeniami: 12 = 2·2·3 → 3, różnych → 2'], ['łańcuchy', 'posortuj liczby; dla każdej licz, ile łańcuchów danej długości się na niej kończy']],
    files() { const r = rng(2022), s = new Set([3, 6, 12, 24, 48, 96, 192, 384, 5, 15, 45, 135, 30030, 65536, 2, 10, 50]); while (s.size < 200) s.add(ri(r, 2, 100000)); return { 'liczby.txt': shuffle(r, [...s]).join('\n') + '\n' }; },
    starter: 'with open("liczby.txt") as p:\n    liczby = [int(w) for w in p]\n\n',
    q: [
      { q: 'Ile liczb ma pierwszą cyfrę równą ostatniej?', ref: f => String(N(f['liczby.txt']).filter(x => { const s = String(x); return s[0] === s[s.length - 1]; }).length) },
      { q: 'Pierwsza (w kolejności z pliku) taka liczba', ref: f => String(N(f['liczby.txt']).find(x => { const s = String(x); return s[0] === s[s.length - 1]; }) || '') },
      { q: 'Liczba o największej liczbie czynników pierwszych (licząc z powtórzeniami) i ta liczba czynników — „liczba ile”', ref: f => { let b = 0, bx = 0; for (const x of N(f['liczby.txt'])) { const k = pf(x).length; if (k > b) { b = k; bx = x; } } return bx + ' ' + b; } },
      { q: 'Liczba o największej liczbie różnych czynników pierwszych i ta liczba — „liczba ile”', ref: f => { let b = 0, bx = 0; for (const x of N(f['liczby.txt'])) { const k = new Set(pf(x)).size; if (k > b) { b = k; bx = x; } } return bx + ' ' + b; } },
      { q: 'Ile jest dobrych trójek?', ref: f => String(chains(N(f['liczby.txt']), 3)) },
      { q: 'Ile jest dobrych piątek?', ref: f => String(chains(N(f['liczby.txt']), 5)) }
    ],
    hints: ['Przy remisie w liczbie czynników bierz pierwszą liczbę z pliku (w oryginale wynik jest jednoznaczny).', 'Trzy zagnieżdżone pętle po 200 liczbach to 8 mln sprawdzeń — w Pythonie zadziała, ale dla piątek potrzebujesz sprytniejszej metody.', 'Posortuj liczby. dp[i] = liczba łańcuchów długości k kończących się na v[i] = suma dp_poprzednie[j] dla j < i, gdzie v[i] % v[j] == 0.'],
    solution: 'with open("liczby.txt") as p:\n    liczby = [int(w) for w in p]\n\nrowne = [x for x in liczby if str(x)[0] == str(x)[-1]]\nprint(len(rowne), rowne[0])\n\n\ndef czynniki(n):\n    wynik = []\n    d = 2\n    while d * d <= n:\n        while n % d == 0:\n            wynik.append(d)\n            n //= d\n        d += 1\n    if n > 1:\n        wynik.append(n)\n    return wynik\n\n\na = max(liczby, key=lambda x: len(czynniki(x)))\nb = max(liczby, key=lambda x: len(set(czynniki(x))))\nprint(a, len(czynniki(a)))\nprint(b, len(set(czynniki(b))))\n\n\ndef lancuchy(t, k):\n    v = sorted(t)\n    dp = [1] * len(v)\n    for _ in range(k - 1):\n        dp = [sum(dp[j] for j in range(i) if v[i] % v[j] == 0) for i in range(len(v))]\n    return sum(dp)\n\n\nprint(lancuchy(liczby, 3))\nprint(lancuchy(liczby, 5))\n'
  });

  root.KAPI = { CATS, tasks: T };
})(window);
