export default {
  title: 'Podstawy szachów',
  subtitle: 'Szachownica · Bierki · Zasady · Notacja',
  short: 'Podstawy',
  preface: `
# Przedmowa

Ta książka wyjaśnia szachy od podstaw: szachownicę i bierki, posunięcia specjalne, szacha, mata i remis, notację oraz zachowanie przy szachownicy na turnieju. Aby szybko sprawdzić jakąś zasadę, sięgnij po leżącą obok książeczkę z przepisami; aby nauczyć się więcej, sięgnij po *Taktykę i strategię*.

Aby przewrócić stronę, kliknij prawą lub lewą stronę albo użyj klawiszy strzałek. Kółko myszy przybliża książkę i znów ją oddala. Kliknięcie hasła w spisie treści lub w indeksie otwiera jego stronę; Home prowadzi do spisu treści, End do indeksu. Czerwona wstążka zaznacza miejsce, w którym skończyłeś.
`,
  text: `
# Gra

Szachy to gra dla dwóch graczy, którzy wykonują posunięcia na zmianę. Nie ma w niej przypadku: wygrywa ten, kto lepiej planuje i dokładniej liczy. Właśnie dlatego fascynuje ludzi od ponad tysiąca lat.

## Szachownica i pola {szachownica; pole; kolumna; linia; przekątna}

Gra się na szachownicy z 64 pól, na przemian jasnych i ciemnych. Kładzie się ją tak, by każdy gracz miał jasne pole w najbliższym prawym rogu. Stąd zasada: „jasne pole po prawej”.

Pionowe rzędy pól nazywa się *kolumnami* i oznacza literami od a do h; poziome nazywa się *liniami* i numeruje od 1 do 8, licząc od strony białych. Dzięki temu każde pole ma własną nazwę: e4 leży na kolumnie e i czwartej linii. Ukośne rzędy pól tego samego koloru nazywa się *przekątnymi*.

## Pozycja wyjściowa {pozycja wyjściowa}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | Pozycja wyjściowa. W prawym dolnym rogu leży jasne pole.

Na początku białe figury stoją na pierwszej linii, a przed nimi, na drugiej, osiem białych pionów. Czarne ustawiają się lustrzanie na ósmej i siódmej linii. Od zewnątrz do środka stoją wieża, skoczek i goniec, a pośrodku hetman i król. Hetman stoi na polu swojego koloru: biały hetman na jasnym polu d1, czarny na ciemnym polu d8.

## Cel {cel gry; bicie}

Białe zaczynają, potem gracze wykonują posunięcia na zmianę, za każdym razem dokładnie jedno. Żadna bierka nie może wejść na pole zajęte przez bierkę własnej strony. Jeśli wchodzi na pole zajęte przez bierkę przeciwnika, ta zostaje *zbita* i zdjęta z szachownicy.

Celem jest zamatowanie króla przeciwnika: zaatakowanie go tak, by w żaden sposób nie mógł uniknąć ataku. Samego króla nigdy się nie bije, bo partia kończy się wcześniej. Partię może też rozstrzygnąć poddanie się albo przekroczenie czasu; może się też zakończyć bez zwycięzcy, *remisem*.

# Bierki {ruchy bierek}

Każda bierka porusza się na swój sposób. Poza skoczkiem żadna bierka nie może przeskakiwać innych: jej droga kończy się przed bierką własnej strony albo na bierce przeciwnika, którą bije.

## Król {król}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | Król z d4 dosięga ośmiu pól.

Król porusza się o jedno pole w dowolnym kierunku. Nie może jednak nigdy wejść na pole atakowane przez bierkę przeciwnika, bo sam nie może wystawić się na szacha. Dlatego też dwa króle nigdy nie mogą stać obok siebie. Raz w partii może wykonać roszadę razem z wieżą; jak, wyjaśnia następny rozdział.

## Hetman {hetman}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | Hetman z d4 kontroluje 27 pól.

Hetman jest najsilniejszą bierką. Porusza się po linii prostej (poziomo, pionowo lub po przekątnej) o dowolną liczbę pól, dopóki droga jest wolna. Właśnie dlatego, że tak wiele potrafi, nie powinien wychodzić zbyt wcześnie: inaczej słabsze figury go przeganiają i zyskują tempo.

## Wieża {wieża}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | Wieża z d4 dosięga 14 pól.

Wieża porusza się poziomo lub pionowo o dowolną liczbę pól. Pełnię swojej siły pokazuje na otwartych kolumnach i na siódmej linii; w końcówce często jest najważniejszą figurą.

## Goniec {goniec}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | Goniec z d4 dosięga 13 pól, wszystkich tego samego koloru.

Goniec porusza się po przekątnej o dowolną liczbę pól. Dlatego zawsze zostaje na kolorze, na którym zaczyna: każdy gracz ma gońca jasnopolowego i ciemnopolowego.

## Skoczek {skoczek}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | Skoczek z d4 dosięga ośmiu pól.

Skoczek porusza się po literze L: dwa pola prosto i jedno w bok. To jedyna bierka, która przeskakuje inne, i każdym ruchem zmienia kolor pola. Na brzegu traci dużą część swojej siły; stąd powiedzenie, że skoczek na skraju to słaby skoczek.

## Pion {pion}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | Pion z d2 może pójść o jedno albo dwa pola; pion z e5 może pójść na e6 albo bić na d6 lub f6.

Pion porusza się o jedno pole prosto do przodu, nigdy do tyłu. Ze swojego pola wyjściowego może też od razu pójść o dwa pola. Bije jednak inaczej, niż się porusza: na ukos do przodu, na jedno z dwóch sąsiednich pól. Jeśli tuż przed nim stoi jakaś bierka, jest zablokowany.

Co się dzieje, gdy pion dojdzie do ostatniej linii, i jak bije w przelocie, wyjaśnia następny rozdział.

## Wartość bierek {wartość bierek; materiał; jakość}

Przy wymianach liczy się w przybliżeniu w pionach:

| Bierka | Wartość |
| Pion | 1 |
| Skoczek | 3 |
| Goniec | 3 |
| Wieża | 5 |
| Hetman | 9 |
| Król | bezcenny |

Zdobycie wieży za gońca lub skoczka nazywa się wygraniem *jakości*. Liczby są tylko wskazówką: aktywna figura może być warta znacznie więcej niż zamknięta.

## Bierki w zespole {bateria; współpraca bierek}

Pojedyncza bierka rzadko wiele zdziała; bierki stają się silne dopiero razem. Gdy hetman i goniec stoją jeden za drugim na przekątnej albo dwie wieże na kolumnie, mówi się o *baterii*: tylna bierka wzmacnia przednią i razem atakują to samo pole dwa razy. Tak hetman i goniec celują razem w h7 albo dwie zdwojone wieże wdzierają się otwartą kolumną.

Również w obronie liczy się współpraca: bierki, które nawzajem się bronią, trudno zaatakować, a niebroniona bierka jest łatwym celem. Stąd praktyczna zasada: każda bierka powinna być broniona albo mieć zadanie.

# Posunięcia specjalne

Trzy zasady uzupełniają ruchy bierek: roszada, bicie w przelocie i promocja.

## Roszada {roszada; krótka roszada; długa roszada}

Raz w partii król i wieża mogą poruszyć się razem: król idzie o dwa pola w stronę wieży, a wieża przeskakuje na pole, przez które król właśnie przeszedł. Po *krótkiej roszadzie* (0-0) biały król stoi na g1, a wieża na f1; po *długiej roszadzie* (0-0-0) król stoi na c1, a wieża na d1. To samo dotyczy czarnych na ósmej linii.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Po krótkiej roszadzie.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Po długiej roszadzie.

Roszada jest dozwolona tylko wtedy, gdy

- ani król, ani biorąca w niej udział wieża jeszcze się nie ruszały,
- wszystkie pola między królem a wieżą są wolne,
- król nie jest szachowany,
- król nie przechodzi przez pole atakowane przez bierkę przeciwnika ani na nim nie staje.

Wieża natomiast może być atakowana, a przy długiej roszadzie może też przejść przez atakowane pole. W Marble Chess roszadę wykonuje się, przesuwając króla o dwa pola albo prosto na wieżę.

> W Chess960 król i wieże zaczynają na innych polach. Po roszadzie stoją jednak dokładnie tak jak w szachach klasycznych: król na g1 i wieża na f1 albo król na c1 i wieża na d1.

## Bicie w przelocie {bicie w przelocie}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Czarne właśnie zagrały d7-d5. Białe mogą zagrać exd6 e.p. i zdjąć z szachownicy piona d5.

Jeśli pion posunie się o dwa pola ze swojego pola wyjściowego i stanie tuż obok piona przeciwnika, ten może go zbić tak, jakby posunął się tylko o jedno pole. Wolno to zrobić tylko w bezpośrednio następnym posunięciu; potem prawo wygasa. W notacji często dopisuje się „e.p.”, od francuskiego *en passant*, „w przelocie”.

## Promocja {promocja; promocja niepełna}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | Pion idzie na e8 i staje się hetmanem: e8=H.

Gdy pion dojdzie do ostatniej linii, w tym samym posunięciu zamienia się w hetmana, wieżę, gońca lub skoczka swojego koloru. Gracz wybiera dowolnie, niezależnie od tego, jakie bierki są jeszcze na szachownicy. Zwykle bierze się hetmana. *Promocja niepełna* na skoczka lub wieżę może być potrzebna, by uniknąć pata albo wygrać od razu z szachem. W Marble Chess cztery figury do wyboru unoszą się nad pionem.

# Szach, mat i remis

## Szach {szach}

Gdy bierka atakuje króla przeciwnika, ten król jest *szachowany*. Na szacha trzeba odpowiedzieć od razu, na jeden z trzech sposobów:

- król odchodzi na bezpieczne pole,
- szachująca bierka zostaje zbita,
- między nie wstawia się bierkę (przeciw skoczkom i pionom to nie działa).

Posunięcie, które zostawia własnego króla w szachu albo wystawia go na szacha, jest niedozwolone.

## Mat {mat; mat głupca}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | Mat głupca: hetman z h4 matuje białego króla.

Jeśli na szacha nie da się odpowiedzieć żadnym z tych sposobów, król dostał *mata* i partia jest przegrana. Najkrótszy możliwy mat to mat głupca, po zaledwie dwóch posunięciach: 1.f3 e5 2.g4 Hh4#.

## Pat {pat}

@ k7/8/1Q6/8/8/8/8/7K | | | Czarne są na posunięciu, nie są szachowane i nie mogą się ruszyć: pat.

Jeśli gracz na posunięciu nie ma żadnego prawidłowego ruchu, ale nie jest szachowany, jest *pat*. Partia od razu kończy się remisem, nawet jeśli przeciwnik miał dużą przewagę. Uważaj więc, zwłaszcza w końcówce z dużą ilością materiału.

## Remis {remis; trzykrotne powtórzenie; zasada 50 posunięć; niewystarczający materiał}

Partia kończy się remisem, gdy

- obaj gracze zgodzą się na remis,
- gracz na posunięciu ma pata,
- ta sama pozycja powstanie po raz trzeci przy tym samym graczu na posunięciu (trzykrotne powtórzenie),
- żadna strona nie ruszyła pionem ani niczego nie zbiła w swoich ostatnich pięćdziesięciu posunięciach (zasada 50 posunięć),
- żadna strona nie może już dać mata, jak przy królu przeciw królowi albo królu z gońcem lub skoczkiem przeciw królowi (niewystarczający materiał).

Na turniejach powtórzenia lub zasady 50 posunięć trzeba się domagać u sędziego; Marble Chess sam wykrywa takie przypadki i kończy partię.

## Przekroczenie czasu {przekroczenie czasu; czas do namysłu}

Przy grze z zegarem przegrywa ten, komu pierwszemu skończy się czas. Jest jeden wyjątek: jeśli przeciwnik pozostałymi bierkami nie może już dać mata żadną serią posunięć, partia kończy się remisem.

## Mały quiz

Dwie pozycje do samodzielnego rozwiązania. „Rozwiąż” ustawia zadanie na szachownicy; potem jest ono również w twoim treningu.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | Białe dają mata w jednym posunięciu.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | Białe dają mata. Uwaga na pata!

# Notacja {notacja}

Notacja pozwala zapisywać partie, odtwarzać je i przekazywać dalej. Dziś wszędzie używa się *notacji algebraicznej*.

## Bierki i pola {notacja algebraiczna}

Posunięcie opisuje się przez bierkę i pole, na które idzie, na przykład Sf3: skoczek idzie na f3. Bierki skraca się wielkimi literami; ruchy pionów nie mają litery, więc „e4” oznacza, że pion idzie na e4.

| Bierka | Po polsku | Po angielsku |
| Król | K | K |
| Hetman | H | Q |
| Wieża | W | R |
| Goniec | G | B |
| Skoczek | S | N |

## Znaki {znaki notacji}

- **x** oznacza bicie, jak w Gxf7. Bijący pion podaje swoją kolumnę: exd5
- **+** oznacza szacha, jak w Hh5+
- **#** oznacza mata, jak w Hxf7#
- **0-0** i **0-0-0** to krótka i długa roszada
- **e8=H** to promocja na hetmana
- **e.p.** oznacza bicie w przelocie

Jeśli dwie bierki tego samego rodzaju mogą wejść na to samo pole, dodaje się kolumnę lub linię, z której rusza bierka: Sbd2 oznacza, że skoczek z kolumny b idzie na d2; W1e2 – że wieża z pierwszej linii idzie na e2.

## Znaki oceny {znaki oceny}

Komentatorzy oceniają posunięcia znakami interpunkcyjnymi:

| Znak | Znaczenie |
| ! | dobre posunięcie |
| !! | znakomite posunięcie |
| ? | błąd |
| ?? | podstawka |
| !? | ciekawe posunięcie |
| ?! | wątpliwe posunięcie |

Analiza w Marble Chess oznacza niedokładności znakiem ?!, błędy znakiem ?, a podstawki znakiem ??.

## Czytanie partii {blankiet; mat szewski}

Posunięcia numeruje się parami, najpierw ruch białych, potem czarnych. Słynnym przykładem jest mat szewski, na który nabrało się wielu początkujących:

1.e4 e5 2.Gc4 Sc6 3.Hh5 Sf6?? 4.Hxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | Po 4.Hxf7# król nie może zbić hetmana, bo chroni go goniec z c4.

Przy szachownicy obaj gracze zapisują partię na *blankiecie*, tak jak pióro w Marble Chess zapisuje każde posunięcie na kartce obok szachownicy.

## PGN i FEN {PGN; FEN}

W komputerze partie zapisuje się zwykle w formacie *PGN* (Portable Game Notation): najpierw wiersze nagłówka, takie jak \`[White "Morphy"]\` i \`[Result "1-0"]\`, potem posunięcia. Pojedynczą pozycję opisuje w jednym wierszu *FEN* (Forsyth-Edwards Notation), na przykład pozycję wyjściową:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

W archiwum Marble Chess możesz importować partie PGN i kopiować dowolną partię jako PGN; w edytorze pozycji wpisujesz FEN.

# Przy szachownicy

Kto gra w klubie albo na turnieju, spotyka kilka zasad i zwyczajów, które wykraczają poza ruchy bierek.

## Dotknięta bierka {dotknięta bierka; j’adoube}

Jeśli jesteś na posunięciu i celowo dotkniesz własnej bierki, musisz nią zagrać; jeśli dotkniesz bierki przeciwnika, musisz ją zbić, o ile możesz. Puszczona bierka zostaje tam, gdzie stoi. Jeśli chcesz tylko poprawić bierkę, najpierw to zapowiedz: „poprawiam”, po francusku *j’adoube*.

## Zegar szachowy {zegar szachowy; czas dodawany; blitz; szachy szybkie}

Na turniejach każdy gracz ma swój własny czas do namysłu. Po posunięciu naciskasz zegar tą samą ręką, co uruchamia czas przeciwnika. Przy *czasie dodawanym*, np. „15+10”, po każdym posunięciu dochodzą dodatkowe sekundy. Partie dzieli się na bullet (poniżej trzech minut), blitz (do dziesięciu minut), szachy szybkie (poniżej godziny) i partie klasyczne, które mogą trwać kilka godzin.

## Fair play {etykieta; propozycja remisu; poddanie partii}

- Przed partią i po niej gracze podają sobie ręce.
- W trakcie partii nie rozmawia się z przeciwnikiem i mu nie przeszkadza.
- Pomoce takie jak książki, notatki czy komputery są zabronione.
- Remis proponuje się po wykonaniu swojego posunięcia, a przed naciśnięciem zegara.
- Aby się poddać, mówi się to albo przewraca własnego króla.
- Nieprawidłowe posunięcie cofa się; na turniejach kosztuje ono czas, a drugie przegrywa partię.

# Jak grać dobrze

Kto zna przepisy, umie grać w szachy; grać dobrze to co innego. Ten rozdział daje ci kilka drogowskazów, które pomagają od pierwszego dnia.

## Trzy fazy partii {fazy partii}

Partia ma trzy etapy, które przechodzą jeden w drugi. W *debiucie* obie strony wprowadzają bierki do gry, chowają króla w bezpieczne miejsce i walczą o centrum. W *grze środkowej* większość bierek jest jeszcze na szachownicy; tu rozstrzygają plany, ataki i kombinacje. W *końcówce* zostaje niewiele bierek, król staje się figurą bojową, a piony ścigają się do promocji. *Leksykon debiutów*, *Taktyka i strategia* oraz *Elementarz końcówek* poświęcają każdy jedną książkę jednemu z tych etapów.

## Zasady debiutowe {zasady debiutowe; rozwój}

- Zajmij lub kontroluj centrum pionami, na przykład posunięciem e4 lub d4.
- Rozwijaj skoczki i gońce, zwykle najpierw skoczki.
- W miarę możliwości nie ruszaj w debiucie dwa razy tą samą bierką.
- Nie wyprowadzaj hetmana za wcześnie, bo mniejsze figury będą go przeganiać, a ty stracisz czas.
- Zrób wcześnie roszadę, aby twój król był bezpieczny, a wieże połączone.
- Stawiaj wieże na otwartych lub półotwartych kolumnach.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Partia włoska po 5.d4: lekkie figury są rozwinięte, a białe budują pionowe centrum posunięciami c3 i d4.

## Jak powstrzymać mat szewski {mat szewski}

Wielu początkujących nabiera się na mat szewski, w którym hetman i goniec celują razem w f7. Obrona jest prosta, gdy tylko zobaczy się groźbę: po 1.e4 e5 2.Gc4 Sc6 3.Hh5 posunięcie 3…g6 zamyka przekątną do f7 i jednocześnie atakuje hetmana. Błędem byłoby 3…Sf6?? z powodu 4.Hxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | Po 3…g6 hetman musi odejść; po 4.Hf3 posunięcie 4…Sf6 broni f7.

## Jak znaleźć posunięcie {metoda myślenia; ruchy kandydackie}

Przed każdym posunięciem opłaca się szybki przegląd według stałej rutyny:

- Czego chce przeciwnik swoim ostatnim posunięciem? Co atakuje, co może zbić, gdzie może dać szacha?
- Jakie szachy, bicia i groźby mam ja?
- Które dwa lub trzy posunięcia wchodzą poważnie w grę? Porównaj te *ruchy kandydackie*, zamiast zakochać się w pierwszym.
- Zanim zagram: czy moje posunięcie zostawia coś bez ochrony albo daje przeciwnikowi szacha, widełki, bicie?

## Liczenie atakujących i obrońców {atakujący i obrońcy}

Zanim zbijesz albo zostawisz bierkę tam, gdzie stoi, policz: ile razy pole jest atakowane, a ile razy bronione? Jeśli bierka jest atakowana częściej, niż jest broniona, zwykle można ją zdobyć; jeśli jest broniona tyle samo razy, ile jest atakowana, bicie prowadzi tylko do serii wymian.

Samo liczenie jednak nie wystarcza, bo liczą się też wartości. Wieża broniona dwa razy i tak jest stracona, jeśli atakuje ją pion. A w serii bić na jednym polu najtańsza bierka idzie pierwsza: kto zaczyna hetmanem, często traci go za tańszą bierkę.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | Po 5.d4 pion e5 jest atakowany dwa razy, przez piona i skoczka, a broniony tylko raz; do tego pion d4 atakuje gońca. Czarne rozwiązują oba problemy ruchem 5…exd4.

## Typowe błędy początkujących {błędy początkujących; wisząca bierka}

- Zostawianie *wiszących* bierek: atakowana bierka, która nie jest chroniona, przepada.
- Zbyt wczesny atak hetmanem i zapominanie o rozwoju.
- Zostawianie własnego króla w centrum, gdy linie się otwierają.
- Myślenie tylko o własnych planach i przeoczanie gróźb przeciwnika.
- Patowanie przy dużej przewadze materialnej: upewnij się, że król przeciwnika ma jeszcze ruch.
- Zbyt szybka gra, choć na zegarze zostało dość czasu.

## Kiedy wymieniać {wymiany}

Wymiana nigdy nie jest obojętna, nawet gdy obie strony oddają tyle samo. Kilka praktycznych zasad pomaga podjąć decyzję:

- Kto ma przewagę materialną, chętnie wymienia figury: im mniej bierek na szachownicy, tym bardziej liczy się przewaga.
- Kto jest atakowany, wymienia atakujące bierki; kto atakuje, unika wymian.
- Nie wymieniaj dobrej bierki na złą bierkę przeciwnika, na przykład aktywnego skoczka na gońca zamkniętego za własnymi pionami.
- Wymieniaj tak, by potem stać lepiej, a nie tylko po to, by uprościć pozycję.

Przed każdym biciem warto policzyć: ile razy pole jest atakowane, ile razy bronione i ile jest warta każda biorąca w tym udział bierka?

## Gospodarowanie czasem {gospodarowanie czasem; niedoczas}

Przy grze z zegarem czas do namysłu należy do partii tak samo jak bierki. Kto w debiucie długo zastanawia się nad znanymi ruchami, wpada później w *niedoczas* i musi grać szybko w najtrudniejszej fazie; wtedy zdarza się najwięcej błędów. Nie spiesz się w ważnych momentach: gdy przeciwnik grozi czymś nowym, gdy wymiana zmienia pozycję albo gdy wybierasz plan. Proste ruchy, jak odbicie po wymianie, wykonuj szybko.

Partia przegrana na czas jest tak samo przegrana jak ta, w której dostajesz mata. Dlatego regularnie patrz na zegar i przyzwyczajaj się do zachowania spokoju w napiętych chwilach, grając partie z czasem dodawanym.

## Pierwsze końcówki {maty elementarne}

Wiele partii rozstrzyga się w końcówce, a już niewielka wiedza przynosi tam wiele połówek i całych punktów. Najpierw naucz się matów elementarnych: mata hetmanem i mata wieżą. Kto opanuje je pewnie, nie zmarnuje już żadnego zwycięstwa, gdy przeciwnikowi zostanie sam król. Potem przychodzi kolej na króla z pionem przeciw królowi, z opozycją i regułą kwadratu.

Wszystkie te pozycje wyjaśnia *Elementarz końcówek*. Pod wieloma diagramami możesz rozegrać pozycję z komputerem, aż opanujesz ją z zamkniętymi oczami.

## Szachowe przysłowia {przysłowia szachowe}

Wiele praktycznych reguł przetrwało w postaci powiedzeń. Jak wszystkie reguły w szachach mają wyjątki, ale znacznie częściej mają rację, niż się mylą.

| Powiedzenie | Co znaczy |
| Skoczek na brzegu to słaby skoczek. | Na brzegu skoczek kontroluje co najwyżej połowę tylu pól co w centrum. |
| Gdy widzisz dobry ruch, szukaj lepszego. | Nie graj od razu pierwszego dobrego pomysłu, tylko porównaj go z innymi. |
| Wieże stoją za wolnymi pionami. | Z tyłu wieża pcha własnego piona albo powstrzymuje piona przeciwnika. |
| Groźba jest silniejsza od jej wykonania. | Groźba wiąże przeciwnika; wykonana często jest tylko wymianą. |
| Każdy ruch pionem tworzy słabość. | Piony nigdy się nie cofają; pola, które zostawiają za sobą, pozostają słabe. |
| Piony są duszą szachów. | Struktura pionowa decyduje, gdzie powinny stać figury. |

Powiedzenie o lepszym ruchu przypisuje się Emanuelowi Laskerowi, to o groźbie Aronowi Nimzowitschowi albo Ksaweremu Tartakowerowi, regułę o wieżach Siegbertowi Tarraschowi, a duszę szachów Philidorowi.

## Jak się poprawić {trening}

Najszybciej robi się postępy, regularnie rozwiązując zadania taktyczne, bo większość partii amatorów rozstrzyga błąd taktyczny. Równie ważne jest przeglądanie własnych partii: gdzie coś przeoczyłem, gdzie możliwy był lepszy plan? Analiza w Marble Chess pokazuje ci najważniejsze momenty, a *Trening* zawiera pozycje z twoich własnych partii.

Graj raczej dłuższe partie, a nie tylko blitza, naucz się matów elementarnych i najważniejszych końcówek, i odtwarzaj partie mistrzów z *Nieśmiertelnych partii*. Bardzo dużo się uczysz, próbując przed każdym posunięciem odgadnąć, co zagrał mistrz.
`,
};
