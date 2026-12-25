Bank ma pieniądze na badania, a mimo to ich wpływ bywa mniejszy niż w startupie. Skąd się to bierze i co można z tym zrobić?

Z agencji do banku przechodziłem z myślą, że na badania nie będzie tam limitów. Później było starcie z rzeczywistością. O tym, jak ona wygląda, rozmawiałem w moim podcaście „UX po Godzinach” (sezon 4, odcinki 6 i 7) z Janem Wardeckim (w czasie nagrania menedżer ds. service designu i innowacji w BNP Paribas). Dokładam przykład z własnych [badań UX](https://krzysztofmiotk.pl/badania-ux.html).

## Czym różnią się badania UX w banku od badań w startupie?

**W banku badanie przechodzi więcej akceptacji, bank mocniej pilnuje ryzyka, a wnioski dłużej czekają na wdrożenie.**

Jan porównał startup do motorówki, a bank do tankowca:

> „Te duże organizacje są tymi tankowcami. Muszą bacznie patrzeć na ryzyko.”

Startup walczy o przetrwanie, więc chce szybko sprawdzić pomysł. Ma też krótszą drogę komunikacji i mniej etapów zatwierdzania. W banku dochodzą regulacje, podpisywanie dokumentów, ograniczone zasoby, sprinty i matrycowa struktura. A wnioski muszą jeszcze trafić na backlog i doczekać się wdrożenia.

Startup i bank zestawiłem na grafice:

![Grafika: badania UX w startupie (motorówka) i w banku (tankowiec). Startup ma krótszą drogę komunikacji i mniej etapów zatwierdzania. Bank pilnuje ryzyka, a wnioski czekają na backlog i wdrożenie.](assets/tresc/badania-ux-w-banku/nr37-startup-kontra-bank.png)

„Przecież bank ma pieniądze.” Częściowo masz rację: badania dzieją się tam cały czas. I przez to pojedyncze badanie bywa mniej widoczne. Gdy firma bada rzadko i w końcu wyłoży na to pieniądze, jej wyniki potrafią szybciej dojść do osób decyzyjnych niż w banku. A produktów i etapów, przez które przechodzi klient, jest tam tyle, że i tak nie da się przebadać wszystkiego.

## Od czego zacząć, gdy nie da się przebadać wszystkiego?

**Od miejsc, gdzie potrzeba jest większa i gdzie badanie może mieć większy wpływ.**

Pomaga w tym podział, który stosuję zarówno ja, jak i Jan: badania operacyjne (np. małe testy w sprincie) i strategiczne, przed decyzją o nowym produkcie albo funkcji. Według Jana te drugie mają największy wpływ. O rozłożeniu obu w czasie piszę w tekście [plan badań UX na rok](https://krzysztofmiotk.pl/artykul-plan-badan-ux-na-rok.html).

## Jakie przepisy wpływają na badania w banku?

**Przede wszystkim tajemnica bankowa i RODO, dlatego sposób badania ustal jeszcze przed rekrutacją.**

- **Tajemnica bankowa.** [Art. 104 Prawa bankowego](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19971400939) obejmuje informacje o czynnościach bankowych, także te z negocjacji i realizacji umowy. Klient może na piśmie albo elektronicznie upoważnić bank do przekazania wskazanej osobie określonych informacji. Ustawa przewiduje też inne wyjątki.
- **RODO.** Na dane uczestników i nagrania potrzebujesz podstawy prawnej, np. zgody ([art. 6](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=pl)). Zgodę można w każdej chwili wycofać (art. 7).

Stan na grudzień 2026 r. To nie jest porada prawna, więc plan skonsultuj z prawnikiem i inspektorem ochrony danych swojego banku.

Badanie zatwierdza product owner danej części produktu, a czas zależy od banku. Jeden z banków, z którymi współpracuję, potrafi w tydzień wprowadzić najważniejsze poprawki, ale potrzebny jest do tego dobry product owner.

## Badać na makiecie czy na produkcji?

**Nową funkcję sprawdzisz na makiecie, a istniejący proces czasem trzeba zbadać w prawdziwej aplikacji.**

Gdy testujemy makietę aplikacji bankowej, wprowadzenie w scenariuszu układam tak (to jego wycinek):

- badanie odbywa się na testowej wersji, więc nic, co respondent kliknie, nie wpłynie na jego życie,
- respondent nie podaje swoich danych,
- badanie jest poufne, a nagrania ekranu i wypowiedzi służą tylko do badań,
- o podpisanie umowy prosimy najlepiej jeszcze przed spotkaniem.

Cały wzór znajdziesz w tekście [scenariusz badania UX](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html).

W prototypach dane są fikcyjne. Badanie na produkcji robimy na naszej aplikacji, czyli aplikacji moderatora, z naszymi prawdziwymi danymi.

Inaczej było przy [ubezpieczeniu samochodu w aplikacji banku](https://krzysztofmiotk.pl/case-study-ubezpieczenie-w-aplikacji-banku.html). Ubezpieczenie należy i do banku, i do towarzystwa ubezpieczeniowego, więc zapadła decyzja o badaniu na produkcji. Przy prawdziwej aplikacji rekrutacja idzie trudniej, a uczestnicy są ostrożniejsi. Aplikacja bankowa nie pozwala udostępnić ekranu, więc zamiast badania zdalnego zrobiliśmy sesje w wynajętej fokusowni. Główne błędy bank dostał w quick reporcie jeszcze w trakcie analizy. Najważniejsze poprawki wprowadził przed raportem końcowym i konwersja wzrosła jeszcze w trakcie projektu.

Jan zwraca uwagę, że testy A/B na produkcji są w bankowości dużym wyzwaniem, a łatwiej o nie przy mniej regulowanym produkcie.

## Kogo zaprosić do badania aplikacji bankowej?

**Klientów swojego banku i klientów konkurencji.**

W scenariuszu pytam, w jakich bankach respondent ma konto i jakie ma produkty, więc wiem, z czym porównuje testowaną aplikację. Klient banku i klient konkurencji dostają osobne warianty zadań. Nie zakładaj też, że wyniki z innego banku przełożą się na Twój. Badałem tę samą tematykę dla kilku banków i czasem wyniki wychodziły ciut inne, bo klienci różnych banków zwracają uwagę na co innego albo bank ma inną grupę priorytetową. Więcej o tym w tekście [audyt UX czy testy z użytkownikami](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html).

Klientów banku rekrutujemy sami: screenerem przez social media.

## Jak sprawić, żeby wnioski trafiły do wdrożenia?

**Zaproś zespół na warsztat, na którym wnioski trafiają na backlog.**

Jan radzi tak: **„pomóżmy product ownerowi po prostu zbudować backlog z tego, spriorytetyzować”**. A o oczekiwaniu, że z badań musi być zysk, mówiłem w 7. odcinku 4. sezonu:

> „Wiele osób myśli, że z badań musi być zysk, a to tak nie działa. Badania są przede wszystkim po to, żeby zmniejszyć ryzyko.”

Pełniejszy rachunek opisuję w tekście [czy badania UX się opłacają](https://krzysztofmiotk.pl/artykul-czy-badania-ux-sie-oplacaja.html).

Żeby zespół wziął wnioski na backlog, musi ufać badaczowi, a pomaga w tym znajomość banku. [Gdybym jako product manager banku usłyszał od badacza pytanie na poziomie „czym jest ROR”](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html), odpuściłbym tego badacza. Bywa też, że inne działy widzą w UX konkurencję. Tak było w banku, w którym pracowałem, w pierwszym roku działu UX: trzeba było pokazać, że kompetencje się zazębiają, i dowozić rzeczy razem.

## Najczęstsze pytania o badania UX w banku

### Czy badania UX w banku trwają dłużej niż w startupie?

Zwykle tak: przed badaniem dochodzą akceptacje, a po nim wnioski dłużej czekają na wdrożenie.

### Ile może trwać badanie aplikacji bankowej?

W projekcie ubezpieczenia samochodu od benchmarku do warsztatów minęły niecałe dwa miesiące, a główne błędy bank dostał jeszcze w trakcie analizy.

### Kogo wykluczyć z próby w badaniu dla banku?

W projekcie ubezpieczeniowym w banku wykluczyliśmy osoby pracujące w UX, IT, badaniach, ubezpieczeniach i bankowości.

### Czy badanie aplikacji bankowej można zrobić zdalnie?

Zależy, na czym testujesz. Makietę można zdalnie, ale prawdziwa aplikacja bankowa blokuje udostępnianie ekranu, więc wtedy spotykacie się na miejscu.

## Źródła

**Przepisy**
- [Prawo bankowe, art. 104](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19971400939) (tajemnica bankowa)
- [Rozporządzenie 2016/679 (RODO)](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=pl), art. 6 i 7

**Podcast „UX po Godzinach”**
- [Sezon 4, odcinek 6: Bank vs badania UX, cz. 1](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Bank-vs-Badania-UX---Co-si-dzieje--gdy-teoria-z-bada-trafia-na-realia-bankowoci-w-Polsce--cz-1-e2qndjn) (z Janem Wardeckim)
- [Sezon 4, odcinek 7: Badania w bankach, cz. 2](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Badania-w-bankach-cz-2----Zachcanie-interesariuszy-do-bada--i-wykazywanie-wartoci-z-bada-e2rabod) (z Janem Wardeckim)

**Moje materiały**
- [Ubezpieczenie w aplikacji banku (case study)](https://krzysztofmiotk.pl/case-study-ubezpieczenie-w-aplikacji-banku.html)
- [Scenariusz badania UX: wzór i przykłady](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html)
- [Plan badań UX na rok](https://krzysztofmiotk.pl/artykul-plan-badan-ux-na-rok.html)
- [Czy badania UX się opłacają?](https://krzysztofmiotk.pl/artykul-czy-badania-ux-sie-oplacaja.html)

