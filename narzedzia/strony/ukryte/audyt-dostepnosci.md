Dostajesz dwie oferty na audyt WCAG i jedna jest wyraźnie tańsza. O co zapytać, żeby wiedzieć, co kupujesz?

Sam automat potrafi wyrzucić długą listę. Gdy przed wyceną wrzucaliśmy strony w takie testy, zwykle wychodziło kilkaset błędów na samej stronie głównej. O wartości audytu decyduje to, czego na tej liście nie ma.

## Co to jest audyt WCAG?

**Audyt WCAG to sprawdzenie strony albo aplikacji według kryteriów WCAG, zakończone listą błędów z priorytetami i sposobem ich naprawy.**

WCAG to wytyczne W3C dotyczące dostępności, których [pierwsza wersja](https://www.w3.org/TR/WAI-WEBCONTENT/) pochodzi z 1999 roku, a dziś aktualna jest 2.2. Wersja 2.2 opiera się na [czterech zasadach](https://www.w3.org/WAI/standards-guidelines/wcag/): treść ma być postrzegalna, funkcjonalna, zrozumiała i kompatybilna. Każde kryterium da się sprawdzić i należy do jednego z trzech poziomów: A, AA albo AAA.

## Jak przebiega audyt dostępności?

**Najpierw najważniejsze ścieżki i szybka diagnoza, potem wycena, testy i zadania dla programistów.**

Tak opisała to Irmina Sadecka w naszym podcaście „UX po Godzinach”, gdy odpowiadała w Quale między innymi za audyty dostępności:

1. Najważniejsze ścieżki: typ serwisu, główne działania (rejestracja, zakup, formularze) i to, czy elementy pochodzą z design systemu.
2. Pierwsza diagnoza: przegląd heurystyczny i testy automatyczne pokazują, ile jest błędów, jakie to błędy i jak są poważne.
3. Wycena i wariant: dopiero teraz wiadomo, ile pracy czeka.
4. Testy: ich zakres zależy od wybranego wariantu.
5. Kolejność napraw: błędy grupujemy i ustawiamy od najpoważniejszych.
6. Zadania dla programistów: co poprawić i jak, zamiast długiego raportu.

![Schemat audytu dostępności w sześciu krokach: najważniejsze ścieżki, pierwsza diagnoza, wycena i wariant, testy, kolejność napraw i zadania dla programistów](assets/tresc/audyt-dostepnosci/nr54-przebieg.png)

Jeżeli chcesz wyceny, [napisz](https://krzysztofmiotk.pl/kontakt.html), które ścieżki są dla Ciebie najważniejsze, bo od nich zaczynamy.

W3C ma metodykę [WCAG-EM 2.0](https://www.w3.org/TR/wcag-em-2/) z 2026 roku: zakres, poznanie produktu, próbka widoków, ocena i raport. To wskazówki grupy roboczej bez mocy normy.

## Czy wystarczy test automatyczny?

**Nie, bo automat wykrywa tylko część błędów i nie sprawdzi, czy ktoś przejdzie serwis z czytnikiem ekranu.**

Irmina Sadecka wymieniała, czego automat nie oceni: czy ktoś z czytnikiem ekranu odnajdzie się w serwisie, czy formularz ma sens dla osoby z trudnościami poznawczymi i czy komunikaty są jasne. Brytyjscy urzędnicy w 2017 roku sprawdzili [10 narzędzi na stronie testowej ze 143 celowo wstawionymi błędami](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/). Z tych błędów 29% nie wykryło żadne narzędzie, a najlepsze znalazło 37%. Deque, twórca popularnego silnika testującego, podaje, że w [danych z pierwszych audytów u swoich klientów](https://www.deque.com/automated-accessibility-coverage-report/) automat wychwycił 57% problemów. Urzędnicy liczyli błędy na jednej stronie testowej, a Deque wystąpienia problemów u klientów, ale obie liczby zostawiają człowiekowi dużo pracy.

„Automat pokazał już 300 błędów, po co szukać kolejnych?” Częściowo słusznie, bo od nich można zacząć, ale automat nie powie, czy klient dokończy zakup, a to sprawdzają testy ręczne.

## Wariant podstawowy czy pełny?

**Podstawowy to automat, krótka analiza UX/UI i rekomendacje, a pełny dokłada testy ręczne.**

| Co jest w audycie | Podstawowy | Pełny |
|---|---|---|
| Testy automatyczne | tak | tak |
| Krótka analiza UX/UI | tak | tak |
| Rekomendacje | tak | tak |
| Obsługa samą klawiaturą | nie | tak |
| Sprawdzenie kolorów pod kątem percepcji | nie | tak |
| Przejście serwisu jak użytkownik | nie | tak |

Mniejsze firmy często biorą podstawowy ze względu na koszty, a programiści albo marketing poprawiają wtedy kontrasty, banery, zdjęcia czy animacje. To dobry start, ale po wariancie podstawowym nie masz pewności, że spełniasz wymagania Polskiego Aktu o Dostępności (polskie wdrożenie EAA), bo automat pomija część błędów. Jeżeli chcesz w pełni zadbać o dostępność, wybierz wariant z testami ręcznymi.

## Ile kosztuje audyt WCAG i od czego zależy cena?

**Audyt WCAG kosztuje u mnie od 8 000 zł netto, a cena zależy od wariantu, liczby podstron, komponentów i złożoności interakcji (stan na grudzień 2026).**

Pełny audyt głównej ścieżki zaczyna się od tej kwoty. Wariant podstawowy to diagnoza z rekomendacjami do błędów. Ponowne sprawdzenie po poprawkach i testy z osobami z niepełnosprawnościami możesz dokupić.

Wyceniam to osobno od [audytu UX](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html). Do wyceny przygotuj:

- typ serwisu albo aplikacji,
- najważniejsze ścieżki klienta,
- liczbę podstron i komponentów,
- informację, czy masz design system,
- miejsca z bardziej złożonymi interakcjami.

## O co zapytać w obu ofertach?

**O testy ręczne, wersję i poziom WCAG, próbkę widoków, raport i ponowne sprawdzenie.**

| Zapytaj | Dlaczego |
|---|---|
| Czy są testy ręczne, także z czytnikiem ekranu? | automat pomija część błędów |
| Według której wersji i poziomu WCAG? | od tego zależy, co jest błędem; aktualna to 2.2, a pytaj o poziom AA |
| Które ścieżki i widoki trafią do próbki? | rejestracja, zakup i formularze muszą w niej być |
| Jak wygląda raport i skala wag? | programiści muszą wiedzieć, co poprawić najpierw |
| Czy po poprawkach ktoś sprawdzi to jeszcze raz? | poprawki i nowe treści wprowadzają nowe błędy |

To lista na start. Instytucjom publicznym gov.pl radzi [ustalić zakres audytu i raportu przed jego rozpoczęciem](https://www.gov.pl/web/dostepnosc-cyfrowa/czym-jest-audyt-ekspercki-dostepnosci-cyfrowej-i-jak-go-zorganizowac) i ta rada pasuje także do sklepu internetowego.

## Co dostajesz po audycie?

**Listę błędów ustawioną od najpoważniejszych, gotową do wpisania w zadania zespołu.**

Priorytety są trzy:

- krytyczne uniemożliwiają korzystanie,
- średnie to na przykład niski kontrast albo błędna struktura HTML,
- najmniej ważne to błędy w kodzie, które nie przeszkadzają w korzystaniu.

Ten sam błąd często się powtarza, więc z 300 pozycji może zostać na przykład 25 różnych problemów. Niższy priorytet nie pozwala pominąć błędu: niski kontrast to nadal niespełniony wymóg poziomu AA. W rozmowie z Irminą mówiliśmy, że priorytety pozwalają naprawiać błędy bez zatrzymywania całej firmy.

## Co z aplikacją mobilną?

**Sprawdza się komponenty i to, co odczytuje czytnik ekranu, a do tego wygodę obsługi.**

Audytor patrzy na komponenty design systemu: wielkość przycisków, kontrast i fonty. Ręcznie sprawdza, czy czytnik ekranu (na iPhonie VoiceOver) odczytuje treści i komunikaty. Sprawdzamy też obsługę jedną ręką i akcje bez gestów, a przy złożonych gestach WCAG wymaga [prostszego zamiennika](https://www.w3.org/TR/WCAG22/#pointer-gestures), na przykład przycisku. Część testów [da się zautomatyzować](https://www.gov.pl/web/dostepnosc-cyfrowa/jak-automatycznie-testowac-dostepnosc-cyfrowa-aplikacji-mobilnych), ale nie całość.

## Czy potrzebne są testy z osobami z niepełnosprawnościami?

**Tak, jeżeli chcesz wiedzieć, jak produkt działa w codziennym życiu, bo [sama ocena zgodności tego nie pokaże](https://www.w3.org/WAI/test-evaluate/involving-users/).**

Kiedyś badaliśmy cyfrowe usługi komunikacji miejskiej, od rozkładów po bilety, także w aplikacji. Kobieta na wózku opowiadała, jak radziła sobie, zanim pojawiła się aplikacja: dopiero na przystanku widziała, czy autobus ma rampę. Gdy jej nie miał, wracała do domu i przyjeżdżała za godzinę. Dodaliśmy do aplikacji ikony, które pokazują, że przyjedzie autobus dostosowany. Koszt był groszowy w porównaniu z resztą produktu, a jej życie trochę się zmieniło. Takie badanie nie zastępuje audytu, a audyt nie zastępuje takiego badania.

## Czy audyt wystarczy zrobić raz?

**Nie, bo dostępność można zepsuć każdą kolejną zmianą.**

Tak zakończyłem rozmowę z Irminą Sadecką w podcaście „UX po Godzinach” (sezon 4, odcinek 10):

> „Audyt to nie jest proces skończony, to jest właśnie proces nieskończony”.

Wystarczy, że marketing wstawi baner ze złym kontrastem albo bez tekstu alternatywnego, i jakiegoś wymogu już nie spełniasz. Wytłumacz to interesariuszom i co jakiś czas przeznacz 2-3 godziny na testy automatyczne. Jeszcze lepiej łapać takie błędy przed wdrożeniem. Przy [testach mObywatela](https://krzysztofmiotk.pl/case-study-mobywatel-testy-uzytecznosci-przed-wdrozeniem.html) dostępność sprawdzaliśmy właśnie wtedy, więc poprawki mogły trafić od razu do projektu.

## Najczęstsze pytania o audyt WCAG

### Czy audyt WCAG jest obowiązkowy?

Sam audyt nie. Jeżeli obejmuje Cię [Polski Akt o Dostępności](https://api.sejm.gov.pl/eli/acts/DU/2024/731/text.pdf), musisz spełniać jego wymagania, a przy usługach także ocenić zgodność i na żądanie urzędu ją wykazać (art. 32, stan na grudzień 2026). Pełny audyt pomaga to zrobić. To nie porada prawna.

### Kto może zrobić audyt dostępności?

Ekspert od dostępności. Według gov.pl w Polsce nie ma [oficjalnie uznanych instytucji](https://www.gov.pl/web/dostepnosc-cyfrowa/czym-jest-audyt-ekspercki-dostepnosci-cyfrowej-i-jak-go-zorganizowac) zrzeszających takich ekspertów, co nie znaczy, że ich brakuje. Poproś więc o przykładowy raport i zapytaj o testy ręczne.

### Jak samemu sprawdzić dostępność strony?

Zacznij od automatu takiego jak WAVE, ale nie kończ na wklejeniu adresu. Poznaj zasady WCAG i przejdź ścieżkę klienta jak w [audycie użyteczności](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html). Porządne samodzielne sprawdzenie to nawet kilkadziesiąt godzin.

## Źródła

### Teoria i badania

- [Ustawa z 26 kwietnia 2024 r. o zapewnianiu spełniania wymagań dostępności niektórych produktów i usług (Dz.U. 2024 poz. 731)](https://api.sejm.gov.pl/eli/acts/DU/2024/731/text.pdf)
- [W3C, „WCAG 2 Overview”](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [W3C, „Web Content Accessibility Guidelines 1.0”, 1999](https://www.w3.org/TR/WAI-WEBCONTENT/)
- [W3C, „WCAG 2.2”, kryterium 2.5.1 Pointer Gestures](https://www.w3.org/TR/WCAG22/#pointer-gestures)
- [W3C, „WCAG-EM 2.0”, 2026](https://www.w3.org/TR/wcag-em-2/)
- [W3C, „Involving Users in Evaluating Web Accessibility”](https://www.w3.org/WAI/test-evaluate/involving-users/)
- [GOV.UK, „What we found when we tested tools on the world's least-accessible webpage”, 2017](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)
- [Deque, „Automated Accessibility Coverage Report”](https://www.deque.com/automated-accessibility-coverage-report/)
- [gov.pl, „Czym jest audyt ekspercki dostępności cyfrowej”](https://www.gov.pl/web/dostepnosc-cyfrowa/czym-jest-audyt-ekspercki-dostepnosci-cyfrowej-i-jak-go-zorganizowac)
- [gov.pl, „Jak automatycznie testować dostępność aplikacji mobilnych”](https://www.gov.pl/web/dostepnosc-cyfrowa/jak-automatycznie-testowac-dostepnosc-cyfrowa-aplikacji-mobilnych)

### Podcast „UX po Godzinach”

- [„EAA - Audyt Dostępności (WCAG) - Okiem UXa - Irmina Sadecka”, sezon 4, odcinek 10](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/EAA---Audyt-Dostpnoci-WCAG---Okiem-UXa---Irmina-Sadecka-e30o6d4)

### Z moich projektów i artykułów

- [mObywatel: testy użyteczności przed wdrożeniem](https://krzysztofmiotk.pl/case-study-mobywatel-testy-uzytecznosci-przed-wdrozeniem.html)
- [Ile kosztuje audyt UX](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html)

