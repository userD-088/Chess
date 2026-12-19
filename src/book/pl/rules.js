export default {
  title: 'Przepisy gry w szachy',
  subtitle: 'Przewodnik kieszonkowy',
  short: 'Przepisy',
  preface: `
# Przedmowa

Ta książeczka streszcza na kilku stronach przepisy gry w szachy w brzmieniu ustalonym przez FIDE, Międzynarodową Federację Szachową. Służy do szybkiego sprawdzania; *Podstawy szachów* objaśniają je obszernie, na wielu przykładach.
`,
  text: `
# Gra {zasady gry w szachy}

## Szachownica i bierki {pozycja wyjściowa}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | Pozycja wyjściowa.

W szachy gra się na szachownicy z 64 jasnymi i ciemnymi polami, ustawionej tak, by każdy gracz miał jasne pole w prawym rogu. Każdy gracz ma 16 bierek: króla, hetmana, dwie wieże, dwa gońce, dwa skoczki i osiem pionów. Na początku hetman stoi na polu swojego koloru.

## Na zmianę {posunięcie}

Białe zaczynają, potem gracze wykonują posunięcia na zmianę. Każde posunięcie przestawia dokładnie jedną bierkę; tylko roszada przestawia dwie. Gracz, który jest na posunięciu, musi się ruszyć, nawet jeśli każde posunięcie mu szkodzi.

## Cel {cel gry}

Celem jest zamatowanie króla przeciwnika: jest atakowany i nie ma ucieczki. Partia kończy się też, gdy gracz się podda, gdy przekroczy czas albo remisem.

# Jak poruszają się bierki {ruchy bierek}

| Bierka | Ruch |
| Król | o jedno pole w dowolnym kierunku |
| Hetman | o dowolną liczbę pól po linii prostej lub po przekątnej |
| Wieża | o dowolną liczbę pól po linii prostej |
| Goniec | o dowolną liczbę pól po przekątnej |
| Skoczek | o dwa pola prosto i jedno w bok |
| Pion | o jedno pole do przodu, w pierwszym ruchu o dwa |

Tylko skoczek może przeskakiwać inne bierki; wszystkie pozostałe potrzebują wolnej drogi. Bierka bije, wchodząc na pole bierki przeciwnika, która opuszcza szachownicę. Pion bije inaczej, niż się porusza: o jedno pole na ukos do przodu. Nie można bić własnych bierek ani króla przeciwnika: jego się matuje.

# Posunięcia specjalne

## Roszada {roszada}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | Król przesuwa się o dwa pola, wieża go przeskakuje.

Raz w partii król i wieża poruszają się razem: król idzie o dwa pola w stronę wieży, a wieża staje na polu, przez które przeszedł król. Wolno to zrobić tylko wtedy, gdy

- ani król, ani ta wieża jeszcze się nie ruszały,
- między nimi nic nie stoi,
- król nie jest szachowany i nie przechodzi przez atakowane pole ani na nim nie staje.

## Bicie w przelocie {bicie w przelocie}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Czarne właśnie zagrały d7-d5; białe biją exd6 w przelocie.

Gdy pion posunie się o dwa pola ze swojego pola wyjściowego i stanie tuż obok piona przeciwnika, ten może go zbić w następnym posunięciu tak, jakby posunął się tylko o jedno pole. Bijący pion staje na przeskoczonym polu, a zbity pion znika z szachownicy. Kto nie skorzysta z okazji od razu, ten ją traci.

## Promocja {promocja}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | Po b7-b8 pion staje się hetmanem, wieżą, gońcem lub skoczkiem.

Gdy pion dojdzie do ostatniej linii, w tym samym posunięciu zamienia się w hetmana, wieżę, gońca lub skoczka swojego koloru, wedle wyboru gracza. Na szachownicy może więc stać jednocześnie kilka hetmanów. Prawie zawsze wybiera się hetmana; wybór słabszej figury nazywa się *promocją niepełną*.

# Szach i mat

## Szach {szach}

Atakowany król jest szachowany. Na szacha trzeba odpowiedzieć od razu: ruchem króla, zbiciem atakującej bierki lub zasłonięciem. Żadne posunięcie nie może pozostawić własnego króla w szachu ani go pod szacha wystawić.

## Mat {mat}

@s f2f3 e7e5 g2g4 d8h4 | | | Mat głupca: 1.f3 e5 2.g4 Hh4#.

Jeśli przed szachem nie ma obrony, król jest zamatowany. Partia się kończy, a wygrywa gracz, który dał mata.

# Remis {remis; pat; powtórzenie pozycji; zasada 50 posunięć}

Partia kończy się remisem, gdy

- gracz na posunięciu nie ma żadnego prawidłowego ruchu, ale nie jest szachowany (*pat*),
- obaj gracze zgodzą się na remis,
- ta sama pozycja powstaje po raz trzeci przy tym samym graczu na posunięciu i tych samych możliwych ruchach, a jeden z graczy zażąda remisu; za piątym razem partia kończy się sama,
- przez pięćdziesiąt posunięć żadna strona nie ruszyła pionem ani niczego nie zbiła, a jeden z graczy zażąda remisu; po 75 takich posunięciach partia kończy się sama,
- żadna strona nie może już dać mata, nawet przy najbardziej niezdarnych posunięciach przeciwnika (*martwa pozycja*), na przykład król przeciw królowi, król i goniec przeciw królowi albo król i skoczek przeciw królowi.

W Marble Chess partia kończy się sama już przy trzecim powtórzeniu i po pięćdziesięciu posunięciach.

@s k7/8/1Q6/8/8/8/8/7K | | | Czarne na posunięciu mają pata.

# Zegar {zegar szachowy; przekroczenie czasu}

Przy zegarze każdy gracz ma określony czas do namysłu. Po wykonaniu posunięcia gracz naciska zegar i zaczyna biec czas przeciwnika. Kto pierwszy przekroczy czas, przegrywa, chyba że przeciwnik w żaden sposób nie mógłby już dać mata: wtedy partia kończy się remisem. Przy *dodawanym czasie* po każdym posunięciu dochodzi kilka sekund. Wymyślił go Bobby Fischer: chroni gracza przed przegraniem wygranej pozycji tylko dlatego, że kończy mu się czas.

| Rodzaj | Czas do namysłu dla gracza |
| Klasyczne | godzina lub więcej, na dużych turniejach często 90 minut na 40 posunięć, potem 30 minut, plus 30 sekund na posunięcie |
| Szybkie | więcej niż 10 i mniej niż 60 minut |
| Błyskawiczne | 10 minut lub mniej |
| Bullet | mniej niż trzy minuty, popularne w internecie |

# Przy szachownicy {dotknięta bierka}

- Jeśli celowo dotkniesz własnej bierki, musisz nią zagrać; jeśli dotkniesz bierki przeciwnika, musisz ją zbić, o ile to możliwe. Aby poprawić bierkę na polu, najpierw to zapowiedz: *poprawiam* (*j’adoube*).
- Nieprawidłowe posunięcie zostaje cofnięte. Na turnieju przeciwnik dostaje za pierwszym razem dwie dodatkowe minuty, a drugie nieprawidłowe posunięcie przegrywa partię; Marble Chess dopuszcza tylko prawidłowe posunięcia.
- Remis proponuje się po wykonaniu swojego posunięcia, a przed naciśnięciem zegara.
- W partiach z długim tempem każdy gracz zapisuje wszystkie posunięcia na blankiecie.
- Telefony komórkowe i inne urządzenia elektroniczne są na sali gry zakazane; gracz, przy którym się je znajdzie, zwykle przegrywa partię.
- Nie przeszkadzaj przeciwnikowi, nie korzystaj z pomocy z zewnątrz i podaj mu rękę przed partią i po niej.

# Chess960 {Chess960}

W Chess960, zwanych też szachami losowymi Fischera, bierki na pierwszej linii są przed każdą partią losowane; piony stoją jak zwykle. Obowiązują dwa warunki: gońce stoją na polach różnego koloru, a król stoi gdzieś między dwiema wieżami. Bierki czarnych są lustrzanym odbiciem białych. Daje to 960 możliwych pozycji wyjściowych, w tym zwykłą.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Jedna z 960 pozycji wyjściowych.

Wszystkie zasady pozostają takie same; uogólniona jest tylko roszada: po krótkiej roszadzie król i wieża stoją na g1 i f1 jak w zwykłych szachach, po długiej na c1 i d1. Wszystkie pola między królem a wieżą oraz ich pola docelowe muszą być wolne, nie licząc samego króla i wieży, a król nie może być szachowany ani przechodzić przez atakowane pole.

# Turnieje {turniej}

Kto gra w klubie albo w turniejach, spotyka się z przepisami, które wykraczają poza samą grę na szachownicy: jak dobiera się pary, jak liczy się punkty, co oznacza ranking Elo i jak zdobywa się tytuł.

## Systemy rozgrywek {system kołowy; system szwajcarski; system pucharowy}

W *systemie kołowym* każdy gra z każdym, a w dwukołowym dwa razy, raz białymi i raz czarnymi. Tak rozgrywany jest też turniej pretendentów, którego zwycięzca wyzywa mistrza świata. Przy wielu uczestnikach trwa to zbyt długo. Wtedy gra się *systemem szwajcarskim*, zastosowanym po raz pierwszy w Zurychu w 1895 roku: liczba rund jest ustalona z góry, a w każdej rundzie grają ze sobą zawodnicy z tą samą liczbą punktów. Dzięki temu najlepsi szybko się spotykają, choć nie każdy gra z każdym.

W *systemie pucharowym* odpada ten, kto przegra mecz; często są to dwie partie, a przy remisie dogrywka partiami szybkimi i błyskawicznymi. Tak rozgrywany jest Puchar Świata FIDE.

| Runda | Szachownica 1 | Szachownica 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

Tabela pokazuje turniej kołowy z czterema zawodnikami; wymieniony jako pierwszy gra białymi.

## Punkty i punktacja pomocnicza {punktacja pomocnicza; Buchholz; Sonneborn-Berger}

Za zwycięstwo jest jeden punkt, za remis pół punktu, za porażkę nic. Jeśli na koniec kilku zawodników ma tyle samo punktów, decyduje *punktacja pomocnicza*. W systemie *Buchholza* sumuje się punkty wszystkich przeciwników: kto grał z silniejszymi przeciwnikami, zajmuje wyższe miejsce. W systemie *Sonneborna-Bergera* liczy się w całości punkty pokonanych przeciwników, a w połowie punkty tych, z którymi padł remis. Innymi kryteriami są wynik bezpośredniego pojedynku i liczba zwycięstw. Gdy chodzi o tytuł, często rozgrywa się dogrywkę z krótszym tempem gry.

## Rozgrywki drużynowe {mecz drużynowy; olimpiada szachowa}

W meczu drużynowym dwie drużyny grają ze sobą na kilku szachownicach, zwykle od czterech do ośmiu. Zawodnicy siedzą według siły gry, najsilniejszy na pierwszej szachownicy, a kolory zmieniają się od szachownicy do szachownicy. Każda partia daje punkty indywidualne, a drużyna, która zdobędzie ich więcej, wygrywa mecz i otrzymuje punkty meczowe. W wielu krajach istnieją ligi, w których kluby rywalizują ze sobą przez cały sezon.

Największymi zawodami drużynowymi jest *olimpiada szachowa*, rozgrywana od 1927 roku, zwykle co dwa lata. Grają w niej na czterech szachownicach drużyny z niemal wszystkich krajów świata, w turnieju otwartym i w turnieju kobiet.

## Ranking Elo {ranking Elo; ranking}

Ranking Elo szacuje siłę gry. Z różnicy dwóch rankingów wynika, ile punktów można średnio oczekiwać w grze z drugim zawodnikiem. Kto wypadnie lepiej, niż oczekiwano, zyskuje, w przeciwnym razie ranking spada. To, jak bardzo się zmienia, zależy od współczynnika rozwoju: nowi zawodnicy zyskują i tracą punkty szybciej niż doświadczeni, aby ich ranking wkrótce odpowiadał ich sile.

| Różnica | Oczekiwany wynik silniejszego |
| 0 | 50% |
| 100 | 64% |
| 200 | 76% |
| 300 | 85% |
| 400 | 91% |

Dobry zawodnik klubowy ma około 1800–2000, arcymistrzowie zwykle ponad 2500, a światowa czołówka ponad 2750. Marble Chess też szacuje twoją siłę według tej zasady; jej przebieg pokazuje paszport gracza w statystykach.

## Tytuły {arcymistrz; mistrz międzynarodowy; mistrz FIDE}

FIDE nadaje tytuły dożywotnio. Tytuły *arcymistrza* i *mistrza międzynarodowego* wprowadziła w 1950 roku. Do tych dwóch tytułów potrzebny jest minimalny ranking i kilka *norm*, czyli szczególnie dobrych wyników w turniejach z utytułowanymi zawodnikami z różnych krajów, łącznie w co najmniej 27 partiach. Tytuły mistrza FIDE i kandydata na mistrza zdobywa się samym rankingiem. Istnieją też osobne tytuły kobiece; wszystkie pozostałe tytuły są dla kobiet także dostępne.

| Tytuł | Skrót | Ranking |
| Arcymistrz | GM | 2500 |
| Mistrz międzynarodowy | IM | 2400 |
| Mistrz FIDE | FM | 2300 |
| Kandydat na mistrza | CM | 2200 |
| Arcymistrzyni | WGM | 2300 |
| Mistrzyni międzynarodowa | WIM | 2200 |
| Mistrzyni FIDE | WFM | 2100 |
| Kandydatka na mistrzynię | WCM | 2000 |
`,
};
