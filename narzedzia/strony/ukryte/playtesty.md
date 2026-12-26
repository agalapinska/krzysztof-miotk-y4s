W grze gracz ma czasem płakać, kiedy za pięćdziesiątym razem wreszcie pokona potwora, natomiast aplikacja ma być łatwa. Co z testowania gier przyda się więc zespołowi, który robi produkt cyfrowy?

Rozmawiałem o tym z Michałem Mycką w „UX po Godzinach”, w odcinku [„Playtesty, czyli jak testować gry?”](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Playtesty--czyli-jak-testowa-gry---Micha-Mycka-etmbdj) (sezon 2, odcinek 2, 2021). W czasie nagrania był games user researcherem z ponad 8-letnim stażem. O tym, skąd u niego pomysł na playtesty, opowiadał tak:

> „No, słuchajcie, nie róbmy tak, że my to tworzymy, tworzymy, tworzymy i wyrzucamy do ludzi, i niech oni nam teraz powiedzą, czy im się podoba, czy nie. Może pokazujmy wcześniej jakieś kawałki i patrzmy, jak oni grają, i posłuchajmy, co mają do powiedzenia w trakcie.”

Tak zaczęła się jego przygoda z playtestami.

## Co to są playtesty?

**Playtesty to zbiór metod, w których gracze grają, a badacz sprawdza, na ile gra daje doświadczenie zaplanowane przez twórców.**

Szukanie błędów technicznych to osobna praca, czyli QA. Tak samo rozdzielał to Mike Ambinder ze studia Valve na [slajdach z konferencji twórców gier GDC 2009](https://cdn.akamai.steamstatic.com/apps/valve/2009/GDC2009_ValvesApproachToPlaytesting.pdf): playtest nie służy do szukania błędów. Projekt gry to u niego hipoteza, a playtest to eksperyment.

## Kiedy testuje się grę?

**Grę testuje się od pierwszych fragmentów, a w produkcji playtesty są coraz większe i częstsze.**

![Dwa etapy testowania gry: w preprodukcji playtesty użyteczności, potem najważniejszych komponentów, a w produkcji coraz większe i częstsze playtesty, także pierwszych wrażeń](assets/tresc/playtesty/nr94-etapy.png)

W preprodukcji, czyli gdy studio sprawdza, czy wizję da się zrealizować, zaczyna się od playtestów użyteczności. Później dochodzą playtesty najważniejszych komponentów. Komponent, na przykład walkę, można testować w izolacji (w szarym pokoju z samymi przeciwnikami) albo w misji, bo z historią wygląda inaczej. Każdy playtest wymaga działającej wersji gry, a klasycznym testom użyteczności, które też się prowadzi, wystarczy makieta.

W produkcji playtesty są coraz większe, według Michała od 5-6 do około 30 osób, zależnie od dojrzałości gry. Powtarza się też playtesty pierwszych wrażeń: gracze spędzają z grą pierwsze 2 godziny od instalacji i zwykle przechodzą onboarding.

## Co spisać przed testem?

**Spisz, co człowiek ma przeżyć i zrobić, bo inaczej nie masz z czym porównać wyników.**

Michał ujął to tak:

> „Muszę wiedzieć, a co ten gracz ma czuć, żebym ja wiedział, wobec czego to, co teraz będziemy playtestować, porównuję. **Ja muszę mieć coś do porównania.**”

W aplikacjach użytkowych, jak przypuszczał, takie wymagania są często w domyśle: z produktu ma się korzystać prosto, szybko i łatwo. Gra może być trudna, aplikacja ma być łatwa, ale w obu przypadkach zapisujesz to przed testem i z tym porównujesz wyniki.

Robię podobnie: proszę projektantów, żeby [przy koncepcji zapisali, jak zachowają się użytkownicy](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html), na przykład „przy trudnym formularzu będą korzystać z podpowiedzi w dymkach”. W jednym z banków listę takich założeń dołączaliśmy do raportu: co się potwierdziło, a co nie.

## Jak ustalać priorytety po badaniu?

**Wyniki porównujesz z tym, co spisano przed testem: co temu przeszkadza, naprawiasz, a o reszcie decydujesz świadomie.**

Michał ustawia priorytety według spisanej wizji: co ma się wydarzyć i jak gracz ma się czuć. W grach zespół pracuje nad wynikami na wspólnym warsztacie albo dostaje raport, do którego musi się odnieść. Czasem pada odpowiedź, że zespół czegoś nie ruszy. Michał odgrywał ją tak:

> „To nie jest zgodne z naszą wizją i to, że gracze teraz sobie z tym nie radzą, no to trudno.”

Dodał, że często wcale nie jest to zła odpowiedź. W produkcie użytkowym postawiłbym jednak granicę. Zostawić wolno tylko to, co nie blokuje celu użytkownika.

## Co z gier przenieść do produktu?

**Od twórców gier przejmij organizację testów: zapis przed badaniem, sprawdzanie części i całości, pierwsze użycie, zespół na sesjach, próbne przejście i głębokość badania dobraną do zespołu.**

Michał mówił głównie o grach, więc przełożenie na produkty jest moje.

| W grach | W produkcie cyfrowym |
|---|---|
| opis tego, co gracz ma czuć | zapisane hipotezy: co użytkownik zrobi |
| komponent testowany osobno | osobno formularz czy wyszukiwarka, potem cały proces |
| powtarzane playtesty pierwszych wrażeń | test pierwszego użycia po większych zmianach |
| zespół ogląda sesje | projektant i programista na sesjach |
| badacz sam przechodzi grę, zanim zrobią to gracze | [próbne przejście scenariusza](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html) |
| w małym studiu częściej testuje się całą grę naraz i łapie duże problemy | głębokość badania dobrana do tego, co zespół wdroży |

Na przykładzie gry opisano też metodę, po którą sam sięgam, gdy trzeba poprawiać w trakcie badania: [RITE](https://krzysztofmiotk.pl/artykul-rite-w-praktyce.html). Prototyp poprawia się między sesjami, u nas zazwyczaj po każdej trzeciej. RITE opisali w 2002 roku badacze związani m.in. z [Microsoft Games Studios](https://jpattonassociates.com/wp-content/uploads/2015/04/rite_method.pdf), a przykładem był samouczek do Age of Empires II. Dla zespołu UX [Apteki Gemini](https://krzysztofmiotk.pl/case-study-gemini-badania-rite.html) w 2 tygodnie przebadaliśmy tak 7 koncepcji. Wybrana wersja działa na produkcji bez zmian od ponad 2 lat.

## Czego z gier nie przenosić?

**Nie przenoś trudności jako celu, a test na znajomych nie zastępuje rekrutacji.**

W grze trudność bywa częścią zabawy, w produkcie zwykle chodzi o łatwość.

Druga sprawa to uczestnicy. Na wczesnym etapie, zwłaszcza w preprodukcji, testują też inni pracownicy studia, a w mniejszych studiach często znajomi i rodzina. Dzieje się tak, bo gra bywa niestabilna i ma zostać w tajemnicy. Michał zaznaczał jednak, że w rekrutacji i tak szuka się konkretnego profilu graczy.

W produkcie test na pracownikach klienta albo znajomych dopuszczam tylko do wyłapania grubych błędów, nie zamiast użytkowników.

W [badaniach UX](https://krzysztofmiotk.pl/badania-ux.html) idziemy od celu i hipotez do decyzji, co poprawić.

## Najczęstsze pytania o playtesty

### Czym playtest różni się od testów użyteczności?

Klasyczny test użyteczności sprawdza, czy gracz potrafi obsłużyć grę, i może się odbywać na makiecie. Playtest wymaga działającej wersji i sprawdza, na ile gra daje doświadczenie zaplanowane przez twórców. Jedną z jego odmian są playtesty użyteczności.

### Czy playtest to to samo co beta?

Nie. Michał oddzielał bety od playtestów. Bety to bardzo duże testy, zwykle przez sieć, w których sprawdza się też, czy serwery wytrzymają wielu graczy naraz. Rozgrywkę sprawdza się w nich w mniejszym stopniu.

### Co to jest UX w grach?

To coś szerszego niż użyteczność: chodzi o to, co gracz przeżywa i czy zgadza się to z wizją twórców.

### Kto prowadzi playtesty?

Games user researcher, czyli badacz gier, zaprasza graczy przed premierą, patrzy, jak grają, i przekazuje uwagi projektantom.

## Źródła

### Rozmowa

- [„UX po Godzinach”: Playtesty, czyli jak testować gry?](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/Playtesty--czyli-jak-testowa-gry---Micha-Mycka-etmbdj), sezon 2, odcinek 2, 2021

### Teoria

- [Medlock, Wixon i in., o metodzie RITE i samouczku Age of Empires II, 2002 (PDF)](https://jpattonassociates.com/wp-content/uploads/2015/04/rite_method.pdf)
- [Mike Ambinder, Valve, o playtestach, GDC 2009 (PDF)](https://cdn.akamai.steamstatic.com/apps/valve/2009/GDC2009_ValvesApproachToPlaytesting.pdf)

### Z moich tekstów i projektów

- [RITE w praktyce](https://krzysztofmiotk.pl/artykul-rite-w-praktyce.html)
- [Gemini: badania RITE dla apteki](https://krzysztofmiotk.pl/case-study-gemini-badania-rite.html)
- [Cele, pytania i hipotezy badawcze](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html)
- [Scenariusz badania UX: wzór](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html)
- [Badania UX: usługa](https://krzysztofmiotk.pl/badania-ux.html)
