Masz w sklepie to, czego klient szuka, a on i tak wychodzi z niczym. Czasem wystarczy, że posortuje przefiltrowaną listę. Gdzie jeszcze może się zgubić?

Zdarza się taki błąd: klient zaznacza filtr, zmienia sortowanie i widzi pustą listę. Sortowanie miało tylko zmienić kolejność, a zabrało wszystkie wyniki. Zanim pokażę więcej takich błędów, ustalmy, o jakiej liście mówię.

## Co to jest listing produktów?

**Listing produktów w sklepie to lista w kategorii albo w wynikach wyszukiwania, na której klient zawęża wybór i decyduje, w co kliknąć.**

Po angielsku to product listing page (PLP). Sprzedawcy na Allegro czy Amazonie mówią „listing” także o ofercie jednego produktu, ale tu chodzi o listę. Na karcie produktu klient ogląda jedną rzecz, a na liście porównuje wiele naraz. W benchmarku Baymarda z 2025 roku 58% dużych sklepów z USA i Europy ma na komputerze [słabą lub co najwyżej przeciętną](https://baymard.com/blog/current-state-product-list-and-filtering) listę produktów, a na telefonie 78%.

## Gdzie klient gubi się na liście produktów?

**W czterech momentach: nie widzi filtrów, filtr nie działa, wyniki znikają albo nie ma po czym wybrać.**

![Cztery momenty, w których klient gubi się na liście produktów: nie widzi filtrów, filtr nie działa, wyniki znikają, nie ma po czym wybrać](assets/tresc/listing-i-filtry/nr50-cztery-momenty.png)

Tych miejsc szukam w audycie UX ([ile kosztuje audyt](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html)).

## Dlaczego klient nie widzi filtrów i sortowania?

**Bo są ukryte, zasłonięte albo zlewają się z tłem.**

- Sortowanie pod etykietą w rodzaju „wybrane przez sklep” wygląda jak rekomendacja albo zaznaczony filtr.
- Okienko z zapisem na newsletter potrafi zasłonić przycisk filtrów.
- Słaby kontrast wystarczy, żeby ich nie zauważyć. Na makiecie bez kolorów nikt nie dostrzegał filtrów niezależnie od ułożenia, a po dodaniu kolorów problem zniknął ([więcej o tym teście](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html)).

## Kiedy filtr przestaje działać?

**Potrafi przestać działać na konkretnej ścieżce, na przykład po wejściu z banera, a po powrocie z karty produktu się wyzerować.**

Zdarza się, że po wejściu na listę z banera filtry są nieaktywne i odblokowują się dopiero po użyciu sortowania. Dlatego po wejściu z banera użyj filtra, zanim dotkniesz sortowania. Sprawdź to na kilku urządzeniach i w kilku przeglądarkach, także w trybie incognito. Zobacz też, co dzieje się po powrocie z karty produktu. Filtry i miejsce na liście powinny zostać, żeby klient nie zaczynał od zera.

## Kiedy lista robi się pusta?

**Gdy sortowanie albo zestaw filtrów, do którego nie pasuje żaden produkt, zabiera wszystkie wyniki.**

W pierwszym przypadku przyczyną może być opcja sortowania, która w systemie sklepu działa jak filtr.

Pustą listę mogą też dać filtry zaznaczane po kilka naraz. NN/g zwraca uwagę, że przy [filtrowaniu z przyciskiem „Zastosuj”](https://www.nngroup.com/articles/applying-filters/) takie ryzyko rośnie, bo wynik widać dopiero na końcu. Mimo to na telefonie zaleca ten przycisk, bo dzięki niemu na wyniki czeka się tylko raz. W audytach też zalecam, żeby dało się zaznaczyć kilka filtrów i dopiero potem zobaczyć wyniki. Ryzyko pustej listy zmniejsza liczba produktów pokazana przy każdym filtrze.

Gdy lista robi się pusta, klient musi widzieć, co zaznaczył, żeby to odznaczyć. W benchmarku Baymarda [28% dużych sklepów nie pokazuje listy wybranych filtrów](https://baymard.com/blog/how-to-design-applied-filters).

Puste wyniki to też problem przy wybieraniu naraz wielu cech z list rozwijanych. [Nawigacja fasetowa](https://www.nngroup.com/articles/filters-vs-facets/), czyli osobne filtry dla koloru, rozmiaru czy ceny, miała m.in. temu zapobiegać. Promował ją projekt badawczy Flamenco. Sam pomysł klasyfikacji fasetowej często przypisuje się Ranganathanowi, który opisał ją w 1933 roku ([M. Hearst, „Search User Interfaces”](https://searchuserinterfaces.com/book/sui_ch8_navigation_and_search.html)).

## Po czym klient wybiera na liście?

**Po tym, co widzi bez klikania, czyli po ocenach i wariantach. Wybór zawęża filtrami, których nazwy rozumie.**

- **Oceny i opinie.** Bez nich trudniej wybrać, a gdy każdy produkt ma 5 gwiazdek bez liczby opinii, wygląda to jak domyślny element bez danych.
- **Warianty na kafelku.** Jeżeli produkt ma kilka kolorów albo pojemności, pokaż je już na liście.
- **Nazwy filtrów.** Używaj słów klientów, bo nazwy z hurtowni albo pisane pod SEO mogą im nic nie mówić. Szukaj tych słów w mailach, opiniach i wyszukiwarce. Sprawdź też, czy nie brakuje ważnego filtra, na przykład rozmiaru.
- **Filtry od strony problemu.** Ciekawym rozwiązaniem w kosmetykach jest filtr według problemu skóry, o ile pod każdym problemem jest z czego wybierać.

ERLI chciało wiedzieć m.in., jak pokazywać informacje o produktach na listingach ([projekt dla ERLI](https://krzysztofmiotk.pl/case-study-erli-customer-journey-map.html)).

## Które błędy naprawić najpierw?

**Te, przez które klient w ogóle nie znajdzie produktu, czyli pustą listę i filtry, które nie działają.**

| Błąd | Waga | Co zrobić |
|---|---|---|
| Filtr połączony z sortowaniem daje pustą listę | krytyczny | zostawić sortowaniu tylko zmianę kolejności |
| Filtry nieaktywne po wejściu z banera | krytyczny | naprawić filtrowanie na każdej ścieżce wejścia |
| Okienko zasłania przycisk filtrów | duży | nie pokazywać okienka na liście |
| Brak ocen i opinii | duży | wprowadzać je stopniowo |
| Każdy produkt ma 5 gwiazdek bez liczby opinii | duży | pokazać liczbę opinii i zróżnicowanie ocen |
| Brak wariantów na kafelku | mały | pokazać warianty |

To przykłady, a pełna lista zależy od sklepu. Wagę nadaję według tego, jak bardzo błąd przeszkadza w zakupie, a koszt naprawy jej nie zmienia.

## Jak sprawdzić, czy klienci gubią się na Twojej liście?

**Przejdź ścieżkę na telefonie, zajrzyj w analitykę i przetestuj listę z ludźmi.**

Cała droga wygląda tak: reklama → lista → filtr → sortowanie → karta → powrót na listę.

1. Wejdź z reklamy albo banera i sprawdź, czy filtry działają.
2. Połącz filtry z każdym sortowaniem i szukaj pustej listy.
3. Otwórz produkt, wróć i zobacz, czy filtry i miejsce na liście zostały.
4. Na telefonie policz produkty na pierwszym ekranie. Długi opis promocji, który potrafi zepchnąć z niego wszystkie, może zostać, ale niżej.
5. W analityce szukaj szybkich powrotów z karty na listę. Kilka takich powrotów w pół minuty to powód, żeby zbadać, czego klientom brakuje.
6. Na heatmapie sprawdź, czy klienci klikają filtry. Jeżeli tak, nie zmieniaj ich bez testu A/B, a jeżeli nie, sprawdź, czy w ogóle je widać.
7. Gdy badani mogą sami pominąć filtry, daj im w teście zadanie precyzyjne, na przykład „Proszę kupić białą, bawełnianą koszulę o rozmiarze kołnierza 39” ([wzór scenariusza](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html)).

## Najczęstsze pytania o listing i filtry

### Czym filtr różni się od sortowania?

Filtr zawęża listę do produktów, które spełniają warunek, a sortowanie tylko zmienia ich kolejność, dlatego nie powinno zabierać wyników.

### Filtry z boku czy nad listą?

Nie ma jednego dobrego miejsca. Najpierw zadbaj, żeby filtry było widać, a potem sprawdź na heatmapie, czy ludzie z nich korzystają.

### Ile filtrów to za dużo?

Sztywnego limitu nie ma. Zostaw te, których klienci używają, i dodaj te, których im brakuje.

Filtry biorę z tego, jak klienci wybierają, nazywam je ich słowami i sprawdzam, których używają.

### Czy klient powinien móc zaznaczyć dwa rozmiary albo kolory naraz?

Tak. W benchmarku Baymarda z 2024 roku [15% dużych sklepów na to nie pozwala](https://baymard.com/blog/allow-applying-of-multiple-filter-values), więc klient ogląda tam każdy rozmiar czy kolor osobno.

### Czy analityka wystarczy, żeby naprawić listing?

Pokaże, gdzie klienci wracają z karty na listę, ale nie powie dlaczego. Na to odpowiada test z użytkownikami ([audyt UX czy testy?](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html)).

## Źródła

### Teoria i badania

- [Baymard Institute, „Product List UX” (akt. 2025)](https://baymard.com/blog/current-state-product-list-and-filtering)
- [Baymard Institute, „Display Applied Filters in an Overview” (akt. 2026)](https://baymard.com/blog/how-to-design-applied-filters)
- [Baymard Institute, „Always Allow Users to Combine Multiple Filtering Values of the Same Type”, 2024](https://baymard.com/blog/allow-applying-of-multiple-filter-values)
- [Nielsen Norman Group, „Filters vs. Facets: Definitions” (2014, akt. 2024)](https://www.nngroup.com/articles/filters-vs-facets/)
- [Nielsen Norman Group, „User Intent Affects Filter Design” (2016, akt. 2025)](https://www.nngroup.com/articles/applying-filters/)
- [M. Hearst, „Search User Interfaces”, rozdział 8, 2009](https://searchuserinterfaces.com/book/sui_ch8_navigation_and_search.html)

### Z moich artykułów i projektów

- [Cel badawczy, pytania i hipotezy](https://krzysztofmiotk.pl/artykul-cele-pytania-hipotezy-badawcze.html)
- [Ile kosztuje audyt UX](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html)
- [Audyt UX czy testy z użytkownikami?](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html)
- [Scenariusz badania UX: wzór](https://krzysztofmiotk.pl/artykul-scenariusz-badania-ux-wzor.html)
- [ERLI: customer journey map](https://krzysztofmiotk.pl/case-study-erli-customer-journey-map.html)

