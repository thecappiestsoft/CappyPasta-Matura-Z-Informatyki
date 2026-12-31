# CappyPasta - Matura z informatyki

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyPasta – Matura z informatyki na CappySoft.pl](https://cappysoft.pl/2026/12/22/cappypasta-matura-z-informatyki/)

Kurs w przeglądarce, który przygotowuje do matury z informatyki (Formuła 2023 i Formuła 2015, zakres podstawowy i rozszerzony).
Uczeń rozwiązuje zadania od razu na stronie: pisze program, zapytanie SQL albo formuły w arkuszu, a aplikacja sprawdza wyniki.
Bez logowania i bez serwera — postęp zapisuje się tylko w przeglądarce ucznia (localStorage).

© 2026 [CappySoft.pl](https://cappysoft.pl) · nieoficjalny kurs, nie jest materiałem CKE.

## Co jest w środku

| Dział | Zawartość |
|---|---|
| Egzamin i formuły | Formuła 2023, Formuła 2015, komunikat CKE na 2027, gdzie szukać arkuszy |
| Zakres podstawowy | systemy liczbowe, pierwszy program, liczby pierwsze, NWD, napisy, szyfr Cezara, arkusz, SQL, sieci, pseudokod |
| Zakres rozszerzony | rekurencja, wyszukiwanie binarne, połowienie, sortowanie przez scalanie, sito Eratostenesa, schemat Hornera, U2, algorytmy zachłanne, SQL z JOIN, arkusz, złożoność |
| Arkusze CKE z lat poprzednich | zadania programistyczne z matur 2015–2022 (streszczone, ze źródłem i linkiem do arkusza) |

Zadania wymyślone przez AI mają pod treścią: „© 2026 CappySoft.pl — zadanie wygenerowano z użyciem AI”.
Zadania z arkuszy CKE mają podane źródło (arkusz, rok, numer zadania) i link.

Kurs działa po polsku i po angielsku (przyciski PL i EN w górnym pasku albo adres z `?lang=en`). Angielskie treści są w `en-zadania.js`, a napisy interfejsu w `en.js`. Dane, nazwy plików i odpowiedzi są wspólne.

## Języki i narzędzia

| Narzędzie | Silnik | Uwagi |
|---|---|---|
| Python | [Pyodide 0.26.4](https://pyodide.org) (CDN jsDelivr), w Web Workerze | pierwsze uruchomienie pobiera ok. 10 MB |
| C++, Java, C# | interpreter **CappySharp** z [CappyPasta - Algorytmy](https://github.com/thecappiestsoft/CappyPasta-Algorytmy) (MIT), w Web Workerze | pliki silnika w `vendor/kapisharp/` są skopiowane bez zmian; C# nie jest dozwolony na maturze — jest tylko do ćwiczeń |
| SQL | [sql.js 1.10.3](https://sql.js.org) (SQLite, CDN jsDelivr) | |
| Arkusz kalkulacyjny | własny mini-arkusz (`arkusz.js`) z polskimi nazwami funkcji | SUMA, JEŻELI, LICZ.JEŻELI, WYSZUKAJ.PIONOWO… |

`clike.js` to cienka nakładka na CappySharp: dodaje to, czego potrzebuje matura — czytanie plików z danymi
(`ifstream`, `Scanner(new File(...))`, `BufferedReader`, `File.ReadAllLines`, `StreamReader`) i zapis plików z wynikami
(`ofstream`, `PrintWriter`, `FileWriter`, `StreamWriter`). Pliki z wynikami pokazują się pod wynikiem programu.

## Pliki

```
index.html        strona, style, układ
tasks.js          treść kursu: zadania, dane, odpowiedzi wzorcowe, źródła
bibliografia.js   bibliografia (zakładka w aplikacji i sekcja poniżej)
app.js            logika: drzewo zadań, edytor, uruchamianie, sprawdzanie
pyrun.js          Python (Pyodide w Web Workerze)
clike.js          C++ / Java / C# (CappySharp w Web Workerze + obsługa plików)
sqlrun.js         SQL (sql.js)
arkusz.js         arkusz kalkulacyjny
vendor/kapisharp  silnik CappySharp (MIT, © 2026 CappySoft.pl) — bez zmian
.nojekyll         GitHub Pages ma serwować pliki tak, jak są
```

## Publikacja na GitHub Pages

1. Utwórz repozytorium i wgraj do niego zawartość tego folderu (`index.html` musi być w katalogu głównym).
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, gałąź `main`, folder `/ (root)`.
3. Po chwili strona będzie pod adresem `https://<konto>.github.io/<repozytorium>/`.

Nie ma kroku budowania. Aplikacja potrzebuje internetu tylko do pobrania Pythona (Pyodide), SQL (sql.js) i czcionek.
Lokalnie najlepiej uruchomić ją przez serwer, np. `python3 -m http.server` w tym folderze
(otwarta jako plik `file://` też działa, ale C++/Java/C# działają wtedy bez Web Workera i dłuższy program może na chwilę zablokować kartę).

## Dane i prywatność

- Brak kont, logowania, analityki i reklam.
- Kod, odpowiedzi i postęp są tylko w `localStorage` przeglądarki (przycisk „Twoje dane” pozwala je usunąć).
- Wgrane pliki z danymi (np. oryginalne pliki CKE) są tylko w pamięci karty i nigdzie nie są wysyłane.
- Programy ucznia działają w jego przeglądarce — nie trafiają na żaden serwer.

## Bibliografia

Źródła, z których korzysta kurs: dokumenty Centralnej Komisji Egzaminacyjnej, arkusze egzaminacyjne z lat poprzednich, materiały dydaktyczne i oprogramowanie. Treść zadań z arkuszy CKE jest w kursie streszczona i przeredagowana; przed egzaminem zawsze sprawdź pełny tekst oryginału.

W aplikacji ta sama lista jest w zakładce **Bibliografia** (przycisk w górnym pasku, adres `#bibliografia`).

### Dokumenty Centralnej Komisji Egzaminacyjnej

1. Centralna Komisja Egzaminacyjna. *Komunikat dyrektora Centralnej Komisji Egzaminacyjnej o egzaminie maturalnym z informatyki w roku szkolnym 2026/2027*. Warszawa: CKE, 20 sierpnia 2026 [PDF, online]. <https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_EM_Komunikat_o_egzaminie_z_informatyki_2027_fin.pdf>
   Moc urzędową ma tylko pełny tekst komunikatu. W kursie streszczony na podstawie omówień (zob. maturalnie.pl).
   Wykorzystano w: Komunikat CKE na 2027 — co nowego, Formuła 2023 — jak wygląda matura.
2. Centralna Komisja Egzaminacyjna. *Harmonogram, komunikaty i informacje*. Biuletyn Informacji Publicznej CKE [online]. <https://bip.cke.gov.pl/artykul/286/1999/harmonogram-komunikaty-i-informacje>
   Wykorzystano w: Komunikat CKE na 2027 — co nowego, Formuła 2023 — jak wygląda matura, Formuła 2015 — kogo dotyczy.

### Arkusze egzaminacyjne i zasady oceniania

3. Centralna Komisja Egzaminacyjna. *Egzamin maturalny z informatyki, poziom rozszerzony (Formuła 2015). Arkusze z maja 2015–2022*. Warszawa: CKE, 2015–2022 [PDF]; zbiór arkuszy i odpowiedzi udostępniony przez otouczelnie.pl. <https://www.otouczelnie.pl/artykul/28729/Arkusze-maturalne-informatyka-PDF-i-odpowiedzi>
   Wykorzystane zadania: 2015 – zad. 4, 2016 – zad. 6, 2017 – zad. 6, 2018 – zad. 4, 2019 – zad. 4, 2020 – zad. 4, 2021 – zad. 4, 2022 – zad. 4. Dane w kursie są przykładowe (wygenerowane z użyciem AI); oryginalne pliki CKE można wgrać w zakładce „Dane”.
   Wykorzystano w: Maj 2015: liczby binarne, Maj 2016: szyfr Cezara, Maj 2017: obraz z pikseli, Maj 2018: sygnały, Maj 2019: potęgi, silnie i NWD, Maj 2020: pary liczb i słów, Maj 2021: instrukcje, Maj 2022: cyfry, czynniki i trójki, Arkusze Formuły 2023 (2023–2026).
4. Okręgowa Komisja Egzaminacyjna w Poznaniu. *Egzamin maturalny. Informatyka. Poziom rozszerzony. Formuła 2023. Arkusz egzaminacyjny, maj 2025*. Poznań: OKE [PDF, online]. <https://www.oke.poznan.pl/files/cms/875/minp_r0_100_a_2505_arkusz.pdf>
   Wykorzystano w: Arkusze Formuły 2023 (2023–2026), Formuła 2023 — jak wygląda matura.
5. Okręgowa Komisja Egzaminacyjna w Poznaniu. *Egzamin maturalny. Informatyka. Formuła 2023. Zasady oceniania rozwiązań zadań, maj 2024*. Poznań: OKE [PDF, online]. <https://www.oke.poznan.pl/files/cms/829/minp_r0_100_2405_zasady.pdf>
   Wykorzystano w: Arkusze Formuły 2023 (2023–2026), Formuła 2023 — jak wygląda matura.
6. Okręgowa Komisja Egzaminacyjna w Krakowie. *Informatyka. Egzamin maturalny 2025 – sprawozdanie (typowe błędy maturzystów)*. Kraków: OKE, 2025 [PDF, online]. <https://www.oke.krakow.pl/inf/filedata/w2025/MAT/EM_informatyka_2025_LUB.pdf>
   Wykorzystano w: Arkusze Formuły 2023 (2023–2026).

### Podstawa programowa, materiały dydaktyczne i omówienia

7. Ministerstwo Edukacji. *Podstawa programowa – informatyka, szkoła ponadpodstawowa; materiały „Misja matura”*. Zintegrowana Platforma Edukacyjna [online]. <https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/informatyka>
   Wykorzystano w: Arkusze Formuły 2023 (2023–2026), Formuła 2023 — jak wygląda matura.
8. Regionalne Centrum Rozwoju Edukacji w Opolu. *Przygotowanie uczniów do matury z informatyki poprzez opracowanie algorytmów zadania 4.1 na maturze z 2015 r.* Opole: RCRE, 2020 [PDF, online]. <https://rcre.opolskie.pl/wp-content/uploads/sites/3/2020/05/Przygotowanie-uczniów-do-matury-z-informatyki-poprzez-opracowanie-algorytmów-zadania-4.1-na-maturze-z-2015-r.pdf>
   Wykorzystano w: Maj 2015: liczby binarne.
9. maturalnie.pl. *Matura 2027 z informatyki – komunikat CKE*. Maturalnie.pl, 2026 [online]. <https://www.maturalnie.pl/wiadomosci/matura-2027-informatyka-komunikat-cke/>
   Wykorzystano w: Komunikat CKE na 2027 — co nowego.
10. otouczelnie.pl. *Arkusze maturalne – informatyka (PDF i odpowiedzi)*. Otouczelnie.pl [online]. <https://www.otouczelnie.pl/artykul/28729/Arkusze-maturalne-informatyka-PDF-i-odpowiedzi>
   Wykorzystano w: Arkusze Formuły 2023 (2023–2026).

### Do dalszej lektury

11. informatyka.dlamaturzysty.info. *Wymagania egzaminacyjne od 2023 roku*. [online]. <https://informatyka.dlamaturzysty.info/s/5040/81616-wymagania-egzaminacyjne-od-2023.htm>
   Strona polecona przez autora kursu; przy opracowaniu kursu nie korzystano z jej treści.
12. kursmaturainformatyka.pl. *Zmiany CKE – matura z informatyki 2027*. [online]. <https://kursmaturainformatyka.pl/wiedza/zmiany-cke-matura-informatyka-2027>
   Strona polecona przez autora kursu; przy opracowaniu kursu nie korzystano z jej treści.

### Oprogramowanie użyte w aplikacji

13. Pyodide contributors. *Pyodide 0.26.4 – Python (CPython) w przeglądarce*. Licencja MPL 2.0 [online]. <https://pyodide.org>
14. CappySoft.pl. *CappySharp – interpreter C#, Javy i C++ z kursu CappyPasta - Algorytmy*. Licencja MIT, 2026 [online]. <https://github.com/thecappiestsoft/CappyPasta-Algorytmy>
15. sql.js contributors. *sql.js 1.10.3 – SQLite w przeglądarce*. Licencja MIT [online]. <https://sql.js.org>
16. JetBrains; Google. *Czcionki JetBrains Mono i Noto Sans*. Licencja SIL Open Font License, pliki w folderze fonts [online]. <https://fonts.google.com>

### Treści przygotowane z użyciem AI

Zadania z działów „Zakres podstawowy” i „Zakres rozszerzony” oraz przykładowe dane do zadań z arkuszy CKE wygenerowano z użyciem AI pod nadzorem autora (© 2026 CappySoft.pl). Każde takie zadanie ma pod treścią informację „zadanie wygenerowano z użyciem AI”.

Adresy stron według stanu: grudzień 2026.

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyPasta-Matura-Z-Informatyki/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
