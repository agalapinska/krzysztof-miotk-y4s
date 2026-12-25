Klienci pewnego sklepu zaczęli masowo prosić w mailach o płatność za pobraniem, choć sklep miał ją przez cały czas. Dlaczego jej nie widzieli, pokazały nagrania z wizyt na stronie. Kiedy takie dane wystarczą, a kiedy powód zna tylko klient?

Znam firmy, które zarabiają od lat, a Google Analytics mają tylko podłączony. Dane się zbierają i nikt do nich nie zagląda. Michał Witkowski (analityk danych i konsultant) powiedział mi w podcaście „UX po Godzinach” (sezon 3, odcinek 12), że lepiej wtedy nie mieć Google Analytics wcale:

> „Złudzenie, że posiadasz wiedzę, jest gorsze niż świadomość, że tej wiedzy nie posiadasz.”

Załóżmy jednak, że zaglądasz do danych. Widzisz, że klienci wychodzą z koszyka, więc wiesz, gdzie ich tracisz. A czy wiesz też dlaczego? To zależy od tego, gdzie leży przyczyna.

## Czy Google Analytics i Clarity wystarczą, żeby zrozumieć klientów?

**Wystarczą, gdy przyczyna jest na ekranie i widać ją na nagraniu: opcja jest schowana, przycisk nie reaguje, formularz nie działa. Gdy przyczyna jest w głowie klienta, który się boi, nie ufa albo czegoś nie wie, trzeba go zapytać.** Od czego zacząć, pokazuje schemat:

![Schemat: gdzie jest przyczyna? Klienci odchodzą bez zakupu, Google Analytics pokazuje, na którym kroku. Obejrzyj nagrania i mapy: czy widać, co ich zatrzymało? Tak: przyczyna jest na ekranie, np. przycisk, który nie reaguje, schowana opcja, formularz, który nie działa. Popraw stronę i porównaj wyniki. Bez zmian? Zapytaj klientów. Nie: przejdź zakup do końca i sprawdź ruch z reklam. Płatność nie działa albo nikt nie ogląda strony? Popraw to najpierw. Wszystko działa: przyczyna jest w głowie klienta, np. obawa przed zwrotem, brak zaufania, niewiedza. Zapytaj klientów.](assets/tresc/analityka-czy-rozmowy/nr20-gdzie-jest-przyczyna.png)

Zanim kogoś zapytasz, sprawdź jeszcze dwie rzeczy. Płatność w okienku innej firmy może nie działać, a Clarity [takich okienek nie nagrywa](https://learn.microsoft.com/en-us/clarity/faq), więc przejdź zakup samodzielnie do końca. Potem zobacz, skąd przychodzą osoby, które nie kupują. Reklama potrafi otworzyć stronę, której nikt nie ogląda (przykład niżej).

Google Analytics (GA4) liczy wizyty i pokazuje, na którym kroku klienci odpadają. Microsoft Clarity nagrywa, co robią na stronie, a kliknięcia i przewijanie sumuje na mapach. W rozmowie klient mówi, jak pamięta tę wizytę. To trzy spojrzenia na to samo wyjście ze sklepu:

| | Google Analytics (GA4) | Microsoft Clarity | Rozmowa z klientem |
|---|---|---|---|
| Na jakie pytanie odpowiada | Ilu klientów odpada i na którym kroku? | Co ich zatrzymało na ekranie? | Dlaczego odeszli, choć wszystko działało? |
| Co dostajesz | liczby: wizyty, źródła ruchu, kolejne kroki zakupu | nagrania wizyt, mapy kliknięć i przewijania | powody, obawy i słowa, którymi klienci o nich mówią |
| Kogo obejmuje | osoby, które zgodziły się na pomiar | także osoby bez zgody, ale każdą ich odsłonę liczy jako osobną wizytę | osoby, które zaprosisz, także klientów konkurencji |
| Czego nie zobaczysz | jak wyglądała wizyta | o czym klient wtedy myślał | ilu klientów to dotyczy |
| Ile kosztuje i trwa (stan na grudzień 2026) | za darmo | za darmo, dane po co najmniej 2 tygodniach | małe badanie, 5 osób, które łatwo znaleźć: od 20 tys. zł netto, do 2 tygodni; typowe, 24 osoby: od 40 tys. zł netto, 2-4 tygodnie |

Dobrym przykładem tej różnicy są porzucone koszyki. Z danych wiadomo, że kupujący porzucają średnio 7 na 10. W USA 42% kupujących porzuciło koszyk, bo tylko się rozglądało, a pozostałych najczęściej zniechęcały dodatkowe koszty. Te powody znamy dlatego, że [ktoś ich zapytał](https://baymard.com/blog/cart-abandonment-rate).

## Czy analityka powie, czego chcą klienci?

**Sama nie powie, choć Google zapowiadał, że tak.** W listopadzie 2005 r., gdy uruchamiał Google Analytics, napisał, że takie usługi dają firmom [dokładną informację o tym, czego chcą klienci](https://googleblog.blogspot.com/2005/11/circle-of-analytics.html). Dziś pomoc Google Analytics radzi ostrożniej: jeżeli przyczyny porzuceń nie są oczywiste, [przeprowadź testy łatwości obsługi](https://support.google.com/analytics/answer/12216232?hl=pl), czyli testy użyteczności.

Podobnie w 2007 r. radził Avinash Kaushik (autor książek o analityce internetowej, później w Google). Wiceprezeska dużej firmy zapytała go, które narzędzie analityczne wybrać. Zbliżał się najlepszy sezon, a firma nie mierzyła na stronie niczego poza przychodem. Odpowiedział, że żadnego narzędzia, bo [szybciej będzie zapytać klientów](https://www.kaushik.net/avinash/the-three-greatest-survey-questions-ever/). Zaproponował krótką ankietę na stronie:

1. Po co dziś do nas przychodzisz?
2. Czy udało Ci się to załatwić?
3. Jeżeli nie, to dlaczego?

Analityka też miała ruszyć, tylko później. Kliknięciom, tłumaczył Kaushik, często brakuje kontekstu, więc każdy uzupełnia go własnymi opiniami. **„Klienci wychodzą z koszyka” mówią dane, a „bo jest za drogo” dopisujesz już Ty.**

Do danych i tak trzeba zajrzeć, bo szybko pokazują, gdzie szukać.

## Co pokaże Google Analytics?

**Ilu klientów odpada, na którym kroku i skąd przyszli.** W audycie biorę z Google Analytics trzy rzeczy: kolejne kroki zakupu, porzucenia koszyka i udział telefonów. Wszystkie są w raporcie [„Ścieżka do zakupu”](https://support.google.com/analytics/answer/13128171?hl=pl), który od razu dzieli wynik na telefony i komputery. Gdy większość wizyt jest z telefonu, całą ścieżkę sprawdzam najpierw na telefonie. Źródła ruchu pokazuje osobny raport, [„Pozyskiwanie ruchu”](https://support.google.com/analytics/answer/12923437?hl=pl).

Firmom z początku tekstu samo podłączenie nie wystarczy. Dodanie do koszyka i zakup zwykle trzeba najpierw ustawić jako zdarzenia, bo Google Analytics [sam ich nie zbiera](https://support.google.com/analytics/answer/12200568?hl=pl).

[W audytach sięgam po to narzędzie najrzadziej](https://krzysztofmiotk.pl/artykul-audyt-ux-czlowiek-czy-ai.html), bo więcej mówią mi nagrania i mapy. Poza tym w raportach łatwo się zgubić. Jen Cardello z Nielsen Norman Group ostrzegała w 2013 r. przed [czarną dziurą „ciekawych” danych](https://www.nngroup.com/articles/analytics-user-experience/), z których nic nie wynika. Dlatego najpierw zapisz pytanie, np. „na którym kroku tracimy najwięcej osób?”, a dopiero potem otwórz raport. Jak je ułożyć, opisałem w tekście o [celach i pytaniach badawczych](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html).

Znasz już krok, na którym tracisz najwięcej osób. Teraz możesz podejrzeć, co się tam dzieje.

## Co pokaże Clarity?

**Co klienci robią, zanim odejdą: w co klikają, jak daleko przewijają i gdzie się złoszczą.** Nagranie pokazuje jedną wizytę, a mapy sumują ich wiele. Do tego Clarity samo oznacza [sygnały frustracji](https://learn.microsoft.com/en-us/clarity/insights/semantic-metrics):

- **Rage clicks** to kilka szybkich kliknięć w to samo miejsce, np. w krzyżyk, w który nie da się trafić palcem.
- **Dead clicks** to kliknięcia, po których nic się nie dzieje, np. w zdjęcie, które wygląda jak przycisk.

Nagrań mogą być tysiące, więc zacznij od [filtrów](https://learn.microsoft.com/en-us/clarity/filters/clarity-filters): wybierz telefon i stronę, z której klienci wychodzą. Jeżeli pop-up zasłania tam menu i wyszukiwarkę, założę się, że zobaczysz osoby, które go nie zamykają i przewijają dalej. Dopiero potem dołóż filtr rage clicks.

Nagrania wyjaśniły też zagadkę z początku tekstu. Tamten sklep korzystał z CUX, narzędzia, które tak jak Clarity nagrywa wizyty. Tę historię opowiedziała w naszym podcaście (sezon 1, odcinek 5) Paulina Walkowiak (CEO i współzałożycielka CUX). Po zmianie kolejności sposobów dostawy płatność za pobraniem zniknęła z pierwszego miejsca, a dalszych nikt nie sprawdzał.

Z maili wynikało, czego klienci chcą, a z nagrań, dlaczego tego nie widzą. **Przyczyna była na ekranie, więc nikogo nie trzeba było o nią pytać.** Takie nagrania pokażą Ci też, czy możesz wierzyć liczbom.

## Kiedy liczby z analityki mylą?

Gdy zawodzi źródło ruchu albo sam pomiar, a nie strona. Dwa przykłady:

- **Strona, której nikt nie widział.** W [T-Mobile](https://cux.io/blog/how-to-monitor-a-campaign-with-cux-t-mobile-case/) (opis z 2020 r.) ruch od jednego partnera reklamowego prawie nie przynosił sprzedaży, choć kliknięcia i czas wizyt się zgadzały. Firma obejrzała nagrania: partner otwierał stronę w tle, więc klienci nic o niej nie wiedzieli. T-Mobile od razu przestał za to płacić.
- **Wykres, na którym odchodzą wszyscy.** Clarity też pokazuje kroki zakupu, ale bez zgody na cookies liczy każdą odsłonę jako osobną wizytę. Wtedy [na każdym kroku odpadają wszyscy](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent). Sprawdź więc, czy sklep przekazuje Clarity tę zgodę.

**Zanim uznasz liczbę za dobrą albo złą, obejrzyj kilka wizyt, z których powstała.** Gdy liczby są prawdziwe, a klienci nadal nie kupują, zostaje rozmowa.

## Kiedy trzeba zapytać klientów?

Gdy na nagraniu wszystko działa, a klient wychodzi. Widać wtedy, że przewija, wraca do zdjęć i zamyka kartę. **Nie widać, nad czym się zastanawiał.** Nawet Paulina, która sprzedaje takie narzędzie, przyznaje, że w końcu trzeba zapytać. Jej zdaniem w kryzysie analityka daje szybką odpowiedź, ale wywiadów nie zastąpi:

> „Zawsze jesteśmy w stanie dojść do takiego momentu, kiedy trzeba zadać pytania.”

Najgłośniejszy przykład [opisał w 2009 r. Jared Spool](https://articles.centercentre.com/three_hund_million_button/) (amerykański badacz użyteczności). Duży sklep internetowy prosił przed płatnością o zalogowanie się albo założenie konta. Zespół nawet nie wiedział, że to problem. Wyszło to dopiero w testach, czyli wtedy, gdy ktoś patrzył, jak ludzie kupują, i słuchał, co mówią. Jedna z osób powiedziała:

> „Nie jestem tu po to, żeby wchodzić w związek. Chcę tylko coś kupić.”

W bazie sklepu został ślad tego problemu. O przypomnienie hasła prosiło ok. 160 tys. osób dziennie, a trzy czwarte z nich nie kończyło już zakupu. Sklep zamienił przycisk „Zarejestruj się” na „Kontynuuj”, dopisał, że konto nie jest potrzebne, i kupujących było o 45% więcej. **Ślad był w danych, ale powód ujawniły dopiero testy.** W moim projekcie dla [XTB](https://krzysztofmiotk.pl/artykul-xtb-optymalizacja-sciezek.html) dane też pokazały, gdzie użytkownicy się zatrzymują, a powody wyjaśniły wywiady i testy.

Podobnie było u marki premium z meblami. Najpierw zrobiłem audyt i każdą obserwację sprawdziłem w mapach kliknięć i przewijania. Tak znalazłem miejsca, w których strona sama zniechęcała do zakupu. Firma zaczęła od krytycznych i po poprawkach więcej osób przechodziło z karty produktu do koszyka.

Audyt nie wyjaśnił jednak, dlaczego ludzie częściej wybierają tańsze i słabsze produkty konkurencji. Powiedzieli to dopiero kupujący w 24 rozmowach, które przeprowadził zespół pod moim kierunkiem. Główną barierą nie była cena. Bali się, że mebel nie będzie pasował, a zwrot okaże się koszmarem:

> „Czy by mi się chciało potem bawić ze zwracaniem […] bo to jednak dużo fatygi z meblami.”

Marka miała na to odpowiedź: test w domu, jasne zasady zwrotu i długą gwarancję. Tyle że kupujący o tym nie wiedzieli. Firma przebudowała więc reklamy wokół tych obaw i konwersja z reklamy na kartę produktu wzrosła o blisko 40% ([case study marki premium](https://krzysztofmiotk.pl/case-study-marka-premium-meble-audyt-ux-i-badania.html)). Każde źródło wiedzy dało inną poprawkę:

![Grafika: jeden sklep, dwa źródła wiedzy. Audyt i mapy kliknięć pokazały, co się dzieje na ekranie: miejsca, w których strona sama zniechęcała do zakupu. Po poprawkach więcej osób przechodziło z karty produktu do koszyka. Rozmowy pokazały, co klient ma w głowie: „Czy by mi się chciało potem bawić ze zwracaniem […] bo to jednak dużo fatygi z meblami.” Po zmianie reklam konwersja z reklamy na kartę produktu była wyższa o blisko 40%. Przykład: marka premium z meblami, audyt UX i 24 wywiady.](assets/tresc/analityka-czy-rozmowy/nr20-dwa-zrodla.png)

### O co zapytać klientów?

Zanim kogoś zaprosisz, **przeczytaj to, co klienci już napisali.** Opinie z maili i od sprzedawców zwykle „przeciekają między palcami”, jak mówi Paulina.

Potem w rozmowie odtwórz całą drogę do zakupu, od pierwszej myśli po dostawę, i przejdź z klientem przez swoją stronę. Trzy pytania na początek:

- „Proszę opowiedzieć o ostatnim zakupie [np. mebli]. Od czego się zaczęło?”
- „Co zadecydowało o zakupie właśnie w tym sklepie?”
- „Zatrzymaliśmy się przy dostawie. O czym Pan(-i) teraz myśli?”

To tylko wycinek. Więcej pytań znajdziesz w tekście [Jak zbadać lojalność klientów](https://krzysztofmiotk.pl/artykul-jak-zbadac-lojalnosc-klientow.html). Przy rozmowach pilnuj dwóch rzeczy:

- **Pytaj o to, co klient już zrobił, i sprawdź to w danych.** Ludzie słabo przewidują, co zrobią, a o tym, co zrobili, mówią tyle, ile [zapamiętali](https://www.nngroup.com/articles/first-rule-of-usability-dont-listen-to-users/).
- **Zaproś też klientów konkurencji.** Jeżeli nigdy nie byli na Twojej stronie, w analityce ich nie ma.

## Podsumowanie: co zobaczysz w danych, a o co zapytasz

Najpierw ustal, na którym kroku klienci odpadają, i obejrzyj nagrania z tego miejsca. Gdy nic na nich nie znajdziesz, przejdź zakup do końca i sprawdź ruch z reklam, a dopiero potem pytaj:

| Co widzisz | Gdzie szukać przyczyny | Co zrobić |
|---|---|---|
| Kliknięcia w element, który nie reaguje | na ekranie | poprawić i sprawdzić, czy zniknęły |
| Maile z prośbą o coś, co na stronie jest | na ekranie | sprawdzić na nagraniach, w którym miejscu klienci tego nie zauważają |
| Wiele osób nie dochodzi do przycisku zakupu | nie wiadomo: przycisk jest za nisko albo coś zniechęca wyżej | obejrzeć te nagrania, zmienić jedną rzecz, porównać wyniki |
| Klienci znikają dopiero przy płatności | w okienku, którego nagranie nie pokazuje | przejść zakup samodzielnie do końca |
| Dużo wejść z reklamy, prawie zero zamówień | w samym ruchu | sprawdzić, czy ktoś ogląda stronę |
| Klienci kilka razy wracają do produktu i nie kupują | w głowie klienta | zapytać, jak wybierają i z czym porównują |
| Klienci kupują słabszy produkt konkurencji | w głowie klienta | porozmawiać z klientami konkurencji |

Od przyczyn z ekranu zaczynam w każdym [audycie UX](https://krzysztofmiotk.pl/audyt-ux.html). Gdy zostaje pytanie „dlaczego?”, planujemy [badania z klientami](https://krzysztofmiotk.pl/badania-ux.html).

## Najczęstsze pytania o Google Analytics i Clarity

### Google Analytics czy Clarity: co wybrać?

Oba, bo odpowiadają na różne pytania. Google Analytics mówi mi w audycie, na którym kroku klienci odpadają, a Clarity pokazuje, co się tam dzieje.

### Czy Google Analytics i Clarity są darmowe?

Tak, a Clarity według Microsoftu [zostanie darmowe na zawsze](https://learn.microsoft.com/en-us/clarity/faq). Nagrania przechowuje 30 dni. Te ważne oznacz jako ulubione, a zostaną do 9 miesięcy.

### Ile danych zebrać, zanim coś z nich wyczytasz?

Co najmniej 2 tygodnie. Tyle [czekam z audytem](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html), gdy sklep dopiero instaluje Clarity.

### Czy wysoki współczynnik odrzuceń to zły znak?

Nie zawsze. W GA4 to odsetek wizyt [bez zaangażowania](https://support.google.com/analytics/answer/12195621?hl=pl), czyli krótszych niż 10 sekund, z jedną odsłoną i bez kluczowego zdarzenia, np. zakupu. Klient, który wszedł tylko po numer telefonu, też się do niego wlicza, a dostał to, po co przyszedł.

### Czy w tych narzędziach widać wszystkich klientów?

Nie. Google Analytics pokazuje osoby, które zgodziły się na pomiar, a resztę [najwyżej szacuje](https://support.google.com/analytics/answer/11161109?hl=pl). Od 31 października 2025 r. sklep musi też [przekazać Clarity zgodę na cookies](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management) od osób z Unii Europejskiej. Bez niej nagrania mogą być niepełne. Kto nigdy nie wszedł na Twoją stronę, nie pojawi się w żadnym z tych narzędzi.

### Z iloma klientami porozmawiać?

Zwykle wystarcza 15-30 osób. U mnie to najczęściej ok. 24, bo badam kilka grup klientów. O planowaniu takich rozmów piszę w tekście [Jak zaplanować badania UX](https://krzysztofmiotk.pl/artykul-jak-zaplanowac-badania-ux.html).

## Źródła

### Historia i badania

- B. Crosby, [„The circle of analytics”](https://googleblog.blogspot.com/2005/11/circle-of-analytics.html), oficjalny blog Google, 14.11.2005. Zapowiedź Google Analytics.
- A. Kaushik, [„The Three Greatest Survey Questions Ever”](https://www.kaushik.net/avinash/the-three-greatest-survey-questions-ever/), Occam's Razor, 10.04.2007. Trzy pytania zamiast narzędzia.
- J. M. Spool, [„The $300 Million Button”](https://articles.centercentre.com/three_hund_million_button/), 14.01.2009. Sklep, który wymagał konta przed zakupem.
- J. Cardello, [„Three Uses for Analytics in User-Experience Practice”](https://www.nngroup.com/articles/analytics-user-experience/), Nielsen Norman Group, 2013.
- J. Nielsen, [„First Rule of Usability? Don't Listen to Users”](https://www.nngroup.com/articles/first-rule-of-usability-dont-listen-to-users/), Nielsen Norman Group, 2001.
- Baymard Institute, [„Cart Abandonment Rate: 50 Statistics”](https://baymard.com/blog/cart-abandonment-rate). Średnia z 50 badań z lat 2006-2025 i ankieta o powodach porzuceń w USA, aktualizacja 28.10.2026.

### Dokumentacja narzędzi (stan na grudzień 2026)

- Google Analytics: [ścieżka do zakupu](https://support.google.com/analytics/answer/13128171?hl=pl), [pozyskiwanie ruchu](https://support.google.com/analytics/answer/12923437?hl=pl), [zdarzenia e-commerce](https://support.google.com/analytics/answer/12200568?hl=pl), [porzucenia na ścieżce](https://support.google.com/analytics/answer/12216232?hl=pl), [współczynnik odrzuceń](https://support.google.com/analytics/answer/12195621?hl=pl), [osoby bez zgody na pomiar](https://support.google.com/analytics/answer/11161109?hl=pl).
- Microsoft Clarity: [cena, nagrania i ograniczenia](https://learn.microsoft.com/en-us/clarity/faq), [sygnały frustracji](https://learn.microsoft.com/en-us/clarity/insights/semantic-metrics), [filtry](https://learn.microsoft.com/en-us/clarity/filters/clarity-filters), [zgoda użytkownika](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management), [pomiar bez zgody](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent).
- P. Walkowiak, [opis kampanii T-Mobile](https://cux.io/blog/how-to-monitor-a-campaign-with-cux-t-mobile-case/), blog CUX, 25.02.2020.

### Podcast „UX po Godzinach”

- [„Analityka produktowa - Jak to robić dobrze? cz. 1”](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Analityka-produktowa---Jak-to-robi-dobrze--cz-1--Micha-Witkowski-e21d975), z Michałem Witkowskim, sezon 3, odcinek 12, 31.03.2023. Analytics, do którego nikt nie zagląda: min. 22-24.
- [„Czy analityka może zastąpić badania twarzą w twarz?”](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Czy-analityka-moe-zastpi-badania-twarz-w-twarz---Paulina-Walkowiak-eclqbj), z Pauliną Walkowiak, prowadził Szymon Trzepla, sezon 1, odcinek 5, 12.04.2020. Maile, które przeciekają między palcami: min. 34-35. Kiedy trzeba zadać pytania: min. 40-41. T-Mobile: min. 43-45. Płatność za pobraniem: min. 45-47.

### Case studies i artykuły

- [Marka premium z meblami: audyt UX i 24 wywiady z kupującymi](https://krzysztofmiotk.pl/case-study-marka-premium-meble-audyt-ux-i-badania.html).
- [Optymalizacja krytycznych ścieżek w XTB](https://krzysztofmiotk.pl/artykul-xtb-optymalizacja-sciezek.html), [Audyt UX: człowiek czy AI](https://krzysztofmiotk.pl/artykul-audyt-ux-czlowiek-czy-ai.html), [Ile kosztuje audyt UX](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html), [Cel badawczy, pytania badawcze i hipotezy](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html), [Jak zbadać lojalność klientów](https://krzysztofmiotk.pl/artykul-jak-zbadac-lojalnosc-klientow.html), [Jak zaplanować badania UX](https://krzysztofmiotk.pl/artykul-jak-zaplanowac-badania-ux.html).

