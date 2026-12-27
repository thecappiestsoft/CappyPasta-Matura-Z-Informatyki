/* CappyPasta - Matura z informatyki: bibliografia.
   Jedno źródło prawdy: z tych danych powstaje zakładka „Bibliografia” w aplikacji i sekcja w README.md.
   Pola wpisu: a – autor / instytucja, t – tytuł, d – opis wydania (wydawca, data, forma), url, used – id zadań, note – uwaga. */
window.KAPI_BIB = {
  updated: 'grudzień 2026',
  intro: 'Źródła, z których korzysta kurs: dokumenty Centralnej Komisji Egzaminacyjnej, arkusze egzaminacyjne z lat poprzednich, materiały dydaktyczne i oprogramowanie. Treść zadań z arkuszy CKE jest w kursie streszczona i przeredagowana; przed egzaminem zawsze sprawdź pełny tekst oryginału.',
  groups: [
    {
      name: 'Dokumenty Centralnej Komisji Egzaminacyjnej',
      items: [
        { a: 'Centralna Komisja Egzaminacyjna', t: 'Komunikat dyrektora Centralnej Komisji Egzaminacyjnej o egzaminie maturalnym z informatyki w roku szkolnym 2026/2027', d: 'Warszawa: CKE, 20 sierpnia 2026 [PDF, online]',
          url: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_EM_Komunikat_o_egzaminie_z_informatyki_2027_fin.pdf', used: ['kom2027', 'f2023'],
          note: 'Moc urzędową ma tylko pełny tekst komunikatu. W kursie streszczony na podstawie omówień (zob. maturalnie.pl).' },
        { a: 'Centralna Komisja Egzaminacyjna', t: 'Harmonogram, komunikaty i informacje', d: 'Biuletyn Informacji Publicznej CKE [online]',
          url: 'https://bip.cke.gov.pl/artykul/286/1999/harmonogram-komunikaty-i-informacje', used: ['kom2027', 'f2023', 'f2015'] },
      ],
    },
    {
      name: 'Arkusze egzaminacyjne i zasady oceniania',
      items: [
        { a: 'Centralna Komisja Egzaminacyjna', t: 'Egzamin maturalny z informatyki, poziom rozszerzony (Formuła 2015). Arkusze z maja 2015–2022', d: 'Warszawa: CKE, 2015–2022 [PDF]; zbiór arkuszy i odpowiedzi udostępniony przez otouczelnie.pl',
          url: 'https://www.otouczelnie.pl/artykul/28729/Arkusze-maturalne-informatyka-PDF-i-odpowiedzi', used: ['cke2015', 'cke2016', 'cke2017', 'cke2018', 'cke2019', 'cke2020', 'cke2021', 'cke2022', 'ark2023'],
          note: 'Wykorzystane zadania: 2015 – zad. 4, 2016 – zad. 6, 2017 – zad. 6, 2018 – zad. 4, 2019 – zad. 4, 2020 – zad. 4, 2021 – zad. 4, 2022 – zad. 4. Dane w kursie są przykładowe (wygenerowane z użyciem AI); oryginalne pliki CKE można wgrać w zakładce „Dane”.' },
        { a: 'Okręgowa Komisja Egzaminacyjna w Poznaniu', t: 'Egzamin maturalny. Informatyka. Poziom rozszerzony. Formuła 2023. Arkusz egzaminacyjny, maj 2025', d: 'Poznań: OKE [PDF, online]',
          url: 'https://www.oke.poznan.pl/files/cms/875/minp_r0_100_a_2505_arkusz.pdf', used: ['ark2023', 'f2023'] },
        { a: 'Okręgowa Komisja Egzaminacyjna w Poznaniu', t: 'Egzamin maturalny. Informatyka. Formuła 2023. Zasady oceniania rozwiązań zadań, maj 2024', d: 'Poznań: OKE [PDF, online]',
          url: 'https://www.oke.poznan.pl/files/cms/829/minp_r0_100_2405_zasady.pdf', used: ['ark2023', 'f2023'] },
        { a: 'Okręgowa Komisja Egzaminacyjna w Krakowie', t: 'Informatyka. Egzamin maturalny 2025 – sprawozdanie (typowe błędy maturzystów)', d: 'Kraków: OKE, 2025 [PDF, online]',
          url: 'https://www.oke.krakow.pl/inf/filedata/w2025/MAT/EM_informatyka_2025_LUB.pdf', used: ['ark2023'] },
      ],
    },
    {
      name: 'Podstawa programowa, materiały dydaktyczne i omówienia',
      items: [
        { a: 'Ministerstwo Edukacji', t: 'Podstawa programowa – informatyka, szkoła ponadpodstawowa; materiały „Misja matura”', d: 'Zintegrowana Platforma Edukacyjna [online]',
          url: 'https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/informatyka', used: ['ark2023', 'f2023'] },
        { a: 'Regionalne Centrum Rozwoju Edukacji w Opolu', t: 'Przygotowanie uczniów do matury z informatyki poprzez opracowanie algorytmów zadania 4.1 na maturze z 2015 r.', d: 'Opole: RCRE, 2020 [PDF, online]',
          url: 'https://rcre.opolskie.pl/wp-content/uploads/sites/3/2020/05/Przygotowanie-uczniów-do-matury-z-informatyki-poprzez-opracowanie-algorytmów-zadania-4.1-na-maturze-z-2015-r.pdf', used: ['cke2015'] },
        { a: 'maturalnie.pl', t: 'Matura 2027 z informatyki – komunikat CKE', d: 'maturalnie.pl, 2026 [online]',
          url: 'https://www.maturalnie.pl/wiadomosci/matura-2027-informatyka-komunikat-cke/', used: ['kom2027'] },
        { a: 'otouczelnie.pl', t: 'Arkusze maturalne – informatyka (PDF i odpowiedzi)', d: 'otouczelnie.pl [online]',
          url: 'https://www.otouczelnie.pl/artykul/28729/Arkusze-maturalne-informatyka-PDF-i-odpowiedzi', used: ['ark2023'] },
      ],
    },
    {
      name: 'Do dalszej lektury',
      items: [
        { a: 'informatyka.dlamaturzysty.info', t: 'Wymagania egzaminacyjne od 2023 roku', d: '[online]',
          url: 'https://informatyka.dlamaturzysty.info/s/5040/81616-wymagania-egzaminacyjne-od-2023.htm', used: [],
          note: 'Strona polecona przez autora kursu; przy opracowaniu kursu nie korzystano z jej treści.' },
        { a: 'kursmaturainformatyka.pl', t: 'Zmiany CKE – matura z informatyki 2027', d: '[online]',
          url: 'https://kursmaturainformatyka.pl/wiedza/zmiany-cke-matura-informatyka-2027', used: [],
          note: 'Strona polecona przez autora kursu; przy opracowaniu kursu nie korzystano z jej treści.' },
      ],
    },
    {
      name: 'Oprogramowanie użyte w aplikacji',
      items: [
        { a: 'Pyodide contributors', t: 'Pyodide 0.26.4 – Python (CPython) w przeglądarce', d: 'licencja MPL 2.0 [online]', url: 'https://pyodide.org', used: [] },
        { a: 'CappySoft.pl', t: 'CappySharp – interpreter C#, Javy i C++ z kursu CappyPasta - Algorytmy', d: 'licencja MIT, 2026 [online]', url: 'https://github.com/thecappiestsoft/CappyPasta-Algorytmy', used: [] },
        { a: 'sql.js contributors', t: 'sql.js 1.10.3 – SQLite w przeglądarce', d: 'licencja MIT [online]', url: 'https://sql.js.org', used: [] },
        { a: 'JetBrains; Google', t: 'Czcionki JetBrains Mono i Noto Sans', d: 'licencja SIL Open Font License, pliki w folderze fonts [online]', url: 'https://fonts.google.com', used: [] },
      ],
    },
  ],
  ai: 'Zadania z działów „Zakres podstawowy” i „Zakres rozszerzony” oraz przykładowe dane do zadań z arkuszy CKE wygenerowano z użyciem AI pod nadzorem autora (© 2026 CappySoft.pl). Każde takie zadanie ma pod treścią informację „zadanie wygenerowano z użyciem AI”.',
};
