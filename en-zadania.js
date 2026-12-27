/* CappyPasta - Matura z informatyki: angielska wersja treści (tasks.js zostaje jedynym źródłem zadań, danych i odpowiedzi).
   Klucz to id zadania. q: treść pytania albo [treść, [odpowiedzi do wyboru]]. Kolejność taka sama jak w tasks.js. */
window.KEN_T = {
  cats: { egz: 'The exam and its formulas', zp: 'Basic level', zr: 'Extended level', cke: 'Past CKE papers' },

  f2023: { title: 'Formula 2023 — what the exam looks like', topics: 'extended level · 210 minutes · on a computer', doc: `
<p class="lead">In Formula 2023 you take computer science (the Polish “matura” exam) only at the <b>extended level</b>, on a computer. The paper mixes “paper” tasks (analysing an algorithm, true/false, number systems) with computer tasks, where you write a program and use a spreadsheet and a database.</p>
<div class="facts">
  <div><b>210 min</b><span>working time</span></div>
  <div><b>50 pts</b><span>maximum score</span></div>
  <div><b>3 languages</b><span>C/C++, Java, Python</span></div>
  <div><b>no pass mark</b><span>an additional subject, result in %</span></div>
</div>
<h3>What is on the exam</h3>
<p>The requirements come from the Polish core curriculum for secondary schools. They cover the <b>basic level</b> and the <b>extended level</b>. At the extended level you also need everything from the basic level. That is why this course has both sections.</p>
<ol class="steps">
  <li><b>Algorithms and programming</b> — reading data from a file, loops, strings, prime numbers, GCD, sorting, binary search, recursion, bisection, fast exponentiation, Horner’s method, greedy algorithms.</li>
  <li><b>Data representation</b> — number systems (2, 8, 16), two’s complement, bit operations, fractions.</li>
  <li><b>Spreadsheet</b> — formulas, COUNTIF, SUMIF, IF, “day by day” simulations, charts.</li>
  <li><b>Databases</b> — SQL queries: SELECT, WHERE, ORDER BY, GROUP BY, HAVING, joining tables.</li>
  <li><b>Analysing algorithms</b> — tracing pseudocode, computational complexity, correctness.</li>
</ol>
<h3>How to work with CappyPasta</h3>
<ul>
  <li>You solve programming tasks in Python, which runs in the browser. On the exam you can also choose C/C++ or Java — the algorithms are the same.</li>
  <li>The data (e.g. <code>liczby.txt</code>) is already loaded. In the <b>Data</b> tab you can look at the file and upload the original file from a CKE paper.</li>
  <li>You type your answers into the fields below the task and click <b>Check</b>, just as on the exam you copy the results into the file <code>wyniki.txt</code>.</li>
</ul>
<p class="note">Always check the exam details (times, allowed programs, versions) in the current CKE announcements and at school. This course does not replace them. File, table and variable names stay in Polish, as in the real papers.</p>`,
    q: [['At which level do you take computer science in Formula 2023?', ['Only at the basic level', 'Only at the extended level', 'Either, you choose']], ['Which programming languages can you choose on the exam?', ['C/C++, Java, Python', 'Python and JavaScript', 'Any language', 'Only Python']], ['Does the extended level exam have a 30% pass mark?', ['Yes, like the basic level', 'No — the result is given in percent, with no pass mark']], ['Do the basic level requirements also apply at the extended level?', ['Yes', 'No']]] },

  f2015: { title: 'Formula 2015 — who takes it', topics: 'older papers · the same algorithms', doc: `
<p class="lead">Formula 2015 is the earlier version of the exam. It is taken by graduates who already sat the matura in this formula (including graduates of the 3-year general and 4-year technical schools from before the reform). The CKE announcement on computer science for 2027 covers <b>both formulas</b>.</p>
<h3>Why would a Formula 2023 student need old papers?</h3>
<p>Papers from 2015–2022 are in Formula 2015, but the programming tasks are built the same way: a data file, a few questions, results saved to a file. It is the best free practice. That is why the section <b>Past CKE papers</b> has eight tasks from those years — summarised in our own words, with a link to the original.</p>
<div class="cmp">
  <div><h4>Formula 2015</h4><ul><li>Papers 2015–2022 (and still for some candidates)</li><li>Programming, spreadsheet, databases, theory</li><li>Languages: C/C++, Java, Python</li></ul></div>
  <div><h4>Formula 2023</h4><ul><li>Papers from May 2023</li><li>The same sections, requirements from the new core curriculum</li><li>Languages: C/C++, Java, Python</li></ul></div>
</div>
<p class="note">If you do not know which formula you take, ask at the school office. It depends on the year you finished school and the type of school.</p>`,
    q: [['Which formula do the 2015–2022 papers belong to?', ['Formula 2015', 'Formula 2023']], ['Are programming tasks from old papers good practice for Formula 2023?', ['Yes — the task structure and algorithms are similar', 'No — the new exam has no programming']]] },

  kom2027: { title: 'CKE announcement for 2027 — what is new', topics: 'AI plugins · OpenOffice · dates', doc: `
<p class="lead">On 20 August 2026 the director of CKE published the announcement on the computer science matura exam in 2027. It lists the operating systems, programs and programming languages allowed on the exam (Formula 2023 and Formula 2015).</p>
<div class="facts">
  <div><b>AI switched off</b><span>code-generating plugins and assistants in office suites</span></div>
  <div><b>C/C++, Java, Python</b><span>languages unchanged</span></div>
  <div><b>2028</b><span>OpenOffice leaves the list of programs</span></div>
  <div><b>May / June</b><span>main / additional date in 2027</span></div>
</div>
<h3>The key points</h3>
<ol class="steps">
  <li>On exam computers, <b>AI plugins</b> that generate code in programming environments must be <b>uninstalled</b>. If they cannot be uninstalled, they must be switched off. This also applies to AI assistants in office suites (the announcement gives Copilot as an example).</li>
  <li>Candidates still write programs in <b>C/C++, Java or Python</b>.</li>
  <li><b>From 2028</b> you will not be able to choose OpenOffice / Apache OpenOffice as the office program.</li>
</ol>
<h3>What it means for you</h3>
<p>Practise the way the exam will be: <b>without AI suggestions in the editor</b>. CappyPasta does not suggest code. You open the hints and the sample solution yourself, only after you have tried. This way an empty editor will not surprise you on the exam.</p>
<p class="src">Sources (in Polish): <a href="https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/komunikaty/2026_2027/20260820_EM_Komunikat_o_egzaminie_z_informatyki_2027_fin.pdf" target="_blank" rel="noopener">CKE announcement of 20 Aug 2026 (PDF)</a> · <a href="https://www.maturalnie.pl/wiadomosci/matura-2027-informatyka-komunikat-cke/" target="_blank" rel="noopener">summary at maturalnie.pl</a> · <a href="https://bip.cke.gov.pl/artykul/286/1999/harmonogram-komunikaty-i-informacje" target="_blank" rel="noopener">BIP CKE — announcements 2026/2027</a>. Only the full text of the CKE announcement is official.</p>`,
    q: [['What must be done with AI plugins that generate code in a programming environment?', ['Nothing, you can use them', 'Uninstall them, or switch them off if that is impossible', 'Use them only to check results']], 'From which year will you not be able to choose OpenOffice / Apache OpenOffice? (year)', ['Has the list of programming languages changed?', ['Yes, JavaScript was added', 'No — C/C++, Java, Python', 'Yes, Java was removed']]] },

  ark2023: { title: 'Formula 2023 papers (2023–2026)', topics: 'full papers for offline work', doc: `
<p class="lead">Solve full papers from 2023–2026 (Formula 2023) from start to finish, with a timer set to 210 minutes — best in the environment you will choose for the exam. CKE and the regional examination boards (OKE) publish the papers, data files and marking schemes. All of them are in Polish.</p>
<ul class="links">
  <li><a href="https://www.otouczelnie.pl/artykul/28729/Arkusze-maturalne-informatyka-PDF-i-odpowiedzi" target="_blank" rel="noopener">List of computer science papers by year (both formulas)</a> — otouczelnie.pl</li>
  <li><a href="https://www.oke.poznan.pl/files/cms/875/minp_r0_100_a_2505_arkusz.pdf" target="_blank" rel="noopener">May 2025 paper, Formula 2023 (PDF)</a> — OKE Poznań</li>
  <li><a href="https://www.oke.poznan.pl/files/cms/829/minp_r0_100_2405_zasady.pdf" target="_blank" rel="noopener">May 2024 marking scheme (PDF)</a> — OKE Poznań</li>
  <li><a href="https://www.oke.krakow.pl/inf/filedata/w2025/MAT/EM_informatyka_2025_LUB.pdf" target="_blank" rel="noopener">2025 exam report — typical mistakes</a> — OKE Kraków</li>
  <li><a href="https://zpe.gov.pl/podstawa-programowa/szkola-ponadpodstawowa/informatyka" target="_blank" rel="noopener">Computer science core curriculum and the “Misja matura” materials</a> — Zintegrowana Platforma Edukacyjna</li>
</ul>
<h3>How to use them with CappyPasta</h3>
<ol class="steps">
  <li>Download a paper and its data files from the CKE/OKE website.</li>
  <li>Solve the programming tasks in the editor of any Python task: upload the file in the <b>Data</b> tab and run your program.</li>
  <li>Compare your results with the marking scheme — also ask whether your program is correct for every case, not only for one file.</li>
</ol>
<p class="note">The contents of the 2023–2026 papers are not copied here. Use the originals from the links above.</p>`, q: [] },

  systemy: { title: 'Number systems', topics: 'binary · octal · hexadecimal', goal: 'Convert numbers between bases 2, 8, 10 and 16. On the exam these are quick points — work on paper, without a calculator.',
    concepts: [['positional notation', 'digit × base^position, e.g. 1011₂ = 8 + 0 + 2 + 1 = 11'], ['10 → 2', 'divide by 2 and write the remainders from the end'], ['2 ↔ 16', 'group the bits in fours from the right: 1111 = F'], ['2 ↔ 8', 'group the bits in threes from the right: 111 = 7']],
    q: ['Write 45₁₀ in binary.', 'Write 11010110₂ in decimal.', 'Write 2F₁₆ in decimal.', 'Write 255₁₀ in hexadecimal.', 'Calculate 1011₂ + 0110₂ (result in binary).', 'Write 157₈ in decimal.', 'Calculate 1010₂ · 11₂ (result in binary).'],
    hints: ['45 = 32 + 8 + 4 + 1.', '2F₁₆ = 2·16 + 15.', '157₈ = 1·64 + 5·8 + 7.'] },

  start: { title: 'First program: liczby.txt', topics: 'open() · loop · sum · max', goal: 'The file <code>liczby.txt</code> has 200 integers from the range [1, 10000], each on its own line. Write a program that reads the numbers and calculates the answers.',
    concepts: [['open("liczby.txt")', 'opens the file; the loop for wiersz in plik reads line after line'], ['int(w)', 'turns text into an integer'], ['x % 2 == 0', 'an even number'], ['round(x, 2)', 'rounds to 2 decimal places']],
    q: ['Sum of all numbers', 'The largest number', 'How many numbers are even?', 'Arithmetic mean (rounded to 2 decimal places)'],
    hints: ['sum(liczby) and max(liczby) are ready-made Python functions. For the exam you should also be able to write them with a loop.', 'Count even numbers like this: sum(1 for x in liczby if x % 2 == 0).', 'Mean = sum / number of items. Print it with print(f"{sr:.2f}").'] },

  pierwsze: { title: 'Divisors and prime numbers', topics: 'primality test · number of divisors', goal: 'The file <code>liczby.txt</code> has 150 natural numbers from the range [2, 5000]. Check which ones are prime and find the number with the most divisors.',
    concepts: [['prime number', 'has exactly two divisors: 1 and itself'], ['test up to √n', 'it is enough to check divisors d with d·d ≤ n'], ['divisors in pairs', 'if d divides n, then n // d divides n too']],
    q: ['How many numbers in the file are prime?', 'The largest prime number in the file', 'The number with the most divisors (if tied — the first in the file)'],
    hints: ['Loop: d = 2; while d * d <= n: if n % d == 0: return False; d += 1.', 'When counting divisors, go up to √n and add 2 for each pair (d, n//d). When d·d == n, add 1.'] },

  nwd: { title: 'GCD and LCM — Euclid’s algorithm', topics: 'Euclid · coprime numbers · LCM', goal: 'The file <code>pary.txt</code> has 100 lines. Each has two natural numbers from the range [1, 1000], separated by a space. Use Euclid’s algorithm.',
    concepts: [['GCD(a, b)', 'while b ≠ 0: (a, b) ← (b, a mod b); the result is a (in Polish: NWD)'], ['coprime', 'GCD(a, b) = 1'], ['LCM(a, b)', 'a · b / GCD(a, b) (in Polish: NWW)']],
    q: ['How many pairs are coprime?', 'Sum of the GCDs of all pairs', 'The largest LCM among all pairs'],
    hints: ['In Python: while b: a, b = b, a % b.', 'Calculate the LCM as a // nwd(a, b) * b — you avoid large intermediate numbers.'] },

  napisy: { title: 'Strings: palindromes and anagrams', topics: 'reversing · sorting letters · Counter', goal: 'The file <code>slowa.txt</code> has 120 lines. Each has two words in lowercase letters, separated by a space.',
    concepts: [['palindrome', 'a word that reads the same backwards: s == s[::-1]'], ['anagram', 'the same letters in a different order: sorted(a) == sorted(b)'], ['len(s)', 'the length of a string']],
    q: ['In how many lines is the first word a palindrome?', 'In how many lines are the words anagrams (the same set of letters)?', 'The longest palindrome among all words in the file (if tied — the first)'],
    hints: ['Reversed string: s[::-1].', 'Two words are anagrams when sorted(a) == sorted(b).', 'Go through the words in order and remember a palindrome only when it is strictly longer than the best so far.'] },

  cezar: { title: 'Caesar cipher', topics: 'ord · chr · remainder', goal: 'The file <code>tajne.txt</code> has 20 lines of text encrypted with the <b>Caesar cipher with key 5</b>. Each capital letter A–Z is shifted 5 places to the right (Z → E). Spaces do not change. The hidden text is in Polish.',
    concepts: [['ord("A")', '65 — the code of a character'], ['chr(65)', '"A" — the character with this code'], ['encryption', 'new = (old − 65 + k) mod 26 + 65'], ['key > 26', 'works like key mod 26 (107 mod 26 = 3)']],
    q: ['The first line after decryption', 'How many decrypted lines contain the word KAPIBARA?', 'Encrypt the word MATURA with key 107'],
    hints: ['Decryption is encryption with key −5 (or 21).', 'chr((ord(z) - 65 + k) % 26 + 65) — in Python % always gives a non-negative result.', '107 % 26 = 3.'] },

  arkusz1: { title: 'Spreadsheet: tea shop', topics: 'formulas · COUNTIF · SUMIF', goal: 'The sheet has tea shop transactions from the first months of 2026. Columns: data (date), herbata (tea), number of packs and price per pack (zł). Add a column with the value of each transaction and answer the questions.',
    concepts: [['=C2*D2', 'multiplies the values of two cells'], ['Fill down', 'copies the formula to the next rows; C2 becomes C3, C4…'], ['=COUNTIF(B2:B81;"Matcha")', 'counts cells that meet the condition (in Polish: LICZ.JEŻELI)'], ['=SUMIF(B2:B81;"Sencha";C2:C81)', 'adds values from rows that meet the condition (in Polish: SUMA.JEŻELI)']],
    q: ['Total revenue from all transactions (zł, 2 decimal places)', 'How many transactions were there for Matcha tea?', 'Total number of Sencha packs sold', 'Which tea brought the highest revenue? (name as in the sheet)'],
    hints: ['Type the header “Value” in E1, the formula =C2*D2 in E2, then “Fill down”.', 'Total revenue: =SUM(E2:E81).', 'For each tea you can calculate =SUMIF(B2:B81;"Matcha";E2:E81) in a separate cell.'] },

  sql1: { title: 'Database: SELECT and WHERE', topics: 'SELECT · WHERE · ORDER BY · COUNT · ROUND', goal: 'A zoo database has the table <code>kapibary(id, imie, wiek, waga, wybieg)</code> — capybaras with their name, age, weight and enclosure. Age is in years, weight in kilograms. Write one SQL query for each question.',
    concepts: [['SELECT columns FROM table', 'choosing columns'], ['WHERE condition', 'filtering rows, text in apostrophes: wybieg = \'Staw\''], ['ORDER BY column DESC', 'descending order'], ['COUNT(*), MAX(), AVG()', 'aggregate functions; ROUND(x, 1) rounds']],
    q: ['Names and weights of capybaras from the enclosure Staw, from the heaviest to the lightest', 'How many capybaras are at least 5 years old?', 'The name of the heaviest capybara', 'Average weight of capybaras from the enclosure Łąka, rounded to 1 decimal place'],
    hints: ['In SQL, text goes in apostrophes: \'Staw\'.', 'The heaviest: ORDER BY waga DESC LIMIT 1 or WHERE waga = (SELECT MAX(waga) FROM kapibary).'] },

  sieci: { title: 'Networks, security and law', topics: 'IP addresses · DNS · ports · licences · 2FA', goal: 'Multiple-choice questions on computer networks, security and copyright — as in the theory part of the paper.',
    concepts: [['/24', 'mask 255.255.255.0 — 256 addresses, 254 of them for hosts'], ['private addresses', '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16'], ['DNS', 'translates domain names into IP addresses']],
    q: [['How many addresses can be given to devices in the network 192.168.10.0/24?', ['256', '255', '254', '24']], ['What is DNS for?', ['Assigning IP addresses automatically', 'Turning domain names into IP addresses', 'Encrypting connections', 'Sending e-mail']], ['The default port of HTTPS is', ['80', '21', '443', '25']], ['Which address belongs to a private range?', ['8.8.8.8', '10.12.0.5', '172.40.1.1', '193.0.2.1']], ['The GNU GPL licence allows you to', ['use the program only for non-commercial purposes', 'modify and distribute the program, if you also share the changed code under the GPL', 'close the source code after modifying it', 'use the program only for 30 days']], ['Two-factor authentication (2FA) means', ['typing the password twice', 'proving your identity in two different ways, e.g. with a password and a code from an app', 'using two accounts', 'changing the password every two weeks']], ['Phishing is', ['pretending to be a trusted institution to steal data', 'a virus that destroys the disk', 'an attack that overloads a server', 'a backup in the cloud']]] },

  pseudokod: { title: 'Analysing an algorithm in pseudocode', topics: 'tracing loops · result of an algorithm', goal: 'Trace the algorithms on paper — as in the “complete the table” tasks on the exam. You can check yourself by rewriting them in Python in another task.',
    pre: 'Algorithm A\n  s ← 0\n  for i = 1, 2, …, n do\n      if (i mod 3 = 0) or (i mod 5 = 0)\n          s ← s + i\n  print s\n\nAlgorithm B\n  x ← n;  k ← 0\n  while x > 0 do\n      k ← k + (x mod 10)\n      x ← x div 10\n  print k\n\nAlgorithm C\n  x ← n;  k ← 0\n  while x > 1 do\n      if x is even:  x ← x div 2\n      otherwise:     x ← 3·x + 1\n      k ← k + 1\n  print k',
    q: ['Algorithm A: what does it print for n = 10?', 'Algorithm A: what does it print for n = 20?', 'Algorithm B: what does it print for n = 2026?', ['Algorithm B calculates', ['the number of digits of n', 'the sum of the digits of n', 'the number n reversed', 'the remainder of n divided by 10']], 'Algorithm C: what does it print for n = 6?'] },

  rekurencja: { title: 'Recursion — analysing calls', topics: 'call tree · recursive fast exponentiation', goal: 'Trace the recursive functions. Draw the call tree — it is the surest way not to miscount.',
    pre: 'function F(n)\n    if n ≤ 1:  return 1\n    return F(n − 1) + F(n − 2) + 1\n\nfunction P(a, b)          // b ≥ 0\n    if b = 0:  return 1\n    if b is even:\n        t ← P(a, b div 2)\n        return t · t\n    return a · P(a, b − 1)',
    q: ['What is F(5)?', 'How many times in total is the function F called when calculating F(4) (counting the first call)?', ['How does the number of calls of F(n) grow with n?', ['linearly', 'logarithmically', 'exponentially', 'it is constant']], 'What is P(2, 10)?', 'How many times in total is the function P called when calculating P(2, 10)?', ['The function P is an example of', ['a greedy method', 'fast exponentiation (divide and conquer)', 'binary search', 'the sieve of Eratosthenes']]],
    hints: ['F(0)=F(1)=1, F(2)=3, F(3)=5…', 'P(2,10) → P(2,5) → P(2,4) → P(2,2) → P(2,1) → P(2,0).'] },

  binarne: { title: 'Binary search', topics: 'halving the range · O(log n)', goal: 'The file <code>posortowane.txt</code> has 1000 different natural numbers in ascending order. The file <code>zapytania.txt</code> has 60 numbers. For each of these numbers check with <b>binary search</b> whether it appears in the first file and at which position (counted from 1).',
    concepts: [['lewy, prawy (left, right)', 'the ends of the searched range'], ['middle', '(lewy + prawy) // 2'], ['complexity', 'O(log n) — at most 10 steps for 1000 items']],
    q: ['How many numbers from zapytania.txt appear in posortowane.txt?', 'Sum of the positions (from 1) of the numbers found', 'At most how many comparisons with the middle item does binary search make in a sequence of 1000 items?'],
    hints: ['while lewy <= prawy: s = (lewy + prawy) // 2; if t[s] == x → found; if t[s] < x → lewy = s + 1; otherwise prawy = s − 1.', 'The number of steps is ⌊log₂ n⌋ + 1.'] },

  polowienie: { title: 'Bisection method', topics: 'root of a function · square root · precision', goal: 'The function <code>f(x) = x³ − 2x − 5</code> has exactly one root in the range [2, 3] (f(2) &lt; 0, f(3) &gt; 0). Find it with the bisection method. This program does not need a data file.',
    concepts: [['condition', 'if f(a)·f(s) ≤ 0, the root is in [a, s]; otherwise in [s, b]'], ['precision', 'stop when b − a < ε'], ['number of steps', 'after k steps the length of the range is (b − a) / 2^k']],
    q: ['The root of f, rounded to 3 decimal places', 'How many halving steps are needed to turn a range of length 1 into one shorter than 0.001?', '√7 calculated with bisection (the root of x² − 7 in [2, 3]), rounded to 4 places'],
    hints: ['while b - a > 1e-9: s = (a + b) / 2; …', '2^10 = 1024 > 1000.'] },

  scalanie: { title: 'Merge sort', topics: 'divide and conquer · O(n log n) · inversions', goal: 'The file <code>dane.txt</code> has 501 natural numbers. Implement <b>merge sort</b> (without sort() and sorted()) and count the <b>inversions</b> on the way, that is pairs (i, j) where i &lt; j and t[i] &gt; t[j].',
    concepts: [['divide', 'split the sequence into two halves and sort each one recursively'], ['merge', 'join two sorted halves, taking the smaller of the first items'], ['inversions', 'when you take an item from the right half, it makes an inversion with every item left in the left half']],
    q: ['Number of inversions in the sequence from the file', 'Median (the middle item after sorting)', 'Sum of the 10 smallest numbers'],
    hints: ['Splitting: s = len(t) // 2; lewa, il = scal_sort(t[:s]); prawa, ip = scal_sort(t[s:]).', 'When merging: if prawa[j] < lewa[i], add len(lewa) − i to the inversion counter.', 'Note: when items are equal, take the left one first (≤), because equal numbers do not make an inversion.'] },

  sito: { title: 'Sieve of Eratosthenes', topics: 'crossing-out table · twin primes', goal: 'Implement the sieve of Eratosthenes and answer the questions. Testing each number one by one would be too slow here — the sieve does everything in a fraction of a second. This program does not need a data file.',
    concepts: [['sieve', 'a table of logical values; for each prime p cross out p², p²+p, p²+2p…'], ['complexity', 'O(n log log n)'], ['twin primes', 'a pair of primes that differ by 2, e.g. (11, 13)']],
    q: ['How many prime numbers are not greater than 1 000 000?', 'Sum of the prime numbers less than 2 000 000', 'How many pairs of twin primes (p, p + 2) have p + 2 ≤ 1000?'],
    hints: ['p = 2; while p * p <= N: if pierwsza[p]: for k in range(p*p, N+1, p): pierwsza[k] = False; p += 1', 'Faster: pierwsza[p*p::p] = [False] * len(range(p*p, N+1, p)).'] },

  horner: { title: 'Fast exponentiation and Horner’s method', topics: 'modular exponentiation · polynomials · number systems', goal: 'Practise two “number” algorithms: fast exponentiation (with a remainder) and Horner’s method. The file <code>binarne.txt</code> has 100 numbers written in binary — convert them to decimal with Horner’s method.',
    concepts: [['fast exponentiation', 'a^b: if b is even → (a^(b/2))², otherwise a·a^(b−1); O(log b) multiplications'], ['modulo', 'take the remainder after each multiplication, so the numbers do not grow'], ['Horner', 'w = 0; for each coefficient: w = w·x + a — for a binary number x = 2']],
    q: ['3^1000 mod 1 000 000 007', 'Value of the polynomial W(x) = 2x⁴ − 3x³ + x − 7 for x = 5', 'Sum of the decimal values of all numbers in binarne.txt', 'How many multiplications does Horner’s method make for a polynomial of degree 4?'],
    hints: ['Iteratively: wynik = 1; while b > 0: if b % 2 == 1: wynik = wynik * a % m; a = a * a % m; b //= 2.', 'Remember the coefficient 0 at x²: [2, -3, 0, 1, -7].', 'The binary number “1011” is a polynomial with coefficients [1, 0, 1, 1] at x = 2.'] },

  u2: { title: 'Two’s complement, bits and fractions', topics: 'U2 · XOR · shifts · binary fractions', goal: 'How a computer stores numbers. Work on paper and type the result without spaces. In Polish papers two’s complement is called U2.',
    concepts: [['U2 (two’s complement)', 'the highest bit has a negative weight: −128 for 8 bits'], ['−x in U2', 'flip the bits of x and add 1'], ['x << k', 'a left shift = multiplying by 2^k'], ['fraction → 2', 'multiply the fractional part by 2 and write down the integer parts']],
    q: ['Write −5 in 8-bit two’s complement.', 'Which decimal number does 10010110 mean in 8-bit two’s complement?', ['The range of numbers in 8-bit two’s complement is', ['0 … 255', '−127 … 127', '−128 … 127', '−256 … 255']], 'Calculate 1010₂ XOR 0110₂ (4 bits).', 'What is 13 << 2 (in decimal)?', 'Write 0.625₁₀ as a binary fraction (e.g. 0.11).', ['The number 0.1₁₀ written in binary', ['is finite: 0.1', 'is finite: 0.0001', 'is infinite and repeating', 'cannot be written']]] },

  zachlanny: { title: 'Greedy algorithm: giving change', topics: 'greedy method · when it fails', goal: 'A cash register pays out amounts in złoty with the values 500, 200, 100, 50, 20, 10, 5, 2, 1, always taking the <b>largest possible</b> one. The file <code>kwoty.txt</code> has 100 amounts (1–999 zł).',
    concepts: [['greedy method', 'at every step choose the best option at that moment'], ['when it works', 'for Polish coins and banknotes it gives the smallest number of them'], ['when it fails', 'for unusual values, e.g. {1, 3, 4}']],
    q: ['Total number of coins and banknotes paid out for all amounts', 'The amount that needs the most coins and banknotes (if tied — the first in the file)', 'Values {1, 3, 4}, amount 6: how many coins does the greedy algorithm use?', 'Values {1, 3, 4}, amount 6: what is the smallest possible number of coins?'],
    hints: ['for n in NOMINALY: ile += kwota // n; kwota %= n', 'Greedily: 6 = 4 + 1 + 1. But 3 + 3 also works.'] },

  sql2: { title: 'SQL: joins and grouping', topics: 'JOIN · GROUP BY · HAVING · LIKE', goal: 'The database of a capybara swimming competition has two tables: <code>zawodnicy(id, imie, osrodek)</code> — swimmers with their name and centre — and <code>starty(id, id_zawodnika, data, czas)</code> — races with the swimmer’s id, date and time. Time is in seconds, dates are written as YYYY-MM-DD. Write the queries.',
    concepts: [['JOIN … ON', 'joins rows of two tables: starty.id_zawodnika = zawodnicy.id'], ['GROUP BY', 'groups rows; COUNT, MIN, AVG calculate a result for each group'], ['HAVING', 'a condition on groups (after GROUP BY)'], ['LIKE \'2026-03%\'', 'text that starts with 2026-03']],
    q: ['For each centre (osrodek): its name and the number of races of its swimmers, from the largest number', 'The name of each swimmer and their best (smallest) time, from the best result', 'Centres whose average race time is less than 60 s (only the name of the centre)', 'How many races took place in March 2026?'],
    hints: ['Start with: SELECT * FROM starty s JOIN zawodnicy z ON s.id_zawodnika = z.id LIMIT 10;', 'A condition on an aggregate function (AVG) goes in HAVING, not in WHERE.'] },

  arkusz2: { title: 'Spreadsheet: water tank simulation', topics: 'day-by-day simulation · IF · MIN', goal: 'A garden collects rainwater in a tank that holds <b>1000 l</b>. On the morning of day 1 there are <b>500 l</b> in it. Every day, in this order: <br>1) <b>12 l flow in for each mm of rain</b>; anything over 1000 l overflows (level = 1000); <br>2) the garden uses <b>70 l</b>; <br>3) if less than <b>150 l</b> is left after watering, <b>250 l</b> are delivered in the evening. <br>The sheet has the days and the rainfall. Simulate 60 days.',
    concepts: [['yesterday’s level', 'in row 3 you refer to the result from row 2 — this is how you build a simulation'], ['=MIN(1000;E2+C3*12)', 'cuts the value to the capacity'], ['=IF(G3<150;250;0)', 'delivery only when needed (in Polish: JEŻELI)']],
    q: ['Tank level at the end of day 60 (l)', 'How many times was water delivered?', 'Number of the first day when water overflowed (0 if never)'],
    hints: ['Suggested columns: D — level after rain, E — after use, F — delivery, G — level at the end of the day.', 'D2: =MIN(1000;500+C2*12), and from D3: =MIN(1000;G2+C3*12).', 'E2: =D2-70; F2: =IF(E2<150;250;0); G2: =E2+F2. Overflow: =IF(G1+C2*12>1000;1;0) — or compare in a separate column.'] },

  zlozonosc: { title: 'Computational complexity', topics: 'O(log n) · O(n log n) · O(n²) · counting operations', goal: 'Match the complexity to the algorithm and count how many times the instructions in loops run.',
    pre: 'counter ← 0\nfor i = 1, 2, …, n do\n    for j = i, i+1, …, n do\n        counter ← counter + 1',
    q: [['Binary search in a sorted array of n items', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)']], ['Bubble sort in the worst case', ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)']], ['Merge sort', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)']], ['Primality test by checking divisors up to √n', ['O(log n)', 'O(√n)', 'O(n)', 'O(n²)']], ['Number of multiplications in fast exponentiation aᵇ', ['O(b)', 'O(log b)', 'O(b²)', 'O(1)']], 'The pseudocode above: what is counter for n = 10?', 'The pseudocode above: what is counter for n = 100?'] },

  cke2015: { title: 'May 2015: binary numbers', topics: 'strings of zeros and ones · divisibility · comparing long numbers', goal: 'The file <code>liczby.txt</code> has 1000 natural numbers written in <b>binary</b>, each on its own line, without leading zeros. In the original the numbers have up to 250 digits — too large for an ordinary integer type in C++, so compare them as strings.',
    concepts: [['divisible by 2', 'the last digit is 0'], ['divisible by 8', 'the last three digits are 000'], ['comparing without leading zeros', 'a longer string = a larger number; when the lengths are equal, compare the strings']],
    q: ['How many numbers have more zeros than ones?', 'How many numbers are divisible by 2?', 'How many numbers are divisible by 8?', 'Line number of the smallest number (if tied — the first)', 'Line number of the largest number (if tied — the first)'],
    hints: ['s.count("0") > s.count("1").', 'The number 0 does not appear (natural numbers without leading zeros), so “000” at the end means divisibility by 8, if the number has at least 4 digits.', 'Comparison key: (len(s), s).'] },

  cke2016: { title: 'May 2016: Caesar cipher', topics: 'encryption · decryption · finding errors', goal: 'Three files with words in capital letters A–Z:<br><code>dane_6_1.txt</code> — 100 words to encrypt with key <b>107</b>;<br><code>dane_6_2.txt</code> — each line has an encrypted word and the key it was encrypted with;<br><code>dane_6_3.txt</code> — each line has a plain word and its encrypted form. Some of them were not made with a single Caesar key — find them.',
    concepts: [['key k', 'works like k mod 26'], ['checking a pair', 'the shift (encrypted[i] − plain[i]) mod 26 must be the same for every letter']],
    q: ['The encrypted first word from dane_6_1.txt (key 107)', 'The encrypted last word from dane_6_1.txt', 'The decrypted first word from dane_6_2.txt', 'How many pairs in dane_6_3.txt are NOT correctly encrypted with one key?', 'The first plain word from such a wrong pair'],
    hints: ['Decrypting with key k is encrypting with key −k.', 'For a pair (j, s): the differences (ord(s[i]) − ord(j[i])) % 26 must be equal for every i (and the word lengths too).'] },

  cke2017: { title: 'May 2017: an image made of pixels', topics: 'two-dimensional array · symmetry · neighbours', goal: 'The file <code>dane.txt</code> describes a black-and-white image: each line is a row of pixels, numbers 0–255 (brightness) separated by spaces. The original image has 200 × 320 pixels; the sample data is smaller — your program should work for any size.',
    concepts: [['vertical symmetry', 'a row is symmetric when it reads the same from the end'], ['neighbouring pixels', 'share a side: up, down, left, right'], ['contrasting', 'the brightness differs from some neighbour by more than 128'], ['vertical line', 'consecutive pixels in a column with the same brightness']],
    q: ['Brightness of the brightest pixel', 'Brightness of the darkest pixel', 'The smallest number of rows to remove so that the image is vertically symmetric', 'Number of pixels that contrast with at least one neighbour', 'Length of the longest vertical line (consecutive pixels in a column with the same brightness)'],
    hints: ['Symmetric row: w == w[::-1]. It is enough to remove all rows that are not symmetric.', 'When checking neighbours, mind the edges of the image: 0 <= y < H and 0 <= x < W.', 'Count the vertical line in each column separately: the counter grows when the pixel equals the previous one, otherwise it goes back to 1.'] },

  cke2018: { title: 'May 2018: signals', topics: 'indexing · sets of letters · distance in the alphabet', goal: 'The file <code>sygnaly.txt</code> has 1000 words in capital letters A–Z, each on its own line. Every 40th word (40th, 80th, …) has at least 10 letters.',
    concepts: [['every 40th word', 'indexes 39, 79, … in a list numbered from 0'], ['10th letter', 'word[9]'], ['different letters', 'len(set(word))'], ['distance between letters', 'the difference of ord() codes; condition: max − min ≤ 10']],
    q: ['The message made of the 10th letters of every 40th word', 'The word with the most different letters (if tied — the first)', 'Number of different letters in this word', 'How many words have letters at most 10 places apart in the alphabet?', 'The first such word in the file'],
    hints: ['slowa[39::40] gives every 40th word.', 'For the distance condition it is enough to compare the smallest and the largest letter of the word: ord(max(w)) − ord(min(w)) <= 10.'] },

  cke2019: { title: 'May 2019: powers, factorials and GCD', topics: 'powers of three · factorials of digits · longest run with GCD > 1', goal: 'The file <code>liczby.txt</code> has 500 natural numbers (not greater than 100 000), each on its own line.',
    concepts: [['power of three', '1, 3, 9, 27… — divide by 3 as long as you can; 1 should be left at the end'], ['sum of factorials of digits', '145 = 1! + 4! + 5!'], ['run with GCD > 1', 'consecutive numbers from the file whose common GCD is greater than 1']],
    q: ['How many numbers are powers of 3?', 'Numbers equal to the sum of the factorials of their digits — in file order, separated by a space', 'The longest run of consecutive numbers with GCD > 1: the first number of the run', 'Length of this run', 'GCD of all numbers in this run'],
    hints: ['Calculate the factorials of the digits 0–9 once and keep them in a list.', 'For each start i extend the run as long as gcd(g, liczby[j]) > 1, updating g.'] },

  cke2020: { title: 'May 2020: pairs of numbers and words', topics: 'Goldbach’s conjecture · longest fragment · order of pairs', goal: 'The file <code>pary.txt</code> has 100 lines. Each has a natural number and a word in lowercase letters, separated by a space.',
    concepts: [['Goldbach', 'an even number > 4 is a sum of two primes; the largest difference means the smallest possible prime p'], ['fragment of equal letters', 'e.g. in “abbbc” the longest is “bbb”'], ['order of pairs', 'first the smaller number; when equal, the word that comes first alphabetically']],
    q: ['The largest even number > 4 in the file and its split with the largest difference — “number p q” (p ≤ q)', 'The word with the longest fragment of equal letters (the first in the file) — give “fragment length”', 'The smallest pair in which the number equals the length of the word — “number word”'],
    hints: ['Split with the largest difference: search from the smallest p = 2, 3, 5… — the first p for which n − p is also prime.', 'In Python tuples are compared item by item: min(lista_par) gives the smallest pair at once.'] },

  cke2021: { title: 'May 2021: instructions', topics: 'simulation · longest streak · counting', goal: 'The file <code>instrukcje.txt</code> has 2000 instructions that build a string (empty at the start). Each instruction is a command and an argument:<br><code>DOPISZ X</code> (append) — add the letter X at the end;<br><code>ZMIEN X</code> (change) — change the last letter to X;<br><code>USUN 1</code> (delete) — delete the last letter;<br><code>PRZESUN X</code> (shift) — change the first X in the string to the next letter of the alphabet (Z → A); if there is no X, nothing happens.',
    concepts: [['list of characters', 'keep the string as a list — it is easy to change and delete the last character'], ['streak', 'a counter of consecutive instructions of the same kind; reset it when the kind changes'], ['dictionary', 'licznik[litera] += 1']],
    q: ['Length of the string after all instructions', 'The kind of instruction in the longest streak of the same kind (Polish name from the file)', 'Length of this streak', 'The letter appended most often', 'How many times was it appended?', 'The final string (copy it from the program output)'],
    hints: ['PRZESUN: i = napis.index(x) if x in napis; new letter: "A" if x == "Z" else chr(ord(x) + 1).', 'Count the streak in the same loop in which you run the instructions.'] },

  cke2022: { title: 'May 2022: digits, factors and triples', topics: 'digits · prime factorisation · divisibility chains', goal: 'The file <code>liczby.txt</code> has 200 <b>different</b> natural numbers (not greater than 100 000), each on its own line. A triple (x, y, z) of numbers from the file is <b>good</b> when y is divisible by x, and z by y. A good group of five is defined in the same way.',
    concepts: [['first/last digit', 'str(x)[0] and str(x)[-1]'], ['prime factors', 'divide by d = 2, 3, 4… as long as you can; counted with repeats: 12 = 2·2·3 → 3, different → 2'], ['chains', 'sort the numbers; for each one count how many chains of a given length end on it']],
    q: ['How many numbers have the first digit equal to the last?', 'The first such number (in file order)', 'The number with the most prime factors (counted with repeats) and how many it has — “number count”', 'The number with the most different prime factors and how many it has — “number count”', 'How many good triples are there?', 'How many good groups of five are there?'],
    hints: ['If the number of factors is tied, take the first number in the file (in the original the result is unique).', 'Three nested loops over 200 numbers are 8 million checks — it works in Python, but for groups of five you need a smarter method.', 'Sort the numbers. dp[i] = the number of chains of length k that end on v[i] = the sum of dp_poprzednie[j] for j < i where v[i] % v[j] == 0.'] }
};
