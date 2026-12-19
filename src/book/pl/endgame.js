export default {
  title: 'Elementarz końcówek',
  subtitle: 'Maty elementarne · Piony · Wieże',
  short: 'Końcówki',
  preface: `
# Przedmowa

Końcówka pokazuje, ile warta jest przewaga. Ten elementarz objaśnia pozycje i reguły, które powinien znać każdy szachista: jak dać mata hetmanem albo wieżą, kiedy pion sam dojdzie do pola przemiany, o co chodzi w opozycji i jak wygrywać lub bronić końcówek wieżowych. Potem przychodzą końcówki z lekkimi figurami, hetman przeciw wieży, twierdze, w których słabsza strona się ratuje, i słynne studia, dzieła sztuki końcówki.

Pod niektórymi diagramami znajdziesz *Rozegraj pozycję z komputerem*. Pozycja trafia na szachownicę, a ty rozgrywasz ją z najsilniejszym przeciwnikiem komputerowym, który broni się zawzięcie i atakuje precyzyjnie. Te partie treningowe nie liczą się do twoich statystyk.
`,
  text: `
# Król w końcówce {końcówka}

Gdy hetmany i większość figur zostały wymienione, zaczyna się końcówka. Teraz obowiązują inne prawa niż w grze środkowej:

- Król staje się figurą bojową. Prowadź go do centrum i do pionów.
- Wolne piony trzeba pchać: pion, którego żaden pion przeciwnika już nie zatrzyma, jest często wart tyle co figura.
- Kto ma przewagę materialną, wymienia figury, nie piony; kto ma mniej materiału, wymienia piony.
- Pat to ostatnia deska ratunku słabszej strony. Kto wygrywa, pilnuje pól ucieczki wrogiego króla.
- Nie spiesz się: w końcówce niewiele ucieka. Kto ma przewagę, najpierw poprawia króla i figury, a dopiero potem szuka rozstrzygnięcia.

Jedna idea wraca w końcówce stale: *zugzwang*. Tak nazywamy pozycję, w której strona na posunięciu wolałaby w ogóle nie wykonywać ruchu, bo każdy ruch pogarsza jej położenie. W grze środkowej zugzwang jest rzadki; w końcówkach z niewielką liczbą figur rozstrzyga całe partie.

# Maty elementarne {maty elementarne}

Król z hetmanem albo król z wieżą zawsze matują samotnego króla, ale tylko na skraju szachownicy. Cała sztuka polega na tym, by go tam zepchnąć.

## Mat hetmanem {mat hetmanem}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Białe zaczynają i dają mata najpóźniej w dziesięciu posunięciach.

Hetman zamyka króla: staje o ruch skoczka od niego i podąża za nim, tak że jego klatka z każdym ruchem się zmniejsza. Gdy król jest już na skraju, podchodzi twój własny król, aż hetman może dać mata, chroniony przez króla albo na skrajnej linii.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Mat na skraju.
@s k7/8/1Q6/8/8/8/8/K7 | | | Uwaga: jeśli ruch mają czarne, jest pat.

Gdy królowi zostają tylko jedno lub dwa pola, grozi pat. Zawsze zostawiaj mu jakiś ruch, dopóki twój król nie podejdzie.

## Mat wieżą {mat wieżą}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Ruch białych: wieża odcina, król spycha.

Sama wieża może króla tylko odciąć, a nie zepchnąć; to robi twój własny król. Staje naprzeciw wrogiego króla z jednym polem między nimi, a wieża daje szacha: król musi cofnąć się o linię. Jeśli akurat w tej chwili nie ma ruchu, wieża wykonuje ruch wyczekujący. Na skraju szach na skrajnej linii jest matem. Przy dokładnej grze wystarcza najwyżej 16 posunięć.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Mat wieżą: wieża kontroluje ósmą linię, król pola ucieczki.

## Dwa gońce {para gońców; dwa skoczki}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Mat dwoma gońcami.

Dwa gońce razem z królem również matują: stojąc obok siebie, tworzą mur, którego wrogi król nie może przekroczyć, i z każdym ruchem przesuwają ten mur nieco dalej. Mat udaje się tylko w rogu i przy dokładnej grze trwa najwyżej 19 posunięć.

Dwa skoczki same natomiast nie mogą wymusić mata: broniący się król zawsze się wymyka albo zostaje spatowany. Co ciekawe, zmienia się to, gdy obrońca ma jeszcze piona, bo wtedy ma ruchy i nie można go już spatować. Rosyjski kompozytor studiów Aleksiej Troicki zbadał na początku XX wieku, jak daleko ten pion może być posunięty; jego granica nazywa się *linią Troickiego*.

## Goniec i skoczek {goniec i skoczek; manewr W}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Białe zaczynają i wygrywają, ale tylko w rogu białych pól. Może to potrwać do 33 posunięć.

Najtrudniejszy z matów elementarnych: król, goniec i skoczek matują tylko w rogu tego koloru, który kontroluje goniec. Najpierw spycha się króla na skraj. Jeśli ucieknie do niewłaściwego rogu, trzeba go przepędzić wzdłuż skraju do właściwego. Służy do tego sekwencja, w której skoczek rysuje na szachownicy literę W: *manewr W*.

Kto raz wygrał tę końcówkę z dobrym obrońcą, rozumie, jak król, goniec i skoczek muszą współpracować. W praktyce turniejowej zdarza się rzadko, a mimo to psuli ją nawet arcymistrzowie. Zasada 50 posunięć jest tu prawdziwym przeciwnikiem.

! play

# Końcówki pionowe {końcówka pionowa}

Gdy zostały tylko króle i piony, często decyduje jedno tempo. Końcówki pionowe da się policzyć dokładniej niż jakąkolwiek inną fazę partii, a kto je opanował, przy każdym uproszczeniu wie, czy ono wygrywa. Jeden pion więcej prawie zawsze tu wystarcza.

## Reguła kwadratu {reguła kwadratu; wolny pion}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Ruch białych: król jest poza kwadratem, pion dochodzi do przemiany.

Czy król zdąży jeszcze dogonić wolnego piona? Wyobraź sobie kwadrat, którego jeden bok biegnie od piona do jego pola przemiany. Jeśli król swoim ruchem może wejść do tego kwadratu, dogoni piona; jeśli nie, pion przejdzie. Jeśli ruch ma strona z pionem, król musi już stać w środku. Pion na pozycji wyjściowej liczy się, ze względu na podwójny krok, tak jakby stał o pole dalej.

Na diagramie kwadrat sięga od a4 do e8. Przy ruchu czarnych król wszedłby do niego posunięciem Ke5; przy ruchu białych jest już na to za późno.

! play

## Opozycja {opozycja; pole kluczowe; daleka opozycja}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Ruch białych: wygrywa Kd6 albo Kf6.

Gdy króle stoją naprzeciw siebie na kolumnie z jednym polem między nimi, ten, kto *nie* ma ruchu, ma *opozycję*: drugi musi zejść z drogi i ustąpić miejsca.

W końcówce król i pion przeciw królowi wygrywa strona, której król stanie przed pionem. Decydujące pola, *pola kluczowe*, leżą dwie linie przed pionem; gdy pion stoi na piątej lub szóstej linii, liczą się także pola tuż przed nim. Jeśli król dotrze do jednego z nich, partia jest wygrana. Na diagramie już na jednym stoi: po 1.Kd6 Kd8 2.e6 Ke8 3.e7 Kf7 4.Kd7 pion dochodzi do przemiany.

! play

Gdy króle stoją na kolumnie z trzema lub pięcioma polami między nimi, mówi się o *dalekiej opozycji*. Ona również należy do strony, która nie ma ruchu, a kto ją ma, może z każdym krokiem zamienić ją w bliską opozycję. Istnieje też opozycja diagonalna. Wspólne dla wszystkich form: odległość jest nieparzysta, a ruch ma druga strona.

## Zugzwang i triangulacja {zugzwang; triangulacja; wzajemny zugzwang}

W niektórych pozycjach przegrywa ten, kto ma ruch, bez względu na stronę: to *wzajemny zugzwang*. Kto ma wybór, próbuje wtedy przekazać ruch przeciwnikowi. Pion, który może jeszcze posunąć się o pole, jest do tego cennym *zapasowym tempem*.

Jeśli ruchów pionami już nie ma, często pomaga *triangulacja*: twój król obchodzi trójkąt w trzech ruchach i znów stoi na tym samym polu, podczas gdy wrogi król, którego pola są bardziej ograniczone, na taki sam powrót potrzebuje tylko dwóch ruchów albo w ogóle nie może zejść z drogi. Po trójkącie powstała ta sama pozycja, ale ruch ma przeciwnik.

## Odległy wolny pion {odległy wolny pion}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | Białe mają odległego wolnego piona i wygrywają.

Wolny pion daleko od pozostałych pionów zwykle rozstrzyga końcówkę pionową. Wrogi król musi go zatrzymać i przy tym oddala się od własnych pionów. Tymczasem król silniejszej strony maszeruje na drugie skrzydło i robi tam porządek. Często poświęca się nawet odległego wolnego piona tylko po to, by odciągnąć wrogiego króla.

Na diagramie białe pchają piona a. Czarny król go dogania, ale potem stoi w rogu, podczas gdy biały król zbiera piony z g7 i h7 i sam przeprowadza piona do przemiany.

! play

## Przełom {przełom}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Ruch białych: przełom 1.b6!

Trzy piony przeciw trzem na sąsiednich kolumnach, oba króle daleko: wygrywa *przełomem* strona, której piony doszły już do piątej linii. Po 1.b6! czarne biją jednym z dwóch pionów. Na 1…axb6 następuje 2.c6! bxc6 3.a6, na 1…cxb6 2.a6! bxa6 3.c6, i w obu przypadkach biały pion dochodzi do pola przemiany, zanim nadejdzie czarny król.

! play

## Pion wieżowy {pion wieżowy}

@ k7/8/K7/P7/8/8/8/8 | | | Remis: czarny król nie opuszcza rogu.

Z pionem na kolumnie a lub h te reguły już nie pomagają: jeśli broniący się król dotrze do rogu przed pionem, nie da się go stamtąd wypędzić bez pata. Końcówka kończy się remisem. Wystarczy nawet, że broniący się król kontroluje pola przed pionem, na przykład na c7 lub c8 przeciw pionowi na a5.

## Chroniony wolny pion {chroniony wolny pion}

Wolny pion broniony przez własnego piona nazywa się *chronionym wolnym pionem*. W końcówce pionowej jest na wagę złota: król przeciwnika nie może go zbić, bo pole jest bronione, a mimo to nigdy nie może się od niego oddalić, inaczej pion pobiegnie do przemiany. Jest do niego przywiązany jak łańcuchem.

Twój król ma za to wolną rękę. Idzie na drugie skrzydło i bije tam piony, a król przeciwnika może się tylko przyglądać. Dlatego chroniony wolny pion jest często wart więcej niż pion więcej w innym miejscu. Kto ma go przeciwko sobie, musi zaatakować broniącego go piona albo stworzyć własnego wolnego piona, zanim król przeciwnika dotrze do jego pionów.

## Odpychanie {odpychanie}

W wyścigu króle mogą sobie nawzajem zagradzać drogę. Król, który staje na drodze króla przeciwnika, tak że ten musi iść okrężną drogą, *odpycha* go. Ponieważ objazd kosztuje posunięcia, odpychanie często rozstrzyga końcówki pionowe: broniący się król przychodzi o jedno posunięcie za późno.

Ta sama idea działa w końcówkach wieżowych, gdzie wieża szachem spycha króla przeciwnika na złą stronę, i w wyścigach dwóch wolnych pionów. Droga króla przez szachownicę jest przy tym często zaskakująco elastyczna: następujące dalej studium Rétiego pokazuje, jak król może po przekątnej dążyć do dwóch celów jednocześnie, nie tracąc czasu.

## Studium Rétiego {studium Rétiego; studium}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Białe zaczynają i remisują, choć nie mogą dogonić czarnego piona.

W 1921 roku Richard Réti opublikował studium, które wygląda jak sztuczka magiczna. Biały król stoi daleko poza kwadratem piona h5, a czarny król pilnuje białego piona. Ale król idzie po przekątnej, a na przekątnej realizuje dwa cele naraz: 1.Kg7! h4 2.Kf6 Kb6 3.Ke5! Teraz albo dogoni piona h, albo wesprze własnego piona: 3…h3 4.Kd6 h2 5.c7 h1H 6.c8H z remisem, a na 3…Kxc6 następuje 4.Kf4 i król jest w kwadracie.

Lekcja ze studium: król na przekątnej posuwa się tak samo szybko jak po prostej i po drodze może tworzyć groźby w dwóch kierunkach. Tutaj grasz białymi i musisz znaleźć remis.

! play

## Mały quiz

Cztery końcówki pionowe, w których dokładnie jeden ruch prowadzi do celu.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Białe zaczynają i wygrywają.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Białe zaczynają i wygrywają.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Białe zaczynają i wygrywają.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Białe zaczynają i remisują.

# Końcówki lekkofigurowe {końcówka lekkofigurowa}

W końcówkach z gońcami i skoczkami najważniejsza jest struktura pionowa: to ona decyduje, która figura jest silna, a która słaba. Król jest tu jeszcze ważniejszy niż w końcówkach wieżowych, bo lekkie figury same prawie nie potrafią zatrzymać aktywnego króla.

## Goniec przeciw skoczkowi {goniec przeciw skoczkowi}

Przy pionach na obu skrzydłach goniec jest zwykle silniejszy od skoczka: przechodzi z jednego skrzydła na drugie jednym ruchem, podczas gdy skoczek potrzebuje na to trzech lub czterech ruchów. Wolny pion na skraju jest dla skoczka szczególnie nieprzyjemny, bo ma tam niewiele pól, z których mógłby go zatrzymać.

Jeśli wszystkie piony są na jednym skrzydle albo pozycja jest zamknięta, skoczek staje się równorzędny, a nawet silniejszy, zwłaszcza przeciw złemu gońcowi, którego własne piony stoją unieruchomione na jego kolorze. Dlatego kto ma gońca, stawia piony na polach drugiego koloru, a kto ma skoczka, próbuje unieruchomić piony przeciwnika na kolorze gońca.

## Gońce różnopolowe {gońce różnopolowe}

Jeśli każda strona ma tylko jednego gońca, a chodzą one po polach różnych kolorów, końcówka często kończy się remisem nawet przy dwóch pionach mniej. Obrońca stawia króla i gońca na polach przed pionami, które kontroluje jego goniec, i żadna figura przeciwnika ich nie minie. Silniejsza strona ma szanse na wygraną głównie z dwoma wolnymi pionami daleko od siebie: wtedy jeden goniec nie zatrzyma obu, a król nie może być wszędzie naraz.

## Gońce jednopolowe {gońce jednopolowe}

Gdy oba gońce chodzą po polach tego samego koloru, walczą o te same pola, a pion więcej wygrywa znacznie częściej niż przy gońcach różnopolowych. Goniec atakuje piony przeciwnika stojące na polach jego koloru; dlatego własne piony stawiasz na polach drugiego koloru, gdzie goniec przeciwnika ich nie dosięgnie.

Przy gońcu i pionie przeciw gońcowi obrońca zwykle remisuje, jeśli jego król stoi przed pionem na polu, którego goniec przeciwnika nie może zaatakować: stamtąd nie da się go przepędzić. Jeśli król nie stoi przed pionem, atakujący próbuje wypchnąć gońca przeciwnika z przekątnej, na której ten zatrzymuje piona, często stawiając mu na drodze własnego gońca.

## Końcówki skoczkowe {końcówka skoczkowa}

Michaił Botwinnik mawiał, że końcówki skoczkowe to w gruncie rzeczy końcówki pionowe. Miał na myśli to, że tak jak w końcówkach pionowych decydują pozycja króla, tempo i wolne piony, a pion więcej zwykle wygrywa. Skoczek potrzebuje wielu ruchów, by przejść na drugą stronę, a wobec daleko posuniętego wolnego piona często jest bezradny. W zamian skoczki pozwalają na zaskakujące widełki, jakich nie daje żadne inne połączenie figur.

## Skoczek przeciw pionom {skoczek przeciw pionowi}

Skoczek zatrzyma samotnego wolnego piona, jeśli na czas dotrze na pole przed nim; gdy już stanie przed pionem, trudno go przepędzić. Najtrudniej mu z pionem wieżowym: na brzegu ma niewiele pól, a pion na siódmej linii wspierany przez swojego króla często jest już nie do zatrzymania.

Przeciw dwóm połączonym wolnym pionom sam skoczek jest zwykle bezradny, a przeciw dwóm daleko od siebie oddalonym tym bardziej. Wtedy musi pomóc król. I odwrotnie: grając przeciw skoczkowi, twórz wolne piony na obu skrzydłach albo na brzegu, gdzie skoczek jest najwolniejszy. Na przejście z jednego skrzydła na drugie potrzebuje wielu ruchów, a w końcówce brakuje mu właśnie tych ruchów.

# Końcówki wieżowe {końcówka wieżowa}

Końcówki wieżowe są najczęstsze ze wszystkich; mniej więcej co druga partia, która dochodzi do końcówki, kończy się w jednej z nich. Żart przypisywany Ksaweremu Tartakowerowi głosi, że wszystkie końcówki wieżowe są remisowe. Tak całkiem nie jest, ale pion więcej często tu nie wystarcza. Dwie pozycje musisz znać: jedną do wygrywania, drugą do obrony.

## Pozycja Luceny {pozycja Luceny; budowa mostu}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Ruch białych: wygrywają, budując most.

Biały król stoi przed swoim pionem na siódmej linii, jego wieża odcina czarnego króla, a czarna wieża szachami przytrzymuje białego króla. Białe wygrywają, *budując most*: 1.Wd1+ Ke7 2.Wd4! Wieża idzie na czwartą linię. Teraz król wychodzi, a przed szachami z boku zasłania go wieża: 2…Wa1 3.Kc7 Wc1+ 4.Kb6 Wb1+ 5.Kc6 Wc1+ 6.Kb5 Wb1+ 7.Wb4.

! play

## Pozycja Philidora {pozycja Philidora}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Ruch czarnych: remisują.

Broniący się król stoi przed pionem, a jego wieża na trzeciej linii, licząc od jego strony. Stamtąd trzyma białego króla z daleka: dopóki pion się nie posuwa, wieża czeka na tej linii. Jeśli pion pójdzie na szóstą linię, wieża natychmiast cofa się na sam koniec i daje szacha za szachem, bo teraz biały król nie znajdzie przed nią schronienia. Tutaj grasz czarnymi.

! play

## Odcięty król {odcięty król}

Jeśli broniący się król nie może stanąć przed pionem, wszystko zależy od tego, jak daleko jest odcięty. Jeśli wroga wieża stoi na kolumnie między nim a pionem, król odcięty o jedną kolumnę zwykle jeszcze zdąży. Jeśli jest odcięty o dwie kolumny lub więcej, pion stojący już na czwartej linii z reguły wygrywa: biały król eskortuje go do przodu, a na końcu powstaje pozycja Luceny.

Odcięcie wzdłuż linii jest równie ważne. Jeśli broniący się król stoi na piątej linii, a pion jest jeszcze na drugiej, wieża na czwartej linii może długo trzymać króla z dala od piona.

## Krótka i długa strona {krótka strona; długa strona}

Pion dzieli szachownicę na krótką i długą stronę. Pion na kolumnie e ma na przykład trzy kolumny miejsca w stronę kolumny h i cztery w stronę kolumny a. Broniący się król należy na krótką stronę, a wieża obrońcy na długą: tylko z dużej odległości może szachować z boku tak, by wrogi król jej nie zaatakował. Praktyczna reguła: między wieżą a pionem powinny leżeć co najmniej trzy kolumny.

## Wieże za wolnymi pionami {reguła Tarrascha}

Wieża za wolnym pionem z każdym krokiem piona staje się silniejsza, wieża przed nim coraz słabsza. Dotyczy to zarówno twoich wolnych pionów, jak i pionów przeciwnika; od nazwiska nauczyciela Siegberta Tarrascha nazywa się to *regułą Tarrascha*. Ponadto: aktywna wieża, która atakuje i szachuje, jest w końcówce często warta piona. Bierna wieża, która tylko broni piona, często natomiast przegrywa całą partię.

## Wieża na siódmej linii {siódma linia}

Wieża, która wedrze się na siódmą linię, jest jedną z najsilniejszych broni w końcówce. Stoją tam piony przeciwnika, które jeszcze się nie ruszyły, a ona atakuje je z boku, gdzie mogą się bronić tylko nawzajem. Jednocześnie zamyka króla przeciwnika na ostatniej linii. Dwie wieże na siódmej linii często rozstrzygają partię: zbijają piony jeden po drugim, wymuszają wiecznego szacha albo matują uwięzionego króla.

Dlatego często warto oddać piona, jeśli w zamian wieża dotrze na siódmą linię. Obrońca stara się z kolei zabezpieczyć siódmą linię wieżą albo królem, zanim przeciwnik tam dotrze.

## Wieża przeciw pionowi {wieża przeciw pionowi}

Wieża prawie zawsze pokonuje samotnego piona, jeśli jej król zdąży na czas. Problem pojawia się, gdy pion jest już daleko posunięty i eskortuje go jego król, a twój własny król stoi daleko. Wtedy liczy się każde tempo. Przydatnym trikiem jest odpychanie barkiem: wieża daje szacha i zmusza wrogiego króla do zejścia z drogi, z dala od pola, do którego zmierza twój król.

## Pion więcej {pion więcej}

Przy czterech pionach przeciw trzem na tym samym skrzydle końcówka wieżowa zwykle kończy się remisem, jeśli obrońca gra dokładnie. Trzy przeciw dwóm na jednym skrzydle też często da się utrzymać. Szanse są znacznie lepsze, jeśli dodatkowy pion jest wolnym pionem na drugim skrzydle. Wtedy wiąże wrogą wieżę, a twój król wdziera się do pozycji.

Jeśli wolny pion stoi na skraju, a twoja wieża przed nim, powiedzmy pion na a6 i wieża na a8, przeciwnik broni się wieżą z boku, z szóstej linii za pionem. Ta obrona nosi imię czeskiego kompozytora studiów Josefa Vančury, który opisał ją w 1924 roku.

## Dwa połączone wolne piony przeciw wieży {połączone wolne piony}

Dwa połączone wolne piony dorównują wieży, jeśli są dostatecznie zaawansowane, a król przeciwnika jest daleko. Praktyczna reguła: dwa połączone wolne piony na szóstej linii same pokonują wieżę, bo gdy tylko jeden z nich wejdzie na siódmą linię, wieża może go zatrzymać już tylko kosztem samej siebie.

Dalej z tyłu wygrywa zwykle wieża: atakuje piony od tyłu albo z boku i zmusza je, by posuwały się pojedynczo, aż na pomoc przyjdzie jej król. Gdy król stoi przed pionami, obrońca często broni się nawet przeciw pionom na piątej linii. Jak tak często w końcówce, rozstrzyga położenie królów.

# Hetman i wieża przeciw mniejszym siłom {hetman przeciw pionowi; hetman przeciw wieży}

Niektóre końcówki z dużą przewagą materialną są trudniejsze, niż wyglądają.

## Hetman przeciw pionowi {hetman przeciw pionowi}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Przeciw pionowi d hetman wygrywa.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Przeciw pionowi c na siódmej linii jest tylko remis.

Jeśli pion eskortowany przez swojego króla stoi na przedostatniej linii, hetman wygrywa przeciw pionowi centralnemu lub skoczkowemu: szachami i związaniami zmusza króla, by stanął przed pionem, a za każdym razem twój król zyskuje ruch, by się zbliżyć. Przeciw pionowi gońcowemu lub wieżowemu to nie działa, bo broniący się król idzie do rogu, gdzie zbicie piona daje mu pata. Jeśli twój król jest wystarczająco blisko, wygrywa się także tam.

## Hetman przeciw wieży {hetman przeciw wieży}

Hetman wygrywa z wieżą, ale to jedno z najtrudniejszych zadań w końcówce. Wieża trzyma się blisko swojego króla, a hetman musi rozdzielić wieżę i króla szachami i podwójnymi atakami. Philidor pokazał już w 1777 roku pozycję, do której wszystko prowadzi: broniący się król na skraju, wieża przed nim, a hetman ruchem wyczekującym zmusza wieżę do oddzielenia się od króla.

## Wieża przeciw lekkiej figurze {wieża przeciw gońcowi; wieża przeciw skoczkowi}

Wieża przeciw samotnemu gońcowi lub skoczkowi to zwykle remis. Przeciw gońcowi król ucieka do rogu, którego koloru goniec nie kontroluje: w drugim rogu grozi mat. Przeciw skoczkowi król zostaje w miarę możliwości w centrum, a skoczek trzyma się blisko niego; na skraju lub w rogu skoczka łatwo złapać.

# Końcówki hetmańskie {końcówka hetmańska}

Gdy zostają tylko hetmany i kilka pionów, liczą się przede wszystkim dwie rzeczy: wolne piony i bezpieczeństwo królów. Hetman jest tak ruchliwy, że może interweniować niemal wszędzie; już jeden daleko posunięty wolny pion wiąże hetmana przeciwnika. Ważniejsze od piona więcej jest często to, czyj wolny pion stoi dalej i czyj król jest lepiej osłonięty.

## Wieczny szach {wieczny szach}

Najsilniejszą bronią obrońcy w końcówce hetmańskiej jest *wieczny szach*: hetman daje szacha za szachem, a król przeciwnika nie znajduje schronienia. Jeśli nie może uciec przed szachami, partia kończy się remisem, bo prędzej czy później pozycja się powtórzy. Dlatego ten, kto ma przewagę, najpierw dba o swojego króla. Kilka własnych pionów, za którymi może się schować, jest w końcówce hetmańskiej warte więcej niż pion więcej na szachownicy.

## Hetman i pion przeciw hetmanowi {szach krzyżowy}

W końcówce hetmana i piona przeciw hetmanowi decyduje pozycja broniącego się króla. Jeśli stoi przed pionem, partia zwykle kończy się remisem. Jeśli jest daleko, silniejsza strona ma dobre szanse na wygraną, ale droga jest długa: przy każdym kroku piona król musi uciec przed szachami. Pomaga w tym *szach krzyżowy*: szacha zasłania się własnym hetmanem, który sam przy tym daje szacha. Wtedy hetman przeciwnika musi się wymienić albo przestać szachować.

Co zaskakujące, król często szuka schronienia nie przy własnym pionie, lecz w pobliżu króla przeciwnika. Tam hetman przeciwnika prawie nie może szachować, nie dopuszczając do szacha krzyżowego.

# Małe twierdze {twierdza}

Czasem słabsza strona utrzymuje remis mimo mniejszego materiału, bo przeciwnik nie może już wedrzeć się do jej pozycji. Nazywa się to *twierdzą*.

## Niewłaściwy goniec {niewłaściwy goniec}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | Goniec nie kontroluje pola przemiany h8: remis.

Z gońcem i pionem wieżowym wygrywa się tylko wtedy, gdy goniec kontroluje pole przemiany. Jeśli jest innego koloru, wrogi król okopuje się w rogu i jest remis, nawet przy kilku pionach na tej samej kolumnie skrajnej.

## Za mało do mata {niewystarczający materiał}

Król ze skoczkiem albo król z gońcem nie mogą dać mata, a dwa skoczki też nie mogą go wymusić. Kto przejdzie przez wymiany do takiej końcówki, ratuje remis. Jeśli żadna ze stron nie może już dać mata, Marble Chess sam kończy partię.

# Studia {studium}

*Studium* to ułożona pozycja, w której jedna strona wygrywa lub remisuje w zaskakujący, jedyny sposób. Studia są formą sztuki końcówki: pokazują idee w czystej postaci, a kto je rozwiązuje, ćwiczy liczenie lepiej niż przy każdym innym ćwiczeniu.

## Pozycja Saavedry {pozycja Saavedry; promocja niepełna}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Białe zaczynają i wygrywają.

Najsłynniejsze studium w historii szachów powstało w Glasgow w 1895 roku. Georges Barbier opublikował pozycję jako remisową, ale hiszpański ksiądz Fernando Saavedra znalazł wygraną: 1.c7 Wd6+ 2.Kb5 Wd5+ 3.Kb4 Wd4+ 4.Kb3 Wd3+ 5.Kc2. Teraz wydaje się, że pion dojdzie do przemiany, ale 5…Wd4! zastawia pułapkę: po 6.c8H? Wc4+! 7.Hxc4 czarne są w pacie.

Dlatego białe promują piona na wieżę: 6.c8W!! Teraz grozi 7.Wa8 mat, czarne muszą zagrać 6…Wa4, a po 7.Kb3! grożą jednocześnie mat na c1 i zbicie wieży. Taka *promocja niepełna* na słabszą figurę rzadko zdarza się w partiach; w studiach to ulubiony motyw.

! play
`,
};
