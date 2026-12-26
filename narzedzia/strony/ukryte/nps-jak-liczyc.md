Załóżmy, że wskaźnik NPS spadł z 40 na 30 i ktoś ma się z tego tłumaczyć. Najpierw sprawdź, czy przy Twojej liczbie ankiet to w ogóle jest zmiana. Margines błędu to tylko jeden z powodów, dla których jestem wobec NPS sceptyczny.

Mimo to NPS kusi prostotą: jedno pytanie, jedna liczba i łatwe porównanie w czasie. Michał Witkowski (analityk produktowy i psycholog, dziś współzałożyciel [ation] center), z którym rozmawiałem o analityce produktowej w naszym podcaście [UX po Godzinach](https://open.spotify.com/show/1SOUA8UPfusGYKE1oj2YTC) (sezon 3, odcinki 12 i 13), uważa, że ta prostota jest pozorna. Żeby to ocenić, trzeba najpierw wiedzieć, z czego ta liczba powstaje.

## Co to jest wskaźnik NPS?

**Wskaźnik NPS (Net Promoter Score) to odsetek promotorów minus odsetek krytyków, liczony z jednego pytania o chęć polecenia.**

Klient dostaje pytanie:

> „Na ile prawdopodobne jest, że polecisz nas znajomemu lub współpracownikowi?”

Odpowiada na skali od 0 do 10:

- promotorzy dają 9 albo 10 punktów,
- bierni (neutralni) dają 7 albo 8,
- krytycy dają od 0 do 6.

![Skala NPS od 0 do 10: oceny od 0 do 6 to krytycy, 7 i 8 to bierni, 9 i 10 to promotorzy. NPS to procent promotorów minus procent krytyków.](assets/tresc/nps-jak-liczyc/nr40-skala-nps.png)

Wynik mieści się w przedziale od -100 do +100 i nie jest procentem.

## Jak obliczyć NPS? Przykład

**Policz odsetek promotorów i odsetek krytyków wśród wszystkich odpowiedzi, a potem odejmij drugi od pierwszego.**

| Grupa (ocena) | Odpowiedzi | Odsetek |
|---|---|---|
| Promotorzy (9-10) | 100 | 50% |
| Bierni (7-8) | 60 | 30% |
| Krytycy (0-6) | 40 | 20% |
| Razem | 200 | 100% |

NPS to 50 minus 20, czyli 30. Biernych nie odejmujesz, ale liczysz ich w mianowniku.

## Skąd się wziął NPS i dlaczego wszyscy go mierzą?

**Z pomysłu, że jedna liczba wystarczy, żeby przewidzieć wzrost firmy.**

Frederick Reichheld opisał go w 2003 r. w artykule [„The One Number You Need to Grow”](https://hbr.org/2003/12/the-one-number-you-need-to-grow). Dziś NPS i Net Promoter to [zastrzeżone znaki](https://www.bain.com/consulting-services/customer-strategy-and-marketing/net-promoter-score-system/) firm Bain & Company i NICE Systems oraz Reichhelda. W 2021 r. Reichheld ze współautorami opisał nową wersję podejścia, „Net Promoter 3.0”, do której jeszcze wrócę.

Dlaczego mierzy go tyle firm? Według Witkowskiego jest prosty, był pierwszy, stał się standardem i modą, a w jednej firmie prosili o niego inwestorzy. To jeszcze nie dowód jakości.

## Dlaczego jestem sceptyczny wobec NPS?

**Bo liczba wygląda na prostą, a łatwo ją źle odczytać.**

Michał radzi z niej zrezygnować i poświęcił temu webinar Webmetric [„Dlaczego powinniście zrezygnować z metryki Net Promoter Score?”](https://www.youtube.com/watch?v=--WbJPcL7RE), który prowadził Wojciech Popiela. Główny zarzut Michała: żeby dobrze czytać NPS, trzeba myśleć rozkładami i przedziałami ufności, a samo „czytajcie ostrożnie” nie wystarczy.

Moje powody w dużej mierze pokrywają się z jego argumentami:

- przy małej próbie zmiana wyniku to często szum,
- jedna liczba nie mówi, jacy klienci się za nią kryją,
- pytanie dotyczy polecania, a czytamy je jak pytanie o zadowolenie,
- wynik da się ustawić, zwłaszcza gdy zależy od niego premia,
- widać tylko tych, którzy odpisali.

## Czy spadek NPS o 10 punktów coś znaczy?

**Przy 200 ankietach w każdym pomiarze spadek z 40 na 30 może być przypadkiem.**

Policzyłem margines błędu NPS dla rozkładu z przykładu (50% promotorów, 30% biernych, 20% krytyków), przy losowej próbie i 95-procentowym przedziale ufności. Przy 20 i 50 ankietach to tylko przybliżenie. [Nielsen Norman Group (NN/g)](https://www.nngroup.com/articles/nps-ux/) ostrzega też, że NPS zebrany po teście z 5 osobami raczej nic nie powie.

| Liczba ankiet | Margines błędu NPS 30 | Dwa pomiary muszą się różnić o |
|---|---|---|
| 20 | ±34 punkty | około 48 punktów |
| 50 | ±22 punkty | około 31 punktów |
| 100 | ±15 punktów | około 22 punktów |
| 200 | ±11 punktów | około 15 punktów |
| 400 | ±8 punktów | około 11 punktów |
| 1000 | ±5 punktów | około 7 punktów |

![Dwa pomiary NPS po 200 ankiet, 40 i 30, z przedziałami błędu ok. ±11 punktów, które w dużej części się pokrywają. Różnica 10 punktów jest mniejsza niż potrzebne ok. 15.](assets/tresc/nps-jak-liczyc/nr40-szum.png)

Różnica 10 punktów wychodzi poza margines dopiero od około 470 ankiet w każdym pomiarze. To próg dla różnicy, którą już widzisz w wynikach. **Gdyby prawdziwy NPS spadł o 10 punktów, taka próba wyłapałaby to tylko w połowie przypadków. Żeby wyłapać to w 8 na 10, potrzeba około 950 ankiet w każdym pomiarze.**

Żeby policzyć margines u siebie, użyj wzoru: 196 × √((P + K − (P − K)²) / n). P to udział promotorów, K to udział krytyków (jako ułamki), a n to liczba ankiet. Dla różnicy dwóch pomiarów weź √(m1² + m2²), gdzie m1 i m2 to ich marginesy.

## Dlaczego jedna liczba gubi obraz?

**Bo ten sam NPS mogą dać zupełnie różni klienci.**

| Promotorzy | Bierni | Krytycy | NPS |
|---|---|---|---|
| 30% | 70% | 0% | 30 |
| 65% | 0% | 35% | 30 |

W pierwszej firmie nie ma krytyków, ale większość nie jest przekonana do polecania. W drugiej ponad co trzeci klient jest krytykiem. Michał pokazuje to jeszcze ostrzej: NPS równy zero może oznaczać samych biernych albo po połowie promotorów i krytyków.

Podział na trzy grupy gubi też poprawę. Według [NN/g](https://www.nngroup.com/articles/nps-ux/) skok oceny z 2 na 5 to dużo, a w NPS nic się nie zmienia, bo klient dalej jest krytykiem.

Sam próg bywa mylący. Witkowski analizował ankiety z Polski i Niemiec, w których niektórzy dawali szóstkę i pisali, że produkt jest naprawdę spoko. W NPS to krytycy. Przy kilku rynkach dochodzą różnice kulturowe: w przykładach NN/g badani z Japonii i Korei Południowej dawali ujemny NPS nawet firmom, które lubili.

Samo patrzenie na skrajne oceny nie jest błędem. W [badaniu 93 firm z 18 branż](https://doi.org/10.1016/j.ijresmar.2015.02.004) takie podejście przewidywało utrzymanie klientów lepiej niż średnia z całej skali. Najlepiej wypadł jednak odsetek dwóch najwyższych ocen satysfakcji. Kłopot zaczyna się, gdy z trzech grup zostaje jedna liczba. Dlatego pokazuj cały rozkład.

## Czy NPS mierzy zadowolenie klienta?

**Nie. NPS pyta o chęć polecenia.**

W naszym podcaście (sezon 3, odcinek 10) mówiłem, że wiele osób bierze go za miarę satysfakcji, a tymczasem ktoś nie musi być niezadowolony, żeby nie polecać Twojego produktu. Michał porównuje NPS do młotka: świetny do wbijania gwoździ, ale nie do wszystkiego. Wskaźnik miał mierzyć potencjał poleceń, a zaczął służyć do oceny produktu, obsługi, a nawet pracownika.

Do mierzenia satysfakcji lepiej nadają się inne narzędzia. Ja wskazywałem Customer Satisfaction Index (CSI). Goście z Pracuj.pl mówili w tym odcinku, że mierzą nim zadowolenie z korzystania z różnych funkcji serwisu. Michał proponuje CSAT, czyli **krótkie pytanie o zadowolenie na skali mającej od 2 do 5 stopni, zaraz po konkretnym doświadczeniu**.

## Dlaczego nie rozliczać ludzi z NPS?

**Bo premia zależy wtedy od szczęścia, a wynik da się ustawić.**

- **Szczęście.** Według Witkowskiego pojedynczy pracownik zbiera zwykle 20-50 ankiet w miesiącu. Przy 20 ankietach i rozkładzie 50/30/20 margines to ±34 punkty, więc dwie równie dobre osoby mogą mieć zupełnie inne wyniki.
- **Ustawianie.** Michał opisuje kierowcę albo konsultanta, który prosi klienta wprost o 9 albo 10.

Zarówno ja, jak i Michał widzimy, że tym wynikiem ludzie manipulują. Potwierdza to sam twórca. W [streszczeniu „Net Promoter 3.0” w HBR](https://hbr.org/2021/11/net-promoter-3-0) czytamy, że NPS bywa „gamed and misused”, czyli manipulowany i źle używany. W [pełnym tekście](https://bain.com/insights/net-promoter-3-0) Reichheld i współautorzy piszą też, że gdy niedoświadczeni praktycy wiązali wynik z premiami pracowników pierwszej linii, ludzie bardziej dbali o oceny niż o to, jak lepiej obsłużyć klienta.

## Kto w ogóle odpowiada na ankietę NPS?

**Tylko ci, którzy chcieli odpisać. O pozostałych wynik nic nie mówi.**

Witkowski mówi, że w jego analizach klienci, którzy nie odpowiedzieli, częściej odchodzili i mniej płacili niż odpowiadający, nawet bardzo krytyczni. Dotyczy to każdej ankiety, nie tylko NPS. Margines z tabeli tego nie naprawi, bo obejmuje tylko losowość próby. **Dlatego obok wyniku pokazuj, jaki odsetek klientów odpowiedział.**

## Czy NPS przewiduje wzrost firmy?

**Badania nie dają jednej odpowiedzi.**

Reichheld w 2003 r. przekonywał, że pytanie o polecenie zwykle najlepiej zapowiada wzrost przychodów. W 2007 r. zespół Keininghama sprawdził to na [21 firmach i ponad 15 500 wywiadach](https://doi.org/10.1509/jmkg.71.3.039) z Norwegii. W branżach, które Reichheld stawiał za wzór, zespół nie potwierdził wyraźnej przewagi NPS nad innymi miarami. [Nowsze badanie](https://doi.org/10.1007/s11747-021-00790-2) siedmiu marek odzieży sportowej w USA uznaje sam pomysł NPS za rozsądny, a zarzuty wobec sposobu pomiaru za słuszne. Ze sprzedażą wiązał się w tym badaniu tylko NPS marki, liczony wśród wszystkich potencjalnych klientów. Liczony wśród obecnych klientów NPS sprzedaży nie przewidywał.

W 2021 r. Reichheld przyznał też, że niesprawdzone wyniki, które firmy same ogłaszały, na przykład inwestorom, podważały użyteczność wskaźnika. Zaproponował obok niego drugi: przychód od powracających klientów i z ich poleceń, liczony z danych księgowych.

## Kiedy NPS ma sens?

**Gdy chcesz wiedzieć, czy masz klientów, którzy chętnie Cię polecają.**

Przyznaje to nawet Witkowski: dużo ocen skrajnych, 9-10 albo 0-3, coś mówi. Przy 20 odpowiedziach widać jednak tylko bardzo duże rzeczy, które i tak zauważysz w każdej ankiecie. Według niego nawet firmie, która żyje z poleceń, lepiej posłuży pytanie, czy klient komuś ją polecił.

## Co mierzyć obok NPS albo zamiast niego?

**To, co naprawdę chcesz wiedzieć, i to, co klient faktycznie robi.**

- **Zadowolenie z konkretnego doświadczenia (CSAT)**, tuż po zakupie albo rozmowie.
- **Pytanie wprost.** Chcesz wiedzieć, czy problem został rozwiązany? Zapytaj właśnie o to.
- **Fakty o poleceniach:** ilu osobom klient polecił firmę w ostatnim kwartale. Sama odpowiedź na pytanie, czy kiedyś poleci, to tylko deklaracja.
- **Dane o zachowaniu:** powroty, rezygnacje, porzucone koszyki.
- **Rozmowy z klientami.** Pokazują, skąd się biorą liczby. Jan Wardecki (wtedy menedżer ds. service designu i innowacji w BNP Paribas) mówił w naszej rozmowie (sezon 4, odcinek 7), że z samego NPS trudno wydobyć doświadczenie użytkownika. Więcej w tekście [„Czy badania UX się opłacają?”](https://krzysztofmiotk.pl/artykul-czy-badania-ux-sie-oplacaja.html).

Jakie metody pasują do różnych etapów, rozpisuję w tekście o [badaniach w fazach produktu](https://krzysztofmiotk.pl/artykul-jakie-badania-w-fazie-produktu.html). Polecanie to tylko jedna z oznak lojalności. Jak ją zbadać, opisuję w tekście o [prawdziwej lojalności klientów](https://krzysztofmiotk.pl/artykul-jak-zbadac-lojalnosc-klientow.html).

A gdy NPS ma mierzyć całą strategię? Dr Aga Szóstek (projektantka strategiczna, autorka „The Umami Strategy”) proponowała inne miary. Posłuchasz jej w [naszym podcaście](https://open.spotify.com/show/1SOUA8UPfusGYKE1oj2YTC) (sezon 3, odcinek 6, prowadził Szymon Trzepla):

> „Nie chodzi o to, żebyśmy badali znowu konwersję albo NPS, tylko żeby zrobić metryki, które pozwalają zobaczyć, czy klienci zaczynają opowiadać o was historie, w których mówią o waszej wizji i o waszych wyróżnikach.”

## Co zrobić, gdy zarząd chce NPS?

**Pokaż NPS z kontekstem i nie wiąż go z premiami.**

Możesz usłyszeć: „Zarząd chce jednej liczby”. To częściowo dobry argument, bo NPS łatwo zebrać i śledzić.

1. Obok wyniku pokazuj rozkład trzech grup, liczbę ankiet i odsetek odpowiedzi.
2. Zanim zareagujesz na zmianę, sprawdź, czy wychodzi poza margines błędu.
3. Porównuj tylko pomiary zrobione tak samo, w tych samych grupach i w tym samym momencie.
4. Po ocenie zapytaj „dlaczego”, czytaj odpowiedzi w każdej grupie osobno i dopytuj w rozmowach z klientami.

## Najczęstsze pytania o wskaźnik NPS

### Jaki NPS jest dobry?

Nie ma jednej dobrej wartości dla wszystkich. Porównuj wynik ze swoimi wcześniejszymi, zbieranymi tą samą metodą.

### NPS relacyjny czy transakcyjny?

Relacyjny dotyczy całej relacji z marką i powtarza się go co jakiś czas. [Transakcyjny](https://www.qualtrics.com/experience-management/customer/transactional-vs-relational-nps/) pyta po konkretnym zdarzeniu, na przykład po zakupie. Tych wyników nie porównuj, bo dotyczą czego innego.

### Czy wysoki NPS oznacza lojalnych klientów?

Niekoniecznie. Deklaracja polecenia to tylko jedna z oznak lojalności. Widać ją też w tym, co klienci robią.

### Czy NPS może być ujemny?

Tak. Gdy krytyków jest więcej niż promotorów, wynik spada poniżej zera. Najniżej może wynieść -100.

## Źródła

**Webinar i podcast**

- [„Dlaczego powinniście zrezygnować z metryki Net Promoter Score?”, Wojciech Popiela i Michał Witkowski, Webmetric 2022](https://www.youtube.com/watch?v=--WbJPcL7RE)
- „Analityka produktowa - Jak to robić dobrze?”, [cz. 1](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Analityka-produktowa---Jak-to-robi-dobrze--cz-1--Micha-Witkowski-e21d975) i [cz. 2](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Analityka-produktowa---Jak-to-robi-dobrze--cz-2--Micha-Witkowski-e21tt9p), „UX po Godzinach”, sezon 3, odcinki 12 i 13 (z Michałem Witkowskim)
- [„Więcej niż Strategia Umami, czyli UX w biznesie”, cz. 1](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Wicej-ni-Strategia-Umami--czyli-UX-w-biznesie-cz-1--Dr--Aga-Szstek-e1ndi5f), „UX po Godzinach”, sezon 3, odcinek 6 (dr Aga Szóstek, prowadzi Szymon Trzepla)
- [„Product Discovery w Pracuj.pl”](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Product-Discovery-w-Pracuj-pl--Monika-Seroka-i-Piotr-Kowalski-e1ubtf3), „UX po Godzinach”, sezon 3, odcinek 10 (na końcu zagadka o NPS i CSI)
- [„Badania w bankach”, cz. 2](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Badania-w-bankach-cz-2----Zachcanie-interesariuszy-do-bada--i-wykazywanie-wartoci-z-bada-e2rabod), „UX po Godzinach”, sezon 4, odcinek 7 (rozmowa z Janem Wardeckim)

**Badania i teoria**

- [Reichheld, „The One Number You Need to Grow”, HBR 2003](https://hbr.org/2003/12/the-one-number-you-need-to-grow)
- [Reichheld i współautorzy, „Net Promoter 3.0”, HBR 2021](https://hbr.org/2021/11/net-promoter-3-0) ([pełny tekst na stronie Bain](https://bain.com/insights/net-promoter-3-0))
- [Bain & Company o Net Promoter Score](https://www.bain.com/consulting-services/customer-strategy-and-marketing/net-promoter-score-system/)
- [Keiningham i in., Journal of Marketing 2007](https://doi.org/10.1509/jmkg.71.3.039)
- [de Haan i in., International Journal of Research in Marketing 2015](https://doi.org/10.1016/j.ijresmar.2015.02.004)
- [Baehre i in., Journal of the Academy of Marketing Science 2021](https://doi.org/10.1007/s11747-021-00790-2)
- [NN/g: Net Promoter Score w badaniach UX](https://www.nngroup.com/articles/nps-ux/)
- [Qualtrics: NPS transakcyjny a relacyjny](https://www.qualtrics.com/experience-management/customer/transactional-vs-relational-nps/)
