export default {
  title: 'Taktyka i strategia',
  subtitle: 'Motywy · Kombinacje · Plany',
  short: 'Taktyka',
  preface: `
# Przedmowa

Taktyka to sztuka wykorzystywania okazji, strategia – sztuka ich tworzenia. Pierwsza część tej książki pokazuje motywy taktyczne, od widełek po ofiarę, druga – zasady strategii: centrum, bezpieczeństwo króla, strukturę pionową, figury i plan. Przykłady sięgają od prostych motywów po pozycje, jakie mistrzowie muszą rozwiązywać przy szachownicy, a wiele z nich pochodzi ze słynnych partii. Jak zamienić przewagę na wygraną w końcówce, wyjaśnia *Elementarz końcówek*.
`,
  text: `
# Taktyka {taktyka}

Większość partii rozstrzyga taktyka: krótkie, wymuszone sekwencje, które zdobywają materiał albo dają mata. Powinieneś znać poniższe motywy i wypatrywać ich po każdym ruchu przeciwnika. Za niemal każdą kombinacją kryje się jeden z nich, często kilka naraz.

## Wartość bierek {wartość bierek; jakość}

Żeby policzyć materiał, bierkom przypisuje się wartość w pionach:

| Bierka | Wartość | Uwagi |
| Pion | 1 | zyskuje na wartości z każdym krokiem |
| Skoczek | 3 | silny w pozycjach zamkniętych |
| Goniec | 3 | nieco silniejszy w pozycjach otwartych |
| Wieża | 5 | potrzebuje otwartych kolumn |
| Hetman | 9 | wart mniej więcej tyle co dwie wieże |

Kto zdobywa wieżę za gońca albo skoczka, wygrywa *jakość*. Para gońców jest warta mniej więcej o pół piona więcej niż dwie przypadkowe lekkie figury. Wartości są tylko wskazówką: skoczek na silnym polu może zdziałać więcej niż zamknięta wieża, a pion na siódmej linii jest często wart tyle co figura. Liczy się to, co bierki mogą zrobić w danej pozycji.

## Jak znaleźć taktykę {ruchy kandydackie; niebroniona bierka}

Taktyka rodzi się ze słabości: z niebronionej bierki, zamkniętego króla, przeciążonego obrońcy. W każdej pozycji najpierw przyjrzyj się ruchom *forsującym*, bo zostawiają przeciwnikowi najmniej odpowiedzi:

- **Szachy**: każdy szach zasługuje na spojrzenie, nawet najmniej prawdopodobny.
- **Bicia**: co wisi? Co jest bronione raz, a atakowane dwa razy?
- **Groźby**: które ruchy coś atakują albo grożą matem?

Angielski arcymistrz John Nunn ukuł praktyczną regułę: *niebronione bierki spadają.* Bierki bez ochrony są celem niemal wszystkich widełek, przeszyć i ataków z odsłony. Pilnuj, żeby twoje bierki były bronione, a wśród bierek przeciwnika wypatruj tej, która tylko wydaje się bezpieczna.

Równie ważne jest spojrzenie na własną pozycję. Zanim wykonasz ruch, zapytaj się: czym zagrozi przeciwnik po moim ruchu? Wiele partii przegrywa się nie przez błyskotliwą kombinację, lecz przez przeoczone bicie. To ostatnie spojrzenie nazywa się *kontrolą bezpieczeństwa*.

## Widełki {widełki; podwójny atak}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | Skoczek na c7 atakuje jednocześnie króla i wieżę. Po ruchu króla wieża pada.

Jedna bierka atakuje naraz dwie bierki przeciwnika; uratować można tylko jedną. Widełki skoczka są szczególnie groźne, bo skoczek atakuje bierki, które nie mogą go zaatakować w odpowiedzi. Ale widełki dają też piony, hetmany i króle. Najczęściej podwójne ataki znajduje hetman, często w postaci szacha, który jednocześnie uderza w niebronioną bierkę.

Widełki skoczka na króla i hetmana nazywa się *królewskimi widełkami*, na króla, hetmana i wieżę – *rodzinnymi widełkami*. Żeby znaleźć widełki, szukaj pól, z których skoczek uderza w dwie cenne bierki, a potem zastanów się, jak się tam dostać, w razie potrzeby z ofiarą, która zwabi bierkę na właściwe pole.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | Trik z widełkami: po 4…Sxe4 5.Sxe4 d5 pion bierze na widełki gońca i skoczka, a czarne odzyskują figurę.

*Trik z widełkami* to typowy motyw debiutowy: pozornie oddajesz figurę i odzyskujesz ją widełkami pionowymi, często zdobywając przy okazji centrum.

## Związanie {związanie}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | Goniec z b5 wiąże skoczka c6 z królem.

Bierka nie może się ruszyć, nie odsłaniając cenniejszej bierki stojącej za nią. Jeśli z tyłu stoi król, związanie jest *absolutne*: związana bierka w ogóle nie może się ruszyć. Jeśli z tyłu stoi tylko hetman albo wieża, jest *względne*: ruch jest dozwolony, ale kosztuje materiał.

Związanie wykorzystuje się, atakując związaną bierkę jeszcze raz, najlepiej pionem, bo związana bierka nie może ustąpić. Strona związana z kolei próbuje związanie rozerwać: zasłania się bierką, schodzi z linii królem lub hetmanem albo przepędza pionem bierkę, która wiąże.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | Mat Legala: 5.Sxe5! Gxd1? 6.Gxf7+ Ke7 7.Sd5#.

Że związanie względne nie jest absolutne, pokazuje *mat Legala*, nazwany od francuskiego mistrza Legalla de Kermeur, który miał go zagrać około 1750 roku w Café de la Régence w Paryżu. Po 1.e4 e5 2.Sf3 d6 3.Gc4 Gg4 4.Sc3 g6? białe po prostu odchodzą związanym skoczkiem: 5.Sxe5! Jeśli czarne biorą hetmana, trzy białe lekkie figury dają mata. Lepsze jest 5…dxe5, ale po 6.Hxg4 białe zdobyły piona.

## Przeszycie {przeszycie; rentgen}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Po Gb2+ król musi zejść z przekątnej, a goniec bije hetmana na h8.

To odwrotność związania: cenniejsza bierka stoi z przodu, musi ustąpić, a bierka za nią ginie. Przeszycia powstają przede wszystkim na długich kolumnach i przekątnych, często z szachem królowi.

Pokrewny jest *rentgen*: bierka działa przez inną bierkę. Jeśli dwie białe wieże stoją jedna za drugą na kolumnie, tylna broni pola, które atakuje przednia, nawet jeśli przednia zostanie tam zbita.

## Atak z odsłony i podwójny szach {atak z odsłony; szach z odsłony; podwójny szach; młynek}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Sf6+ to podwójny szach: skoczek i wieża szachują jednocześnie, król musi się ruszyć.

Jeśli bierka odchodzi i otwiera linię innej bierce tego samego koloru, powstaje *atak z odsłony*: dwie groźby jednym ruchem. Jeśli odsłonięta bierka atakuje króla, jest to *szach z odsłony*. Odchodząca bierka może wtedy zrobić niemal wszystko, nawet zbić hetmana albo się poświęcić, bo przeciwnik musi najpierw odpowiedzieć na szacha. Jeśli szachują obie bierki, jest to *podwójny szach*: pomaga tylko ruch króla, ani bicie, ani zasłona nie wystarczą.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | Młynek: 1.Wxf7+ Kg8 2.Wg7+ Kh8 3.Wxb7+ i tak dalej.

Jego najsilniejszą formą jest *młynek*: wieża krąży między dwoma polami, dając na przemian szacha bezpośredniego i szacha z odsłony, i zgarnia bierkę za bierką. Najsłynniejszy przykład zagrał Carlos Torre w Moskwie w 1925 roku przeciwko byłemu mistrzowi świata Emanuelowi Laskerowi: po ofierze hetmana jego wieża samymi szachami wyczyściła pół siódmej linii.

## Odciągnięcie i zwabienie {odciągnięcie; zwabienie; przeciążenie}

*Odciągnięcie* odrywa obrońcę od jego zadania, na przykład ofiarą, którą musi przyjąć. *Zwabienie* zmusza bierkę przeciwnika do wejścia na niekorzystne pole, często króla w matową sieć. Jeśli bierka musi wypełniać dwa zadania naraz, jest *przeciążona* i zwykle może wypełnić tylko jedno. Mówi się wtedy o *przeciążeniu*.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | Ruch białych: czarny hetman musi pilnować e8. Po 19.Hc4! Hd7 20.Hc7! Hb5 21.a4! Hxa4 22.We4! Hb5 23.Hxb7! czarne się poddały.

Najsłynniejszym przykładem przeciążenia jest partia Adams – Torre, Nowy Orlean 1920, choć jej autentyczność budzi wątpliwości. Czarny hetman i wieża c8 muszą obie pilnować wieży e8, bo inaczej białe dają mata na ostatniej linii przez Wxe8+ i Wxe8. Białe oferują hetmana cztery razy z rzędu: za każdym razem nie można go zbić, bo bijąca bierka opuściłaby ostatnią linię. W końcu czarny hetman nie może już pilnować e8.

> Ofiara, której nie wolno przyjąć, bywa silniejsza niż ta, którą trzeba przyjąć: działa jak groźba, dopóki zostaje na szachownicy.

## Ruch pośredni {zwischenzug; ruch pośredni; pułapka słonia}

Zamiast od razu zagrać oczekiwaną odpowiedź, na przykład odbicie, wtrąca się najpierw silniejszy ruch: zwykle szacha albo groźbę, na którą przeciwnik musi odpowiedzieć. Znany jest też pod niemiecką nazwą *Zwischenzug*. Kto szuka *ruchów pośrednich*, często znajduje zwroty, które przeciwnik przeoczył.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | Pułapka słonia: czarne nie odbijają od razu, lecz najpierw grają 7…Gb4+!

Podręcznikowym przykładem jest *pułapka słonia* w gambicie hetmańskim: 1.d4 d5 2.c4 e6 3.Sc3 Sf6 4.Gg5 Sbd7 5.cxd5 exd5 6.Sxd5? Białe sądzą, że skoczek f6 jest związany. Ale po 6…Sxd5! 7.Gxd8 czarne nie odbijają hetmana; najpierw dają szacha 7…Gb4+! Po 8.Hd2 Gxd2+ 9.Kxd2 Kxd8 czarne mają figurę więcej.

## Zwolnienie pola i przesłonięcie {zwolnienie pola; przesłonięcie; desperado}

Przy *zwolnieniu pola* bierka odchodzi, często z szachem albo poświęcając się, żeby zwolnić pole lub linię dla innej bierki tego samego koloru. Typowy jest skoczek, który poświęca się na h6, żeby hetman mógł wejść na g7, albo pion, który rusza naprzód, by otworzyć przekątną gońcowi.

*Przesłonięcie* to odwrotność: stawia się bierkę między dwiema bierkami przeciwnika, które się wzajemnie bronią, albo między obrońcą a polem, którego musi pilnować. Często wystarczy ruch pionem, który zamyka przekątną.

*Desperado* to wreszcie bierka, która i tak jest stracona i przedtem sprzedaje się jak najdrożej: bije, co może, zanim sama zostanie zbita.

## Cichy ruch {cichy ruch}

Nie każda kombinacja składa się z szachów i bić. Czasem w środku kombinacji pada niepozorny ruch, który niczego nie bije i nie daje szacha, ale stwarza groźbę, przed którą nie ma już obrony. Takie *ciche ruchy* najtrudniej znaleźć, bo licząc warianty, patrzy się najpierw na ruchy forsujące, a przeciwnik równie łatwo je przeocza.

Typowy jest ruch, który odbiera królowi przeciwnika ostatnie pole ucieczki, odcina bierkę albo wprowadza do ataku kolejną bierkę. Gdy kombinacja prawie działa, warto zapytać: czy istnieje spokojny ruch, po którym przeciwnik nie może już nic zrobić? Ciche ruchy rozstrzygają też końcówki, na przykład ruchy wyczekujące, które stawiają przeciwnika w zugzwangu.

## Uwięzione bierki {uwięziona bierka}

Bierka, która nie ma już żadnego bezpiecznego pola, jest *uwięziona* i często jest stracona, choć nikt jej jeszcze nie atakuje. Najsłynniejszymi ofiarami są gońce, które biją piona na brzegu: po Gxa7 ruch …b6 odcina gońcowi drogę powrotu, a król albo wieża przychodzi go zabrać. W tym samym niebezpieczeństwie są skoczki na brzegu i hetmany, które wybierają się na polowanie na piony w głąb obozu przeciwnika.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | Goniec a7 jest uwięziony: pole b8 kontroluje król, a na b6 goniec zostałby zbity. Ruchem …Kb7 czarne idą po niego.

Zanim więc weźmiesz piona głęboko w obozie przeciwnika, zapytaj się, jak twoja bierka wróci. I odwrotnie: warto szukać ruchów, które odbierają bierce przeciwnika ostatnie pola.

## Typowe motywy matowe {motyw matowy; mat na ostatniej linii; mat zduszony; mat arabski; mat Anastazji; mat Bodena; mat epoletowy}

Niektóre motywy matowe powtarzają się tak często, że silny gracz rozpoznaje je na pierwszy rzut oka. Są celem wielu kombinacji: kto zna obraz, szuka do niego drogi.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Mat na ostatniej linii
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Mat zduszony

- *Mat na ostatniej linii*: król jest zamknięty za własnymi pionami, a wieża albo hetman dają mata na ostatniej linii. Zapobiega temu pole ucieczki, na przykład h3 albo h6 we właściwym momencie.
- *Mat zduszony*: skoczek matuje króla otoczonego własnymi bierkami.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Mat arabski
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Mat Anastazji

- *Mat arabski*: wieża i skoczek współpracują; skoczek broni wieży i pola ucieczki. Opisano go już w arabskich rękopisach średniowiecza.
- *Mat Anastazji*: skoczek na e7 odbiera królowi pola g6 i g8, a wieża matuje na kolumnie h. Nazwa pochodzi z powieści Wilhelma Heinsego z 1803 roku.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Mat Bodena
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Mat epoletowy

- *Mat Bodena*: dwa gońce na krzyżujących się przekątnych matują króla po długiej roszadzie. Nazwa pochodzi od Samuela Bodena, który zagrał go w 1853 roku.
- *Mat epoletowy*: własne wieże króla stoją po jego lewej i prawej stronie jak epolety i odbierają mu pola ucieczki.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Mat przy wsparciu piona
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | Po ofierze gońca grozi Hh7#.

- *Mat przy wsparciu piona*: pion na f6 broni hetmana na g7. Kto ma piona na f6 albo f3 przed królem przeciwnika, powinien zawsze pamiętać o tym obrazie.
- *Klasyczna ofiara gońca*: białe biją gońcem na h7 (Gxh7+ Kxh7), skaczą z szachem na g5 i wprowadzają hetmana na h5. Nazywa się ją też *greckim darem*; działa tylko wtedy, gdy brakuje skoczka f6, żaden obrońca pewnie nie kontroluje g5, a hetman szybko dociera na h5.

## Ofiara {ofiara; kombinacja; partia w operze}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | Partia w operze zakończyła się 16.Hb8+ Sxb8 17.Wd8#.

*Kombinacja* łączy kilka motywów, często z *ofiarą*: celowo oddaje się materiał, żeby odzyskać więcej albo dać mata. Najsłynniejszy przykład zagrał Paul Morphy w 1858 roku w loży paryskiej opery przeciwko księciu Karolowi Brunszwickiemu i hrabiemu Isouardowi: po ofierze hetmana dał mata ostatnią wieżą.

Rozróżnia się dwa rodzaje ofiar. Ofiara *obliczalna* prowadzi jasną sekwencją do mata albo zysku materiału; w gruncie rzeczy jest to odroczona wymiana. Ofiara *prawdziwa* natomiast oddaje materiał za korzyści, których nie da się przeliczyć do końca: przewagę w rozwoju, odsłoniętego króla, inicjatywę. Austriacki szachista atakujący Rudolf Spielmann, który napisał całą książkę o ofierze, miał zauważyć, że kombinacje Alechina widzi równie dobrze; tylko nigdy nie dostawał pozycji, w których były możliwe.

## Ratunek w ostatniej chwili {wieczny szach; pułapka patowa}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | Białe na posunięciu ratują się: 1.Hg8+! Kxg8 i białe mają pata.

Nawet ten, kto stoi źle, ma środki taktyczne. Najważniejszym z nich jest *wieczny szach*: jeśli król przeciwnika nie może uciec przed szachami, partia kończy się remisem. Równie zbawienna jest *pułapka patowa*. Jeśli ruszyć się może już tylko jedna twoja bierka, poświęcasz właśnie ją tak, by przeciwnik musiał ją zbić. Potem nie masz już żadnego ruchu i jest pat.

Na diagramie czarne mają wieżę więcej i wygrywają. Ale biały król nie może się ruszyć, a pion h2 jest zablokowany. Po 1.Hg8+! czarne muszą zbić hetmana i białe mają pata. Dlatego ten, kto ma przewagę, przed każdym ruchem sprawdza, czy nie pozwala przeciwnikowi na pata albo wiecznego szacha. Tutaj grasz białymi.

! play

## Liczenie wariantów {liczenie wariantów; ruchy kandydackie}

Kto chce zagrać kombinację, musi ją policzyć w głowie, nie dotykając bierek. Radziecki arcymistrz Aleksandr Kotow opisał w tym celu metodę, której uczy się do dziś:

- Najpierw znajdź wszystkie *ruchy kandydackie*, czyli ruchy, które w ogóle wchodzą w grę, i zapamiętaj je.
- Potem policz każdą gałąź raz, a dokładnie, zamiast skakać tam i z powrotem między wariantami.
- Na końcu każdego wariantu oceń powstałą pozycję i porównaj wyniki.
- Ruchy forsujące licz głębiej niż spokojne: po szachu przeciwnik ma mały wybór, po spokojnym ruchu – duży.

Musisz umieć wyobrazić sobie pozycję na końcu wariantu tak, jakby stała na szachownicy. Ta umiejętność rośnie z praktyką: przez zadania, odtwarzanie partii w pamięci i rozwiązywanie studiów. Dobrym nawykiem jest też, gdy znajdziesz wygrywający ruch, poszukać jeszcze lepszego. Powiedzenie przypisywane Emanuelowi Laskerowi ujmuje to tak: jeśli widzisz dobry ruch, szukaj lepszego.

## Mały quiz

Osiem pozycji, w których rozstrzyga motyw z tego rozdziału. Zadanie nie zdradza, który.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | Białe zdobywają materiał.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | Białe zdobywają materiał.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | Białe zdobywają materiał.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | Białe dają mata w dwóch ruchach.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | Białe zdobywają materiał.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | Białe dają mata w czterech ruchach.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | Czarne grają i zdobywają figurę.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | Ruch białych. Czarny hetman ma za dużo do zrobienia.

# Strategia {strategia}

Strategia to posiadanie planu. Bon mot przypisywany Ksaweremu Tartakowerowi ujmuje to tak: taktyka to wiedzieć, co robić, gdy jest coś do zrobienia; strategia to wiedzieć, co robić, gdy nie ma nic do zrobienia.

## Elementy pozycji {ocena pozycji; Steinitz}

Wilhelm Steinitz, pierwszy mistrz świata, jako pierwszy systematycznie rozłożył pozycję na jej elementy. Kto ma ruch i nie widzi taktyki, sprawdza je po kolei:

- **Materiał**: kto ma więcej i ile jest to warte w tej pozycji?
- **Bezpieczeństwo króla**: czyj król jest bardziej odsłonięty, kto może atakować?
- **Struktura pionowa**: gdzie są słabości, wolne piony, otwarte kolumny?
- **Aktywność bierek**: które bierki stoją dobrze, które źle, kto kontroluje ważne pola?
- **Przestrzeń i centrum**: kto ma więcej swobody ruchu?
- **Rozwój**: kto ma więcej bierek w grze, kto jeszcze nie zrobił roszady?

Z tych elementów Steinitz wyprowadził prawa, które obowiązują do dziś. Przewaga powstaje zwykle z wielu małych przewag gromadzonych jedna po drugiej. Tylko strona mająca przewagę może atakować – i musi, inaczej przewaga przepada. Strona słabsza broni się i czeka na swoją szansę. *Nierównowaga* pozycji, na przykład goniec przeciw skoczkowi albo przestrzeń przeciw solidnej strukturze, daje obu stronom ich plan.

## Centrum {centrum; przewaga przestrzeni; hipermodernizm}

Kto kontroluje centrum, ma więcej przestrzeni i szybciej przerzuca bierki na oba skrzydła. Bierki w centrum są bardziej ruchliwe: skoczek na e5 sięga ośmiu pól, na a1 tylko dwóch. Więcej przestrzeni oznacza też, że przeciwnikowi trudniej przegrupować siły.

Szkoła klasyczna skupiona wokół Siegberta Tarrascha żądała zajęcia centrum pionami. *Hipermoderniści* lat dwudziestych, przede wszystkim Aron Nimzowitsch i Richard Réti, pokazali, że centrum można też kontrolować z daleka, fianchettowanymi gońcami i skoczkami, by później zaatakować duże centrum pionowe. Oba poglądy należą dziś do wyposażenia każdego mistrza.

Ze względu na piony w centrum rozróżnia się:

- *Otwarte centrum*: piony centralne zostały wymienione. Liczy się rozwój i gra figurami; gońce i wieże stają się silne.
- *Zamknięte centrum*: piony są zablokowane. Gra przenosi się na skrzydła, skoczki zyskują na wartości, a plany dojrzewają powoli.
- *Ruchome centrum*: jedna strona może posuwać piony centralne i spychać przeciwnika; druga musi je zaatakować, zanim ruszą.
- *Napięte centrum*: piony stoją naprzeciw siebie bez wymiany. Kto we właściwej chwili rozładuje napięcie, często przejmuje inicjatywę.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | Zamknięte centrum z obrony królewsko-indyjskiej: białe atakują na skrzydle hetmańskim, czarne na królewskim.

## Przestrzeń i rozwój {rozwój; inicjatywa; tempo}

*Tempo* to jeden ruch. Kto traci tempa w debiucie, na przykład ruszając kilka razy tą samą bierką, zostaje w tyle w rozwoju, a to mści się zwłaszcza w pozycjach otwartych. Przewaga w rozwoju jest jednak przemijająca: trzeba ją wykorzystać, zanim przeciwnik nadrobi zaległości, zwykle przez otwarcie pozycji.

Kto ma *inicjatywę*, stwarza groźby, na które przeciwnik musi odpowiadać; to on wyznacza bieg wydarzeń. Inicjatywa jest często warta więcej niż pion. Przewaga przestrzeni daje miejsce twoim bierkom i krępuje bierki przeciwnika. Kto ma mało miejsca, powinien wymieniać bierki, bo każda wymiana czyni pozostałe bardziej ruchliwymi. Kto ma dużo miejsca, unika wymian.

## Bezpieczeństwo króla {bezpieczeństwo króla; szturm pionowy}

W debiucie i grze środkowej król w centrum szachownicy jest w niebezpieczeństwie. Po roszadzie chronią go jego piony. Nie posuwaj ich bez powodu, bo każdy ruch pionem tworzy dziury, w które mogą wtargnąć bierki przeciwnika. Dopiero w końcówce, gdy hetmany zeszły z szachownicy, król staje się silną, aktywną figurą.

Jeśli strony zrobiły roszady na przeciwne skrzydła, często decyduje tempo: kto pierwszy rzuci piony na króla przeciwnika, otwiera linie dla wież i hetmana. Taki *szturm pionowy* nic atakującego nie kosztuje, bo szturmujące piony nie bronią jego własnego króla. Jeśli obie strony zrobiły roszadę na to samo skrzydło, szturm pionowy jest ryzykowny, bo odsłania własnego króla.

Stara reguła mówi: atakuj na tym skrzydle, w które celuje twój łańcuch pionów. Biały łańcuch d4 i e5 celuje w skrzydło królewskie i tam leżą szanse białych. Przeciwnik szuka kontrgry po drugiej stronie.

## Roszady różnostronne {roszady różnostronne}

Gdy królowie wykonali roszady w różne strony, jeden krótką, a drugi długą, partia zwykle staje się ostra. Każda strona może pchać piony na króla przeciwnika, nie odsłaniając własnego. Zaczyna się wyścig: kto pierwszy otworzy linie przeciw wrogiemu królowi, często wygrywa partię.

W takich pozycjach każde tempo liczy się bardziej niż pion. Bez wahania poświęca się materiał, by otworzyć kolumnę, a broni się tylko tyle, ile trzeba, bo każdy ruch obronny hamuje własny atak. Znanym przykładem jest atak jugosłowiański przeciw Wariantowi smoczemu z *Leksykonu debiutów*: białe robią długą roszadę i ruszają pionami h i g, a czarne atakują na skrzydle hetmańskim.

## Pozycje otwarte i zamknięte {pozycja otwarta; pozycja zamknięta}

To, jak należy grać daną pozycję, zależy przede wszystkim od centralnych pionów. Jeśli zostały wymienione, pozycja jest *otwarta*: kolumny i przekątne są wolne, gońce i wieże dochodzą do głosu, a przewaga w rozwoju liczy się podwójnie, bo króla przeciwnika można szybko zaatakować. Tu liczy się każde tempo, a rozstrzyga taktyka.

Jeśli centralne piony są ze sobą zablokowane, pozycja jest *zamknięta*. Wtedy skoczki są często lepsze od gońców, gra toczy się wolniej, a obie strony manewrują za swoimi pionami. Plan wskazują łańcuchy pionów: gra się na tym skrzydle, w którego stronę wskazują własne piony, tak jak białe na skrzydle królewskim przy pionach na d4 i e5, i przygotowuje się podważenie, które otwiera grę tam, gdzie własne figury stoją lepiej.

Pomiędzy nimi leżą pozycje z *półotwartymi* kolumnami, czyli takimi, na których tylko przeciwnik ma jeszcze piona, jak kolumna c dla czarnych w obronie sycylijskiej.

## Struktura pionowa {struktura pionowa; piony zdwojone; pion izolowany; pion zacofany; wolny pion; wiszące piony; łańcuch pionów}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | Białe mają wolnego piona na a5, piony zdwojone na c2 i c3 oraz piona izolowanego na e4.

„Piony są duszą szachów” – napisał François-André Danican Philidor w 1749 roku. Ponieważ piony nie mogą się cofać, każda struktura pionowa trwa długo i kształtuje plany obu stron.

- *Piony zdwojone* stoją jeden za drugim na tej samej kolumnie i nie mogą się wzajemnie bronić. W zamian często otwierają kolumnę dla wieży.
- *Pion izolowany* nie ma własnych pionów na sąsiednich kolumnach; muszą go bronić figury, a pole przed nim staje się bazą dla przeciwnika.
- *Pion zacofany* został w tyle za sąsiadami i nie może bezpiecznie iść naprzód; pole przed nim często staje się forpostem przeciwnika.
- *Wiszące piony* to dwa piony obok siebie, powiedzmy na c4 i d4, bez sąsiadów. Są ruchliwe i kontrolują wiele pól, ale gdy jeden z nich pójdzie naprzód, powstają dziury.
- *Wolny pion* nie ma przed sobą pionów przeciwnika ani na swojej kolumnie, ani na sąsiednich. Wolne piony trzeba pchać!

## Izolowany pion hetmański {izolowany pion hetmański; blokada}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | Białe mają izolowanego piona hetmańskiego. Atakują; czarne blokują pole d5.

Jedna z najważniejszych struktur strategii szachowej powstaje z wielu debiutów, takich jak gambit hetmański, obrona Caro-Kann czy obrona francuska. Biały pion d4 nie ma sąsiadów. Ma to dwie strony.

Dla białych: pion kontroluje pola e5 i c5, na których sadowią się ich skoczki. Półotwarte kolumny c i e należą do ich wież. Białe mają więcej przestrzeni i zwykle szanse ataku na skrzydle królewskim. Często rozładowują napięcie przełomem d4-d5, który we właściwej chwili otwiera pozycję.

Dla czarnych: żaden biały pion nigdy nie zaatakuje pola d5 przed pionem. Czarne stawiają tam bierkę, najlepiej skoczka, który *blokuje* piona. Z każdą wymianą figur siła ataku białych słabnie, a w końcówce izolowany pion jest już tylko słabością. Nimzowitsch ujął to tak: najpierw powstrzymać, potem zablokować, potem zniszczyć.

## Łańcuchy pionów i atak mniejszości {łańcuch pionów; atak mniejszości; większość pionów}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | Obrona francuska: czarne atakują d4, podstawę białego łańcucha.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | Struktura karlsbadzka: białe planują b4 i b5.

*Łańcuch pionów* tworzą piony stojące ukośnie jeden za drugim i broniące się nawzajem, na przykład d4 i e5. Nimzowitsch uczył, że łańcuch należy atakować u *podstawy*, czyli w pion stojący najdalej z tyłu, bo gdy podstawa padnie, cały łańcuch traci oparcie. Dlatego w obronie francuskiej czarne atakują piona d4 ruchem …c5, a nie piona e5.

*Większość pionów* istnieje wtedy, gdy jedna strona ma na skrzydle więcej pionów niż druga. Zdrowa większość może wywalczyć wolnego piona, a większość na skrzydle hetmańskim jest szczególnie cenna w końcówce, bo jej wolny pion powstaje daleko od królów.

Co zaskakujące, czasem atakuje się *mniejszością*. W *ataku mniejszości* w strukturze karlsbadzkiej białe posuwają swoje dwa piony a i b przeciw trzem pionom czarnych a, b i c. Po b4-b5 i wymianie na c6 czarnym zostaje słaby pion na c6 albo d5, który białe figury następnie oblegają.

## Wolne piony {wolny pion; blokada; odległy wolny pion}

Wolny pion jest tym silniejszy, im dalej zaszedł. *Chroniony* wolny pion jest broniony przez własnego piona, *połączone* wolne piony bronią się nawzajem i razem trudno je zatrzymać. *Odległy* wolny pion stoi z dala od akcji i odciąga króla przeciwnika, podczas gdy twój król robi porządek na drugim skrzydle.

Przeciw wolnemu pionowi pomaga *blokada*: bierka staje przed nim i go zatrzymuje. Najlepszym blokerem jest skoczek, bo przed pionem nie traci nic ze swojej siły i stamtąd skacze dalej. Hetman albo wieża jako bloker to natomiast marnotrawstwo.

## Słabe pola {słabe pole; dziura; kompleks pól}

*Słabe pole* to pole, którego nie może już bronić własny pion. Jeśli leży na twojej połowie szachownicy, nazywa się je też *dziurą*: bierka przeciwnika może się tam usadowić na dobre. Dziury powstają z ruchów pionami, a ponieważ piony się nie cofają, zostają na zawsze.

Jeśli brakuje gońca, często słabe stają się wszystkie pola jego koloru: mówi się wtedy o słabym *kompleksie pól*. Kto na przykład wymieni czarnopolowego gońca po …g6, musi żyć z dziurami na f6 i h6, w które wdzierają się hetman albo skoczek przeciwnika.

## Dobre i złe gońce {zły goniec; para gońców; gońce różnopolowe}

Goniec, którego własne piony są unieruchomione na polach jego koloru, jest *zły*: gryzie granit. Stawiaj więc piony raczej na kolorze, którego twój goniec nie kontroluje. Oba gońce razem, *para gońców*, są w pozycjach otwartych często silniejsze niż goniec i skoczek, bo razem kontrolują pola obu kolorów.

*Gońce różnopolowe* mają dwa oblicza. W grze środkowej sprzyjają atakującemu, bo jego goniec atakuje pola, których goniec przeciwnika nigdy nie obroni. W końcówce natomiast często prowadzą do remisu, nawet przy dwóch pionach mniej, bo obrońca zamienia pola jednego koloru w twierdzę.

## Goniec przeciw skoczkowi {goniec przeciw skoczkowi}

To, czy silniejszy jest goniec, czy skoczek, zależy od pozycji. Goniec lubi pozycje otwarte z pionami na obu skrzydłach, bo przemierza szachownicę jednym ruchem. Skoczek lubi pozycje zamknięte i mocne punkty oparcia; może atakować pola obu kolorów i przeskakuje łańcuchy pionów.

Dobry skoczek na forpoście przeciw złemu gońcowi uwięzionemu za własnymi pionami to klasyczny obraz przewagi strategicznej. Z kolei goniec przeciw skoczkowi w końcówce z pionami na obu skrzydłach jest często zdecydowanie lepszy.

## Skoczki i forposty {forpost}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | Skoczek na d5 stoi na forpoście: broni go pion e4 i żaden czarny pion nie może go przepędzić.

Skoczki potrzebują mocnych punktów oparcia. *Forpost* to pole na połowie przeciwnika, którego broni twój pion i którego żaden pion przeciwnika nie może już zaatakować. Dla skoczka to idealne miejsce. Często warto zainwestować wiele ruchów, żeby doprowadzić tam skoczka, a wcześniej wymienić bierkę przeciwnika, która mogłaby kontrolować to samo pole.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | Z wariantu Swiesznikowa: skoczek na d5 i zacofany pion d6 nadają partii charakter.

## Wieże i otwarte kolumny {otwarta kolumna; półotwarta kolumna; siódma linia}

Wieże potrzebują otwartych kolumn, czyli kolumn bez pionów. Kolumna *półotwarta* ma tylko piony przeciwnika; wieża atakuje tam piona. Z otwartej kolumny wieże często wdzierają się na siódmą linię, gdzie atakują piony i zamykają króla przeciwnika na ostatniej linii. Dwie wieże na siódmej, *świnie*, jak mówi szachowy żargon, często rozstrzygają partię.

Jeśli nie ma otwartej kolumny, trzeba ją stworzyć, zwykle podważeniem pionowym. A jeśli otwarta kolumna należy do obu stron, przypada temu, kto pierwszy zdubluje na niej wieże albo opanuje pola wejścia.

## Profilaktyka {profilaktyka}

Nimzowitsch nazwał to *profilaktyką*: zapobieganie planom przeciwnika, zanim zdąży je zrealizować. Mistrz świata Tigran Petrosjan uczynił z niej cały styl, a Anatolij Karpow także był w niej mistrzem. Podstawowe pytanie brzmi: co zrobiłby mój przeciwnik, gdyby teraz był jego ruch? Często najlepszy ruch to taki, który krzyżuje ten plan, zamiast realizować własny.

Małym przykładem jest pole ucieczki h3, które zapobiega matowi na ostatniej linii i jednocześnie odbiera bierkom przeciwnika pole g4. Dużym przykładem jest skoczek, który okrężną drogą zajmuje pole, przez które przeciwnik inaczej by się przebił.

## Najgorsza bierka {najgorsza bierka}

Gdy nie widać ani ataku, ani kombinacji, pomaga proste pytanie: która z moich bierek stoi najgorzej? Goniec za własnymi pionami, skoczek na brzegu, wieża, która jeszcze nie bierze udziału w grze. Przeprowadź tę bierkę na lepsze pole, a często już z tego wynika plan na kolejne ruchy.

To samo pytanie zadaj w odniesieniu do przeciwnika: która z jego bierek jest słaba i jak nie dopuścić do tego, by się poprawiła? Wielu arcymistrzów wygrywa partie nie efektownymi ofiarami, lecz poprawiając swoje bierki ruch po ruchu, aż przeciwnikowi zabraknie dobrych ruchów.

## Wymiany i plan {wymiany; plan; zasada dwóch słabości}

Kto ma więcej materiału, powinien wymieniać figury, ale nie piony: im bardziej pusta szachownica, tym wyraźniej liczy się przewaga. Kto jest w gorszym położeniu, unika wymian i szuka komplikacji. Wymieniaj swoje złe bierki na dobre bierki przeciwnika i wymieniaj bierki, które bronią jego słabości. Zachowaj te, które atakują.

Każdy ruch powinien służyć planowi: stworzyć słabość i ją zaatakować, otworzyć kolumnę, poprawić własne bierki. Pytanie „Która moja bierka stoi najgorzej?” często prowadzi do najlepszego ruchu. Plan wyrasta z pozycji: gdzie są słabości? Których pól potrzebuję? Gdzie powinny stać moje bierki?

Pojedynczej słabości często da się bronić. *Zasada dwóch słabości* mówi: kto stworzy drugą słabość na drugim skrzydle, przeciąża obronę, bo bierki przeciwnika nie mogą być w dwóch miejscach naraz. Wiąże się z nią zasada, którą rozsławił trener Michaił Szereszewski w swojej książce o strategii końcówek: nie spiesz się! Kto ma przewagę, spokojnie poprawia pozycję, zanim zada decydujący cios, i nie daje przeciwnikowi żadnych szans na kontrgrę.

> Powiedzenie przypisywane Nimzowitschowi brzmi: groźba jest silniejsza od jej wykonania. Groźba krępuje przeciwnika; wykonana groźba go uwalnia.

## Ofiara jakości {ofiara jakości}

Oddanie wieży za gońca albo skoczka nazywa się *ofiarą jakości*. Taktycznie służy ona otwarciu ataku albo obnażeniu króla. Istnieje jednak także pozycyjna ofiara jakości: oddaje się jakość, bo lekka figura będzie potem silniejsza od wieży, na przykład skoczek na nieatakowalnym forpoście, albo dlatego, że struktura pionowa przeciwnika zostaje zrujnowana.

Mistrzem tej sztuki był Tigran Petrosjan. W turnieju pretendentów w Zurychu w 1953 roku, w partii z Samuelem Reshevskym, zaoferował jakość ruchem 25…We6, aby przeprowadzić skoczka na d5 i zablokować białe piony centralne. Od tamtej pory ten ruch jest wzorem ofiary, która nie daje ataku, lecz lepszą pozycję.

## Od gry środkowej do końcówki {uproszczenie}

Wiele partii rozstrzyga się w przejściu do końcówki. Zanim wymienisz, wyobraź sobie końcówkę, która powstanie: czy król jest aktywny? Czy jest odległy wolny pion? Czy goniec jest dobry, czy zły? Pion więcej prawie zawsze wygrywa końcówkę pionową, często nie wygrywa końcówki wieżowej, a rzadko taką z gońcami różnopolowymi.

Kto ma przewagę, upraszcza grę do końcówki, którą zna na pewno. Dlatego nauka końcówek opłaca się nawet tym, którzy wolą atakować: kto wie, które końcówki są wygrane, wie też, do jakich wymian dążyć w grze środkowej. Więcej o tym w *Elementarzu końcówek*.
`,
};
