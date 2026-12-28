Chcesz sprawdzić pomysł z klientami i zastanawiasz się, czy wystarczy szara makieta. A jeżeli błąd, który w niej znajdziesz, powstanie właśnie przez tę makietę?

W jednym z projektów na szarej makiecie nikt nie zauważał filtrów, gdziekolwiek je ustawiliśmy. Z drugiej strony w badaniu z 1996 roku proste i dopracowane prototypy ujawniły zasadniczo te same problemy. Żeby to pogodzić, trzeba najpierw wiedzieć, czym te wersje się różnią.

## Czym różni się prototyp lo-fi od hi-fi?

**Prototyp lo-fi to prosta, często szara makieta, a hi-fi wygląda i działa niemal jak gotowy produkt.**

Skróty pochodzą od low fidelity i high fidelity, czyli niskiej i wysokiej wierności. Nielsen Norman Group (NN/g) opisuje [wierność prototypu w trzech warstwach](https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/):

| Warstwa | Lo-fi | Hi-fi |
|---|---|---|
| działanie | linki nie działają, ekrany może podawać człowiek | wiele elementów albo wszystkie da się kliknąć |
| wygląd | tylko niektóre cechy wyglądu albo żadne | hierarchia i układ jak w gotowym produkcie |
| treść | skrót treści i zastępcze obrazki | cała treść z projektu |

Lo-fi może być też z papieru i ta technika ma długą tradycję. Marc Rettig opisywał ją [w 1994 roku](https://doi.org/10.1145/175276.175288), a Jakob Nielsen w 2003 radził [zbierać dane od użytkowników, zanim powstanie kod](https://www.nngroup.com/articles/paper-prototyping/). Prototyp bywa też fizyczny: przy [płatności zbliżeniowej](https://krzysztofmiotk.pl/case-study-metoda-platnosci-badania-ux.html) zbudowałem makietę terminala, bo na samym ekranie nie dało się sprawdzić, jak ludzie przykładają do niego telefon.

## Lo-fi czy hi-fi do testów z klientami?

**Dziś zwykle prototyp hi-fi, bo robi się go szybko, a zbyt uboga makieta potrafi zafałszować wynik.**

NN/g uznaje krótsze przygotowanie za zaletę lo-fi. Ja widzę to dziś inaczej, bo dopracowaną makietę [robi się chyba szybciej niż lo-fi](https://krzysztofmiotk.pl/artykul-rite-w-praktyce.html). Zostają dwie inne zalety: łatwiejsze zmiany i mniejsza presja na badanych. Lo-fi wybieram wtedy, gdy sprawdzam sam pomysł i kolejność kroków, a projekt może się jeszcze cały zmienić.

![Schemat: co dają na teście prototyp lo-fi i hi-fi, od łatwych zmian po to, czy coś widać i da się przeczytać](assets/tresc/prototyp-lo-fi-hi-fi/nr57-lo-fi-hi-fi.png)

## Czy lo-fi pokazuje te same błędy co hi-fi?

**W badaniu z 1996 roku tak, ale objęło ono tylko dwa produkty, w tym automat głosowy.**

Virzi, Sokolov i Karis porównali papierowe i inne proste prototypy z dopracowanymi wersjami książki elektronicznej i automatu głosowego. W obu przypadkach [wyszły zasadniczo te same problemy](https://chi1996.acm.org/proceedings/papers/Virzi/RAVtext.html), ale o kontraście czy hierarchii na ekranie mówi to niewiele.

## Czy szara makieta może zafałszować wynik?

**Tak, gdy to, co sprawdzasz, zależy od wyglądu.**

Na hi-fi sprawdzisz, czy coś widać i da się przeczytać, czy widać, co da się kliknąć, i jak działają hierarchia i zdjęcia. Filtry z początku tekstu były na makiecie lo-fi, jeszcze bez kolorów, a gdy dodaliśmy kolory, problem się rozwiązał ([cała historia](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html)). Dlatego kłopot z widocznością znaleziony na lo-fi sprawdź jeszcze na hi-fi.

## Czy akceptacja szarych makiet wystarczy?

**Nie zawsze, bo zleceniodawca może zrozumieć ścieżkę dopiero, gdy zobaczy kolory.**

W naszym podcaście „UX po Godzinach” ([sezon 1, odcinek 12](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/O-prototypowaniu--pracy-w-scrumie-i-karierze-designera--Olka-Fiszbak-Biernat-egu66r), prowadził Szymon Trzepla) Olka Fiszbak-Biernat (w czasie nagrania lead designerów w software house) opisywała swój wcześniejszy sposób pracy. Klientom pokazywała szare makiety, czasem klikalne, żeby patrzyli na ścieżkę, a nie na kolory przycisków. Bywało jednak, że po zobaczeniu kolorów klient chciał, żeby przycisk prowadził gdzie indziej, bo dopiero wtedy rozumiał ścieżkę. Akceptacja w szarości nie zamyka tematu, dlatego pokaż kolorową wersję, zanim zaczną programiści.

## Jak prowadzić test na prototypie?

**Uprzedź, że to wersja testowa, i nie podmieniaj makiet w trakcie sesji.**

- Powiedz, że coś może się zaciąć albo nie zadziałać i że to normalne. Inaczej badany pomyśli, że sam coś zepsuł.
- Uprzedź o ścieżkach, których nie da się przejść, jak zrobiliśmy to w badaniach [globalnego marketplace’u](https://krzysztofmiotk.pl/case-study-marketplace-badania-usa-i-europa.html).
- Gdy na ekranie są dane jak prawdziwe, na przykład konto w banku, powiedz przed zadaniami: „Dane są zmyślone, to konto do nikogo nie należy i nie jest Pana ani Pani kontem”.

Pełny wstęp do sesji znajdziesz we [wzorze scenariusza](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html).

W metodzie [RITE](https://krzysztofmiotk.pl/artykul-rite-w-praktyce.html), w której testy i poprawki idą na zmianę, poprawiamy makiety między sesjami, zazwyczaj po każdej trzeciej. NN/g dopuszcza poprawki w trakcie sesji przy prostych, statycznych makietach, ale my zwykle tego nie robimy.

Zdarzyło mi się, że ktoś oglądał sesję i w jej trakcie zaczął podmieniać makiety w chmurze. Usłyszeliśmy:

> „Ale co, pan sobie ze mnie żartuje? Czemu tutaj się zmieniło w tej chwili?”

Trzymaj więc kopię lokalnie, a gdy środowisko przestanie działać, opisz słowami następny ekran i zapytaj, czego badany się spodziewa. Musisz tylko dobrze znać ścieżkę.

## Najczęstsze pytania o prototypy lo-fi i hi-fi

### Co to jest makieta UX?

Dla mnie makieta to ścieżka, której jeszcze nie ma w kodzie, a my przeklikujemy to, co przygotował projektant. Błędy wychodzą więc, zanim usiądą do niej programiści, a to duża oszczędność.

### Czy papierowy prototyp ma sens?

Tak, na początku. Człowiek może udawać komputer i pokazywać kolejne ekrany.

### Czy można testować bez makiet?

Tak, jeżeli produkt już działa. Testy użyteczności bez makiet są mocno naciągane dopiero wtedy, gdy rozwiązania jeszcze nie ma. W takim przypadku zacznij od rozmów.

### Najpierw wywiad czy prototyp?

Najpierw wywiad. W badaniu dla [ERGO Hestii i Samsunga](https://krzysztofmiotk.pl/case-study-ergo-hestia-samsung-badania-ux.html) prototyp pokazywaliśmy dopiero po rozmowie, bo po obejrzeniu gotowej oferty trudno wrócić do własnych przyzwyczajeń.

### Ile osób potrzeba do testu prototypu?

W teście użyteczności zwykle wystarcza [5 osób z jednego segmentu](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/).

## Źródła

### Teoria i badania

- [Marc Rettig, „Prototyping for Tiny Fingers”, Communications of the ACM, 1994](https://doi.org/10.1145/175276.175288)
- [R. A. Virzi, J. L. Sokolov, D. Karis, „Usability problem identification using both low- and high-fidelity prototypes”, CHI '96](https://chi1996.acm.org/proceedings/papers/Virzi/RAVtext.html)
- [Jakob Nielsen, „Paper Prototyping: Getting User Data Before You Code”, NN/g, 2003](https://www.nngroup.com/articles/paper-prototyping/)
- [Kara Pernice, „UX Prototypes: Low Fidelity vs. High Fidelity”, NN/g, 2016](https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/)
- [Jakob Nielsen, „Why You Only Need to Test with 5 Users”, NN/g, 2000](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)

### Podcast „UX po Godzinach”

- [„O prototypowaniu, pracy w scrumie i karierze designera”, sezon 1, odcinek 12](https://podcasters.spotify.com/pod/show/ux-po-godzinach/episodes/O-prototypowaniu--pracy-w-scrumie-i-karierze-designera--Olka-Fiszbak-Biernat-egu66r), z Olką Fiszbak-Biernat

### Z moich projektów i artykułów

- [Cel badawczy, pytania i hipotezy](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html)
- [RITE w praktyce](https://krzysztofmiotk.pl/artykul-rite-w-praktyce.html)
- [Scenariusz badania UX: wzór](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html)
- [Nowa strona główna marketplace’u po badaniach](https://krzysztofmiotk.pl/case-study-marketplace-badania-usa-i-europa.html)
- [ERGO Hestia i Samsung: badania UX](https://krzysztofmiotk.pl/case-study-ergo-hestia-samsung-badania-ux.html)
