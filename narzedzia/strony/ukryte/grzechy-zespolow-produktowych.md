Zespół dowozi kolejne funkcje, a wskaźniki ani drgną. Czy to już feature factory i co zmienić, zanim powstanie następna rzecz, której nikt nie potrzebuje?

Fabrykę funkcji najłatwiej poznać po tym, co dzieje się po wydaniu. Nikt nie mierzy efektu, sukcesem jest samo wypuszczenie, a rozmów o wyniku dla klienta i firmy prawie nie ma.

## Co to jest feature factory?

**Feature factory to zespół, który liczy dowiezione funkcje i nie sprawdza, co one zmieniły.**

Po polsku mówi się „fabryka funkcji” albo „fabryka ficzerów”, a angielską nazwę spopularyzował John Cutler. Wziął ją ze skargi znajomego programisty, który mówił, że tylko siedzi w fabryce, tłucze funkcje i wysyła je dalej ([12 objawów według Cutlera](https://cutle.fish/blog/12-signs-youre-working-in-a-feature-factory)).

Fabryce funkcji blisko do zespołu od funkcji (feature team), który Marty Cagan [odróżnia od zespołu produktowego](https://www.svpg.com/product-vs-feature-teams/). Pierwszy dostaje roadmapę funkcji, a drugi dostaje problem do rozwiązania i odpowiada za wynik.

Objawy widać po wydaniu, ale przyczyny zaczynają się wcześniej.

## Jakie błędy popełnia zespół przed napisaniem kodu?

**Bierze założenia za wiedzę, nie ustala celu, gubi informacje między rolami i przenosi wzorce z innej branży.**

- **Założenia zamiast wiedzy.** Brak badań to też decyzja: eksperyment, tylko bardziej ryzykowny. Założenia często mają podstawy, ale potrafią trwać latami. Mówiłem o tym w „UX po Godzinach” (sezon 4, odcinek 13 o obawach przed badaniami):

> „Coś nam się wydaje i tak żyjemy czasem i dekadę”.

- **Brak celu.** Badanie nowej funkcji zaczynam od pytania, [jaką decyzję musimy podjąć i jaka metryka ma się zmienić](https://krzysztofmiotk.pl/artykul-jak-zaplanowac-badania-ux.html). To częściowo rola PM-a albo product ownera: umieć napisać dobry brief, także gdy ma u siebie badaczy.
- **Informacja ginie między rolami.** W odcinkach, które prowadził Szymon Trzepla, padły dwa przykłady. Szymon, który projektował funkcję, opowiadał o tygodniu czy półtora bez porządnej rozmowy z analitykiem. Potem w developmencie wyszły nieprzegadana ścieżka i brakujące stany w makiecie. Aleksandra Stańczuk (wtedy product managerka w eBilet.pl) opisała scenariusz, w którym menedżer z projektantem wymyślają funkcję. Analityk dowiaduje się o niej na przykład po dwóch tygodniach, a deweloper po czterech. **Jej rada to kick-off z przedstawicielami wszystkich stron**, bo padają na nim pytania, które potrafią obalić funkcję.
- **Gotowe wzorce.** W projekcie z mocno regulowanej branży przyniosłem praktyki z e-commerce i zderzyłem się z przepisami, a pomogli eksperci klienta. Wiedza z innych projektów jest tylko inspiracją.

Na sprawdzenie nie trzeba wielkiego budżetu: małe badanie to około tygodnia pracy, a z rekrutacją do 2 tygodni. Lepiej poświęcić 5 godzin na sesję teraz niż 50 godzin na naprawę błędu na produkcji ([czy badania się opłacają](https://krzysztofmiotk.pl/artykul-czy-badania-ux-sie-oplacaja.html)). Gdy nie wiadomo, od czego zacząć, pomaga warsztat z zespołem: spisujesz z nim hipotezy o klientach i produkcie, a potem je sprawdzacie.

## Gdzie sprawdzać produkt, zanim trafi do wszystkich?

**Tam, gdzie ludzie będą go naprawdę używać, i w taki sam sposób.**

Aleksandra Stańczuk opowiadała o swoim wcześniejszym startupie i jego aplikacji do zbierania danych o budynkach. Zespół długo dopracowywał merytorykę. Dopiero w pilotażu okazało się, że ludzie schodzą do piwnic, gdzie nie ma internetu, i znika cały formularz. Trzeba było szybko przerobić aplikację, żeby działała offline. **Jej rada: iść z użytkownikami na miejsce i patrzeć.**

Błędy można też wyłapać wcześniej. Gdy testowaliśmy mObywatela, [błędy krytyczne wyszły na makietach](https://krzysztofmiotk.pl/case-study-mobywatel-testy-uzytecznosci-przed-wdrozeniem.html), więc zespół poprawił je przed wdrożeniem.

## Co się dzieje po wdrożeniu?

**W fabryce funkcji nikt nie sprawdza efektu, a liczby, jeżeli są, traktuje się jak kontrolę.**

Częsty błąd to [Google Analytics bez wyznaczonych celów](https://krzysztofmiotk.pl/artykul-badania-ux-co-to-jest.html), a wtedy wnioski są mocno ograniczone.

W naszej rozmowie o analityce mówiłem o strachu przed „sprawdzaniem”. Michał Witkowski (analityk danych, współzałożyciel Action Center) od razu to odwrócił: analityka jest po to, żeby dostarczać wiedzy. Ujął to tak:

> „Jeżeli ty nie wiesz, czy twoje rozwiązanie działa, czy nie, to się nie uczysz”.

Zgadzam się, a najważniejsze, żeby spadek wskaźnika zobaczyć jak najszybciej i nie karcić się za niego nawzajem.

## Jak przestać być feature factory?

**Przy następnej funkcji zadaj trzy pytania: o decyzję, o warunki użycia i o wynik.**

1. Przed kodem: jaką decyzję podejmujemy i jaka metryka ma się zmienić?
2. W użyciu: gdzie i jak ludzie będą tego używać?
3. Po wdrożeniu: co pokazała metryka i czego się uczymy?

![Trzy pytania, które zatrzymują fabrykę funkcji: przed kodem o decyzję i zmianę, w użyciu o miejsce i sposób, po wdrożeniu o wynik metryki](assets/tresc/grzechy-zespolow-produktowych/nr66-trzy-pytania.png)

| Grzech | Po czym poznać | Co zrobić |
|---|---|---|
| Założenia udają wiedzę | „przecież wiemy, czego chcą” | spisać hipotezy i je sprawdzić |
| Brak celu | nie ma decyzji ani metryki | ustalić jedną decyzję i jedną metrykę |
| Informacja ginie między rolami | analityk i deweloper dowiadują się o funkcji po tygodniach | zrobić kick-off z nimi |
| Gotowe wzorce | „tak robi się w e-commerce” | zapytać ekspertów klienta |
| Test tylko przy biurku | działa przy biurku, zawodzi u ludzi | sprawdzić produkt tam, gdzie będzie używany |
| Nikt nie sprawdza efektu | nie ma daty przeglądu | wpisać do kalendarza datę sprawdzenia |

## Najczęstsze pytania o feature factory

### Co, gdy firma premiuje tylko dowożenie?

Nie próbuj zmieniać wszystkiego naraz. Status quo burzy się po kawałeczku, bo wysadzanie całości nie przejdzie. Zacznij od jednej metryki przy następnej funkcji i pokaż wynik.

### Jak mówić o spadku wskaźnika, żeby nie szukać winnych?

Testujemy hipotezy, a nie oceniamy ludzi. Gdy hipoteza powstała wspólnie, nikt nie obrywa osobiście.

### Czy do sprawdzenia efektu wystarczy Google Analytics?

Z wyznaczonymi celami pokaże, co się dzieje, ale nie dlaczego. Powód usłyszysz od użytkowników.

### Od czego zacząć przy małym budżecie na badania?

Od małego badania albo testu prototypu na kilku osobach. Przy bardzo małym budżecie na początek wystarczy konsultacja albo audyt.

## Źródła

### Teoria

- [John Cutler, „12 Signs You're Working in a Feature Factory”, 2016](https://cutle.fish/blog/12-signs-youre-working-in-a-feature-factory)
- [Marty Cagan, SVPG, „Product vs. Feature Teams”, 2019](https://www.svpg.com/product-vs-feature-teams/)

### Podcast „UX po Godzinach” ([program](https://open.spotify.com/show/1SOUA8UPfusGYKE1oj2YTC))

- Sezon 3, odcinek 12 (analityka produktowa, z Michałem Witkowskim)
- Sezon 3, odcinki 14 i 15 (z Aleksandrą Stańczuk, prowadził Szymon Trzepla)
- Sezon 3, odcinek 18 (wnioski z sezonu, z Szymonem Trzeplą)
- [Sezon 4, odcinek 7 (badania w bankach, z Janem Wardeckim)](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Badania-w-bankach-cz-2----Zachcanie-interesariuszy-do-bada--i-wykazywanie-wartoci-z-bada-e2rabod)
- [Sezon 4, odcinek 13 (dlaczego firmy boją się badań)](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Dlaczego-firmy-boj-si-bada----O-obawach-wrd-interesariuszy-i-jak-je-rozwizywa---Krzysztof-Miotk-e3bem9k)

### Z moich artykułów i projektów

- [Jak zaplanować badania UX](https://krzysztofmiotk.pl/artykul-jak-zaplanowac-badania-ux.html)
- [Czy badania UX się opłacają](https://krzysztofmiotk.pl/artykul-czy-badania-ux-sie-oplacaja.html)
- [Badania UX: co to jest](https://krzysztofmiotk.pl/artykul-badania-ux-co-to-jest.html)
- [mObywatel: testy przed wdrożeniem](https://krzysztofmiotk.pl/case-study-mobywatel-testy-uzytecznosci-przed-wdrozeniem.html)

