Klient włożył produkt do koszyka, doszedł prawie do płatności i zniknął. Dołożyć na reklamę, żeby przyszło więcej osób, czy najpierw sprawdzić, na czym odpadają?

W jednym z nagrań sesji użytkownik długo szukał paczkomatu, bo wyszukiwarka przyjmowała tylko kod pocztowy. Takie błędy powtarzają się w różnych sklepach i widać je, gdy ktoś z zewnątrz próbuje coś kupić.

Zanim zaczniesz je poprawiać, ustal, gdzie kończy się koszyk, a zaczyna checkout.

## Co to jest checkout i dlaczego klienci porzucają koszyk?

**Checkout to finalizacja zakupu, która zaczyna się po koszyku: dane, dostawa, płatność i potwierdzenie zamówienia.** Porzucony koszyk to sytuacja, w której ktoś dodał produkt i nie dokończył zakupu.

[Baymard Institute policzył, że porzucanych jest średnio ok. 70% koszyków](https://baymard.com/blog/cart-abandonment-rate) (średnia z 50 badań). Część to zwykłe przeglądanie. Wśród pozostałych powodów kupujący w USA najczęściej wskazują dopłaty, zbyt wolną dostawę i brak zaufania do strony przy podawaniu danych karty. W Polsce, według [raportu Gemius z 2026 r.](https://gemius.com/documents/95/Raport_e-commerce_w_Polsce_2026.pdf), wysokie koszty wysyłki albo brak darmowej dostawy to powód rezygnacji lub zmiany sklepu dla 47% kupujących. [Audyt UX](https://krzysztofmiotk.pl/audyt-ux.html) nie powie, który powód przeważa, ale pokaże błędy na ścieżce.

## Jak znaleźć krok, na którym klienci odpadają?

**Zobacz w analityce, ile osób przechodzi z kroku na krok, i znajdź najsłabszy.** Porównaj koszyk, dane, dostawę i płatność, osobno na telefonie i na komputerze. Na kroku, który traci najwięcej osób, obejrzyj nagrania sesji. Tam widać to, czego nie widać w liczbach.

## Jakie błędy w koszyku zatrzymują klienta?

**Najgorsze są te, które przerywają zakupy albo ścieżkę.** W raportach oceniam błędy w trzech wagach: krytyczny, gdy klient nie dochodzi do istotnej części procesu albo ścieżka się przerywa; duży, gdy ma znaczne trudności; mały, gdy przeszkadza w niewielkim stopniu. To część błędów, które trafiają do moich raportów:

| Błąd | Waga | Co traci sklep | Co zrobić |
|---|---|---|---|
| Koszyk wysuwa się po dodaniu i blokuje dalsze zakupy | Krytyczny | Klient kupuje mniej | Podgląd łatwo dostępny, a dalsze zakupy proste |
| Kwota w koszyku się nie aktualizuje | Krytyczny | Klient widzi inną cenę i może zrezygnować | Przeliczać automatycznie |
| Trudno zmienić liczbę sztuk | Duży, w podglądzie koszyka krytyczny | Mniejsze zamówienie | Przyciski „+” i „−” obok pola |
| Koszyk pełen komunikatów i przycisków | Duży | Klient za dużo myśli i zmienia decyzję | Proces w krokach z łatwym przejściem dalej |

Przy zmianie liczby sztuk ludzie w nagraniach klikali w liczbę, a w końcu w „Usuń”. Ułatwianie dalszych zakupów też ma haczyk: gdy po dodaniu nie prowadzisz do kasy, koszyki bywają większe, ale częściej porzucane.

## Czy pole na kod rabatowy szkodzi sprzedaży?

**Widoczne pole na kod potrafi wysłać klienta po kupon do Google.** Z moich badań wynika, że użytkownicy nie lubią widzieć tego pola, gdy nie mają kodu. Czują, że omija ich promocja. Zdarza się, że wychodzą szukać zniżki, a po drodze trafiają na coś innego i nie wracają. Kto ma kod, i tak znajdzie miejsce, żeby go wpisać. Widoczne pole to zwykle duży błąd.

Zamiast dużego pola daj link „Masz kod rabatowy?”, który rozwija pole.

## Czy pozwolić kupić bez konta?

**Tak. Przymus zakładania konta albo potwierdzania maila przed zakupem to błąd krytyczny.** Priorytetem jest zakup tu i teraz. Konto zaproponuj później, na przykład w mailu z potwierdzeniem zamówienia.

W badaniu [Baymard](https://baymard.com/blog/cart-abandonment-rate) 18% badanych w USA (bez osób tylko przeglądających) porzuciło zamówienie, bo sklep chciał konta. W [raporcie Gemius](https://gemius.com/documents/95/Raport_e-commerce_w_Polsce_2026.pdf) co czwarty Polak kupujący online wskazał rejestrację wśród powodów rezygnacji z zakupu albo zmiany sklepu.

## Jak ułożyć formularz zamówienia?

**Tak, żeby prosić tylko o to, co potrzebne, i pomagać przy każdym błędzie.** Według [Baymard](https://baymard.com/blog/cart-abandonment-rate) checkout może mieć tylko 12-14 elementów formularza (7-8 pól). Przeciętny sklep w USA pokazuje domyślnie ponad 23 elementy (ok. 15 pól).

- ułóż formularz w jednej kolumnie,
- sprawdzaj każde pole od razu po wyjściu z niego,
- przyjmuj tylko sensowne znaki, np. cyfry w telefonie,
- błąd pokazuj przy polu: co się stało i co zrobić, np. „Brakuje znaku @”,
- nie wypisuj listy błędów nad formularzem.

Brak sprawdzania na bieżąco, pola przyjmujące dowolne znaki i lista błędów na górze to duże błędy, a formularz w dwóch kolumnach to mały.

## Jakie błędy przy dostawie i płatności zatrzymują klienta?

**Te, przez które klient nie może wybrać dostawy albo nie zna kosztu do samego końca.** Łączną kwotę pokaż już w koszyku, bo 12% badanych w USA (bez osób tylko przeglądających) porzuciło zamówienie, gdy nie widziało jej z góry ([Baymard](https://baymard.com/blog/cart-abandonment-rate)).

- Dostawa rozbita na kilka stron (krytyczny): wybór dostawy, adres i paczkomat trzymaj na jednej stronie.
- Paczkomat wyszukiwany tylko po kodzie pocztowym (krytyczny): w mieście paczkomatów jest dużo, więc pozwól szukać po pełnym adresie i na mapie.
- Niejasne nazwy płatności (mały): raty oznacz jako raty, a BLIK pokaż z logo i poprawnie zapisaną nazwą.

## Jak opisać przycisk zamówienia?

**Przycisk musi jasno mówić, że kliknięcie oznacza obowiązek zapłaty.** Według [UOKiK](https://prawakonsumenta.uokik.gov.pl/pytania-i-odpowiedzi/prawo-do-informacji/) ten wymóg spełniają np. „zamówienie z obowiązkiem zapłaty”, „kup teraz”, „zapłać teraz” albo „potwierdź zakup”. „Zamów teraz” i samo „potwierdź” nie wystarczą, a bez takiej informacji umowa nie zostaje skutecznie zawarta. To nie jest porada prawna, więc przy wątpliwościach zapytaj prawnika.

## Które błędy naprawić najpierw?

**Zacznij od błędów krytycznych, potem napraw duże, a małe zostaw na koniec.** O kolejności decyduje też biznes: problem, który blokuje to, na czym sklep ma zarabiać, idzie na górę listy.

![Grafika: błędy koszyka i checkoutu ułożone według wagi](assets/tresc/koszyk-i-checkout/nr35-bledy-wg-wagi.png)

Jeżeli nie wiesz, czy wystarczy audyt, czy potrzebujesz testów z klientami, przeczytaj o [różnicy między audytem a testami](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html). O tym, co zmienia cenę, piszę w tekście [ile kosztuje audyt UX](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html).

## Jak poznać prawdziwy powód porzucenia?

**Zapytaj klienta o ostatni zakup, którego nie dokończył, bo wspomnienie konkretnej sytuacji mówi więcej niż opinia.** W [badaniu dla ERLI](https://krzysztofmiotk.pl/case-study-erli-customer-journey-map.html) tak rozmawialiśmy o powodach rezygnacji z zakupu, także o zakupach poza tą platformą.

## Najczęstsze pytania o porzucone koszyki

### Ile koszyków porzuca się przeciętnie?

Według Baymard ok. 70% (średnia z 50 badań). Porównuj się raczej z własnym wynikiem sprzed zmian.

### Lepsza jedna strona czy kilka kroków?

Podziel proces na kroki z łatwym przejściem dalej, ale wybór dostawy, adres i paczkomat zostaw razem.

### Czy próg darmowej dostawy pomaga?

Tak, gdy proponujesz pasujące produkty, które do niego doprowadzają. Komuś, komu brakuje 80 zł, nie pokazuj produktu za 62 zł, bo nie domknie progu.

## Źródła

**Dane i prawo**
- Baymard Institute, [Cart Abandonment Rate](https://baymard.com/blog/cart-abandonment-rate), 2026
- Gemius, [E-commerce w Polsce 2026](https://gemius.com/documents/95/Raport_e-commerce_w_Polsce_2026.pdf), 2026
- UOKiK, [prawo do informacji](https://prawakonsumenta.uokik.gov.pl/pytania-i-odpowiedzi/prawo-do-informacji/)

**Moje materiały**
- [Case study: ERLI, mapa drogi klienta](https://krzysztofmiotk.pl/case-study-erli-customer-journey-map.html)

