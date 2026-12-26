Okienko na stronie zbiera zapisy. Tylko co zasłania i czy nie wyskakuje akurat wtedy, gdy klient chce kupić?

W jednym ze sklepów z naszego przeglądu wystarczyło kliknąć „Dodaj do koszyka”, żeby od razu wyskoczyło okno z voucherem za zapis do newslettera. Klient właśnie dodał produkt do koszyka, a sklep już prosił go o e-mail.

## Kiedy pop-up szkodzi sprzedaży?

**Gdy zasłania to, po co klient przyszedł, albo przerywa mu zakup.**

Pop-up to okienko, które wyskakuje nad treścią strony. Według Google natrętne okna na całą stronę albo na jej część [zasłaniają treść, zwykle w celach promocyjnych](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials). Kłopotem bywa już jedno, a kilka z rzędu tym bardziej. Nakładką nazywam dalej wszystko, co tak przykrywa stronę, także czat, widżet opinii i pływające ikony.

## W ilu sklepach nakładka była jednym z najważniejszych błędów?

**W 29 z 87 polskich sklepów pop-up, czat albo widżet trafił na listę najważniejszych błędów karty produktu.**

Na przełomie 2026 i 2027 roku przejrzeliśmy po jednej karcie produktu w każdym sklepie, na telefonie i komputerze. Były to głównie sklepy z książkami, modą i wyposażeniem domu. To ocena ekspercka: dla każdego sklepu wybraliśmy kilka najważniejszych błędów, więc sklepów z nakładką mogło być więcej. W 8 sklepach okno z newsletterem albo kodem zakrywało całą kartę, a w 3 z nich nawet po kliknięciu „Do koszyka”.

## Co okienka zasłaniają i kiedy wyskakują?

**Zasłaniają cenę, przycisk, wariant albo dostawę, a wyskakują na wejściu, przy czytaniu i po „Do koszyka”.**

![Schemat telefonu z miejscami, których okienko nie może zasłaniać: nazwa produktu, cena, warianty, przycisk „Dodaj do koszyka”, dostawa i zwrot](assets/tresc/pop-up-na-stronie/nr67-strefy.png)

Kiedy wyskakują:

- **Na wejściu.** Zaraz po banerze cookies pojawia się drugie okno z rabatem za e-mail. Albo prośba o powiadomienia i pełnoekranowy newsletter jedno po drugim. Bywa, że okno wyskakuje po około 10 sekundach i zasłania przycisk zakupu. Jedno okno z kodem nie pozwalało kliknąć „Dodaj do koszyka”, dopóki było otwarte.
- **W trakcie czytania.** Pełnoekranowe okno wyskakuje, gdy klient czyta opis.
- **Po „Do koszyka”.** Formularz zapisu albo newsletter na panelu koszyka.

Co wisi na karcie cały czas:

- **Czat i asystent.** Potrafią otwierać się same i zasłaniać cenę, dostawę, rozmiar albo przycisk.
- **Widżety opinii i odznaki.** Mają przekonać do zakupu, a zasłaniają cenę, przycisk albo informację o dostawie.
- **Drobiazgi.** W jednym sklepie znaczki zasłaniały nazwę produktu. W innym dwa paski na dole zabierały około jednej piątej ekranu.

To wycinek, przykładów było więcej.

## Czym zastąpić okienko, które przeszkadza w zakupie?

**O e-mail proś, gdy klient obejrzy 2-3 strony albo zbiera się do wyjścia, a kod pokaż jako pasek pod ceną.**

| Moment | Co widzieliśmy | Co zamiast |
|---|---|---|
| Na wejściu | rabat za e-mail tuż po banerze cookies albo okno z kodem | kod jako pasek pod ceną, okno z zapisem po 2-3 stronach albo przy wyjściu, po zamknięciu 30 dni przerwy |
| W trakcie czytania | pełny ekran nad opisem | okno przy wyjściu albo po zakupie, na karcie mały pasek |
| Po „Do koszyka” | voucher za zapis do newslettera | potwierdzenie z progiem darmowej dostawy, a voucher w koszyku |
| Cały czas | dymek czatu na cenie albo przycisku | na karcie produktu sama mała ikona czatu, nad paskiem zakupu |

Nielsen Norman Group za złe wzorce uznaje [prośbę o e-mail, zanim ktoś cokolwiek zrobi, i okna jedno po drugim](https://www.nngroup.com/articles/popups/). Google radzi, żeby zamiast pełnoekranowych okien używać małych banerów, także przy zapisie na newsletter. Potwierdzenie dodania do koszyka to dobre okno, tylko nie dawałbym w nim prośby o e-mail. W sklepie z początku tekstu radziliśmy przenieść voucher do koszyka, do tego samego zamówienia.

## Czy okienko może się opłacać?

**Tak, jeżeli zamówienia z zapisów dają więcej, niż kosztują zakupy stracone przez okno.**

„Ale z okienka mam zapisy”. Częściowo masz rację, tylko **zapis to jeszcze nie zakup**. Zrób test A/B: część klientów widzi okno, część nie, a Ty porównujesz dodania do koszyka i zakupy. Potem policz zamówienia z adresów zebranych przez okno. Jeżeli nie nadrabiają straconych zakupów, wyłącz okno.

Okienko bywa też narzędziem badawczym. W projekcie dla dużego e-commerce rozesłaliśmy ankietę przez okienko na stronie i mailing, a w [kilka dni odpowiedziało blisko 2000 osób](https://krzysztofmiotk.pl/artykul-jak-zbadac-lojalnosc-klientow.html).

## Czy pop-up szkodzi pozycji w Google?

**Może, gdy pop-up zasłania treść.**

Google [zapowiedział](https://developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on) to już w 2016 roku. Od 10 stycznia 2017 roku strony z trudno dostępną treścią po wejściu z wyników na telefonie mogą być niżej. Dzisiejsza dokumentacja mówi szerzej: natrętne okna utrudniają Google zrozumienie strony i mogą pogorszyć wyniki w wyszukiwarce. Okna wymagane przez prawo, na przykład potwierdzenie wieku, są z tej zasady wyłączone.

## Jak sprawdzić okienka we własnym sklepie?

**Raz w miesiącu przejdź ścieżkę na telefonie w oknie incognito.**

1. Wejdź z reklamy na kartę produktu i policz, ile okien wyskoczy, zanim zobaczysz cenę.
2. Przeczytaj opis i zobacz, co wyskoczy w trakcie.
3. Sprawdź, co każde zasłania: nazwę, cenę, wariant, przycisk albo dostawę.
4. Dodaj produkt do koszyka i zobacz, co się pojawi.
5. Sprawdź, czy każde okno zamkniesz jednym dotknięciem, krzyżykiem albo wyraźnym przyciskiem.
6. W nagraniach sesji, na przykład w Microsoft Clarity, zobacz, czy ludzie zamykają okna, czy przewijają dalej.

Nagrania pokażą, co ludzie robią, a dlaczego tak robią, usłyszysz w [testach z użytkownikami](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html). Jeżeli wolisz, żeby ktoś przeszedł tę ścieżkę za Ciebie, robimy [audyty UX](https://krzysztofmiotk.pl/audyt-ux.html). Napisałem też, [ile taki audyt kosztuje](https://krzysztofmiotk.pl/artykul-ile-kosztuje-audyt-ux.html).

## Najczęstsze pytania o pop-upy

### Czy czat na stronie to też nakładka?

Tak, bo zasłania część strony. Kłopot zaczyna się, gdy zakrywa cenę, przycisk albo wybór wariantu.

### Ile okienek z rzędu to za dużo?

Więcej niż jedno. W badaniu Nielsen Norman Group po serii okienek uczestnik cisnął telefonem przez stół.

### Czy okno po „Do koszyka” przeszkadza?

Zależy, co w nim jest. Potwierdzenie z progiem darmowej dostawy jest w porządku, a prośbę o e-mail lepiej przenieść do koszyka.

### Co to jest exit intent?

To moment, w którym klient zbiera się do wyjścia. Okno pokazane wtedy bywa lepsze niż to, które wita go na wejściu.

### Czy baner cookies liczy się jako błąd?

Samego banera nie liczymy. Ikonę cookies zgłaszamy, gdy zasłania cenę albo nazwę produktu.

## Które sklepy przejrzeliśmy?

Poniżej wszystkie 87 sklepów z przeglądu, żeby każdy z nich mógł sam zajrzeć na swoją kartę produktu. Lista nie przypisuje żadnemu z nich konkretnego błędu z tego tekstu.

**Księgarnie (40):** Arkady, Armoryka, Beck, Bookland, Bosz, Czarne, Dadada, Dedalus, Gandalf, GW Foksal, Helion, Inbook, Jaguar, Języki Obce, Kraina Książek, Księgarnia PWN, Labotiga, Madbooks, Media Rodzina, Megaksiążki, Muza, Nasza Księgarnia, Pascal, Poczytaj, Prószyński, Publio, Rebis, Skupszop, Sonia Draga, Świat Książki, Tezeusz, Tolle, Vesper, WAM, Woblink, Wydawnictwo Literackie, Wydawnictwo NieZwykłe, Wydawnictwo Poznańskie, Zielona Sowa, Znak.

**Moda (32):** Alpinus, Batycki, Bialcon, Bizuu, Brubeck, Butsklep, Carpatree, Denley, Esotiq, Filippo, Gaia, Gatta, Gym Glamour, Kazar, Kinga, Kubota, Lavard, Maciejka, Molton, Mr Gugu, Muuv, Nescior, NOQ, Obsessive, Ochnik, Ombre, Pako Lorente, Patrizia Aryton, Pawo, Recman, Self, Top Secret.

**Dom i sen (12):** 4wall, Bimago, Customform, Deep Sleep System, Dekoria, Janpol, Le Pukka, Meblobranie, MK Foam, Nobonobo, Saketos, Signal Meble.

**Inne branże (3):** apteka.online, Erospace, Lomiya.

## Źródła

### Zasady i badania

- [Google Search Central, „Avoid intrusive interstitials and dialogs”](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials)
- [Google Search Central Blog, „Helping users easily access content on mobile”, 2016](https://developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on)
- [Nielsen Norman Group, „Popups: 10 Problematic Trends and Alternatives”, 2019](https://www.nngroup.com/articles/popups/)

### Z moich artykułów

- [Lojalni czy tylko bogaci? Jak zbadać lojalność klientów](https://krzysztofmiotk.pl/artykul-jak-zbadac-lojalnosc-klientow.html)
- [Audyt UX czy testy z użytkownikami?](https://krzysztofmiotk.pl/artykul-audyt-ux-czy-testy-z-uzytkownikami.html)

### Na mojej stronie

- [Audyt UX](https://krzysztofmiotk.pl/audyt-ux.html)
