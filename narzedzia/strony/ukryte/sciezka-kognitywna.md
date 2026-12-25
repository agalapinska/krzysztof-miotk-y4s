Sklep wygląda dobrze, a zakupów jest mało. Gdzie klient może utknąć i jak to znaleźć bez badania z ludźmi?

Weźmy zakup butów. Klient szuka męskich, brązowych, skórzanych butów w rozmiarze 43 i chce je mieć w domu. Każdy ekran po drodze może go zatrzymać. Żeby to sprawdzić, przechodzę taki zakup metodą, która nazywa się wędrówka poznawcza.

## Czym jest wędrówka poznawcza?

**Wędrówka poznawcza to metoda audytu UX, w której przechodzisz zadanie oczami użytkownika i zapisujesz, gdzie może utknąć.**

Po angielsku to cognitive walkthrough, a ja nazywam ją też ścieżką kognitywną. Metodę opisał w 1990 roku [zespół Claytona Lewisa](https://doi.org/10.1145/97243.97279). Powstała dla kiosków i bankomatów, czyli z myślą o ludziach, którzy widzą system pierwszy raz. Zespół Cathleen Wharton [uprościł ją później](https://www.colorado.edu/ics/sites/default/files/attached-files/93-07.pdf), a ta wersja przyjęła się także przy ocenie stron i aplikacji.

## Jakie pytania zadaje wędrówka poznawcza?

**Cztery: czy użytkownik wie, że ten krok jest potrzebny, czy znajdzie przycisk, czy go zrozumie i czy zobaczy efekt.**

1. Czy wie, że ten krok jest potrzebny?
2. Czy zauważy, że potrzebna akcja jest dostępna?
3. Czy skojarzy przycisk albo etykietę z tym, czego chce?
4. Czy po kliknięciu zobaczy, że idzie w dobrą stronę?

Tak opisuje je [Nielsen Norman Group](https://www.nngroup.com/articles/cognitive-walkthroughs/) (NN/g), która poleca tę metodę przy złożonych i nowych interfejsach.

NN/g zastrzega też, że przy zwykłym składaniu zamówienia w sklepie pełna wędrówka nie jest potrzebna. Ja biorę z niej drogę do celu i przy każdym ekranie zadaję jedno pytanie: co może zatrzymać klienta? Patrzę też, czy ekran nie łamie którejś z [10 heurystyk Nielsena](https://www.nngroup.com/articles/ten-usability-heuristics/), czyli sprawdzonych zasad dobrego projektowania. A nie prościej przejść samą listę heurystyk? Można, tylko zasady się przeplatają i nie wszystkie są tak samo ważne.

## Jak przejść zakup krok po kroku?

**Przejdź zakup w 6 krokach, od wejścia do finalizacji, i przy każdym zapisz, co może zatrzymać klienta.**

![Zakup butów w 6 krokach: wejście, lista, filtry, wybór produktu, koszyk i finalizacja, z tym, co robisz na każdym z nich](assets/tresc/sciezka-kognitywna/nr75-sciezka.png)

Zanim zaczniesz, ustal ze zlecającym cel, na przykład zakup butów, kontakt albo zgłoszenie reklamacji. Gdy celów jest kilka, dla każdego rozpisz typową drogę. Możesz ją sprawdzić w analityce, choć zwykle kupujemy dość podobnie.

| Krok | Co robię, kupując buty | Co może zatrzymać |
|---|---|---|
| 1. Wejście | z reklamy, z maila i z adresu wpisanego wprost | okienko zasłania menu na telefonie |
| 2. Lista | wyprzedaż, lista butów | w gąszczu modeli nie widać tych dla siebie |
| 3. Filtry | męskie, brązowe, skórzane, 43 | filtr nie działa |
| 4. Wybór produktu | 3-5 modeli w osobnych zakładkach, opinie, skład, krój | mimo filtra „skórzane” na karcie widać domieszkę |
| 5. Koszyk | dodanie butów, liczba, kupon | wartość koszyka się nie aktualizuje |
| 6. Finalizacja | dostawa, paczkomat, płatność | wymuszona rejestracja |

To po jednym przykładzie na krok. Potem spróbuj ten zakup zepsuć: wpisz literówkę w wyszukiwarkę, włącz kilka filtrów naraz, sprawdź brak towaru i błędne dane w formularzu. Błąd techniczny odtwórz co najmniej dwa razy i na każdy problem zrób osobny zrzut z ramką.

Zrzuty najszybciej zrobisz w podglądzie telefonu w przeglądarce. Potem i tak przejdź zakup na prawdziwym telefonie, bo błąd może tam wyglądać inaczej. To samo zrób na komputerze. Kończę przed zapłatą, bo zamówienie składam tylko za zgodą zlecającego.

Każdą uwagę zapisz według jednego wzoru:

- Krok: koszyk
- Co robię: zmieniam liczbę par
- Co może zatrzymać: wartość koszyka się nie aktualizuje
- Waga: krytyczny
- Rekomendacja: przeliczać wartość po każdej zmianie

O wadze błędu decyduje wpływ na biznes, a koszt naprawy jej nie zmienia. Patrzę więc, czy klient dokończy zakup i ile wysiłku go to kosztuje. Krytyczny błąd to taki, przy którym nie da się dokończyć zakupu albo klient odpuszcza. Przy dużym męczy się, ale kończy, a mały to drobne potknięcie. Wiele małych to już problem.

## Kiedy wędrówka poznawcza nie wystarczy?

**Gdy musisz zobaczyć, jak radzą sobie prawdziwi ludzie.**

Przed wdrożeniem nowej koncepcji sama wędrówka nie wystarczy, więc zrób też testy z użytkownikami. Wędrówka to ocena ekspercka i żaden klient nie bierze w niej udziału. Kiedy audyt, a kiedy testy, rozpisuję w tekście [audyt UX czy testy z użytkownikami](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html).

## Wędrówka poznawcza w skrócie

| Element | Jak |
|---|---|
| Cel | co klient chce osiągnąć, na przykład dostać buty do domu |
| Droga | 6 kroków od wejścia do finalizacji |
| Pytanie | co może zatrzymać klienta na tym ekranie? |
| Urządzenia | telefon i komputer |
| Wynik | problemy, każdy z wagą i rekomendacją |

Co powinno być w raporcie i ile taki audyt kosztuje, opisuję w tekście [ile kosztuje audyt UX](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html). Jeżeli wolisz, żeby ktoś przeszedł Twój sklep za Ciebie, robimy [audyty UX](https://krzysztofmiotk.pl/audyt-ux.html).

## Najczęstsze pytania o wędrówkę poznawczą

### Czy wędrówkę poznawczą robi jedna osoba?

U mnie zwykle robi ją jeden badacz. Nielsen Norman Group poleca zespół z moderatorem i osobą notującą. Przy złożonym produkcie dodaj drugą osobę.

### Czym wędrówka różni się od ścieżki klienta?

Ścieżka klienta obejmuje całą drogę z emocjami, także poza stroną. Wędrówka sprawdza jedno zadanie na ekranie. Więcej o [badaniu ścieżki klienta](https://krzysztofmiotk.pl/artykul-badanie-sciezki-klienta-w-czasach-ai.html).

### Czym wędrówka różni się od analizy heurystycznej?

Analiza heurystyczna sprawdza stronę według listy zasad. Wędrówka idzie za celem klienta, a zasady dobrego projektowania pomagają nazwać to, co po drodze haczy.

### Czy można zrobić wędrówkę samemu?

Tak, ale swój sklep znasz na pamięć. Poproś kogoś spoza zespołu, żeby przeszedł tę samą drogę, i porównajcie notatki.

## Źródła

### Teoria

- [Lewis, Polson, Wharton, Rieman, „Testing a walkthrough methodology for theory-based design of walk-up-and-use interfaces”, CHI 1990](https://doi.org/10.1145/97243.97279)
- [Polson, Lewis, Rieman, Wharton, „Cognitive walkthroughs: a method for theory-based evaluation of user interfaces”, 1992](https://doi.org/10.1016/0020-7373%2892%2990039-N)
- [Wharton, Rieman, Lewis, Polson, „The cognitive walkthrough method: a practitioner's guide”, raport 93-07, 1993](https://www.colorado.edu/ics/sites/default/files/attached-files/93-07.pdf)
- [Nielsen Norman Group, „Evaluate Interface Learnability with Cognitive Walkthroughs”, 2022](https://www.nngroup.com/articles/cognitive-walkthroughs/)
- [Nielsen Norman Group, „10 Usability Heuristics for User Interface Design”](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Lewis, Rieman, „Task-Centered User Interface Design”, rozdział 4](https://hcibib.org/tcuid/chap-4.html)

### Z moich tekstów

- [Ile kosztuje audyt UX](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html)
- [Audyt UX czy testy z użytkownikami?](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html)
- [Marka premium z meblami: audyt UX i 24 wywiady z kupującymi](https://krzysztofmiotk.pl/case-study-marka-premium-meble-audyt-ux-i-badania.html)
- [Badanie ścieżki klienta w czasach AI](https://krzysztofmiotk.pl/artykul-badanie-sciezki-klienta-w-czasach-ai.html)

