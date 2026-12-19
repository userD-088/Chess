export default {
  title: 'Le basi degli scacchi',
  subtitle: 'Scacchiera · Pezzi · Regole · Notazione',
  short: 'Basi',
  preface: `
# Prefazione

Questo libro spiega gli scacchi dalle fondamenta: la scacchiera e i pezzi, le mosse speciali, lo scacco, il matto e la patta, la notazione e come comportarsi alla scacchiera in torneo. Per controllare in fretta una regola, prendi il libretto delle regole che sta accanto; per imparare di più, prendi *Tattica e strategia*.

Per voltare pagina, fai clic sulla pagina destra o sinistra oppure usa i tasti freccia. La rotellina del mouse avvicina il libro e lo allontana di nuovo. Un clic su una voce dell’indice o dell’indice analitico apre la sua pagina; Home porta all’indice, Fine all’indice analitico. Il nastro rosso tiene il segno.
`,
  text: `
# Il gioco

Gli scacchi sono un gioco per due giocatori che muovono a turno. La fortuna non c’entra: vince chi pianifica meglio e calcola con più precisione. Proprio per questo affascinano le persone da ben più di mille anni.

## Scacchiera e case {scacchiera; casa; colonna; traversa; diagonale}

Si gioca su una scacchiera di 64 case, alternativamente chiare e scure. Viene sistemata in modo che ogni giocatore abbia una casa chiara nell’angolo più vicino alla sua destra. Da qui la regola «bianca a destra».

Le file verticali si chiamano *colonne* e sono indicate con le lettere da a a h; quelle orizzontali si chiamano *traverse* e sono numerate da 1 a 8, contando dal lato del Bianco. Così ogni casa ha un nome tutto suo: e4 si trova sulla colonna e e sulla quarta traversa. Le linee oblique di case dello stesso colore si chiamano *diagonali*.

## La posizione iniziale {posizione iniziale}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | La posizione iniziale. In basso a destra c’è una casa chiara.

All’inizio i pezzi bianchi stanno sulla prima traversa, con davanti gli otto pedoni bianchi sulla seconda. Il Nero si dispone a specchio sull’ottava e sulla settima traversa. Dall’esterno verso l’interno vengono torre, cavallo e alfiere, con donna e re al centro. La donna sta sul suo colore: la donna bianca sulla casa chiara d1, quella nera sulla casa scura d8.

## Lo scopo {scopo del gioco; cattura}

Il Bianco muove per primo, poi i giocatori si alternano, facendo una sola mossa per volta. Nessun pezzo può andare su una casa occupata da un pezzo del proprio schieramento. Se va su una casa occupata da un pezzo avversario, quel pezzo è *catturato* e tolto dalla scacchiera.

Lo scopo è dare scacco matto al re avversario: attaccarlo in modo che non possa più sottrarsi all’attacco in alcun modo. Il re stesso non viene mai catturato, perché la partita finisce prima. Una partita può essere decisa anche dall’abbandono o dal tempo scaduto, oppure finire senza vincitori, in *patta*.

# I pezzi {movimento dei pezzi}

Ogni pezzo ha il suo modo di muoversi. Tranne il cavallo, nessun pezzo può scavalcare gli altri: il suo cammino finisce davanti a un pezzo del proprio schieramento o su un pezzo avversario, che cattura.

## Il re {re}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | Il re in d4 raggiunge otto case.

Il re si muove di una casa in qualsiasi direzione. Ma non può mai andare su una casa attaccata da un pezzo avversario, perché non deve mettersi da solo sotto scacco. Per questo i due re non possono mai stare uno accanto all’altro. Una volta per partita può arroccare insieme a una torre; il prossimo capitolo spiega come.

## La donna {donna}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | La donna in d4 controlla 27 case.

La donna è il pezzo più forte. Si muove in linea retta (in orizzontale, in verticale o in diagonale) di quante case vuole, purché la via sia libera. Proprio perché può fare tanto, non deve uscire troppo presto: altrimenti i pezzi minori la inseguono e guadagnano tempo.

## La torre {torre}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | La torre in d4 raggiunge 14 case.

La torre si muove in orizzontale o in verticale di quante case vuole. Mostra tutta la sua forza sulle colonne aperte e sulla settima traversa; nel finale è spesso il pezzo più importante.

## L’alfiere {alfiere}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | L’alfiere in d4 raggiunge 13 case, tutte dello stesso colore.

L’alfiere si muove in diagonale di quante case vuole. Perciò resta sempre sul colore da cui parte: ogni giocatore ha un alfiere campochiaro e uno camposcuro.

## Il cavallo {cavallo}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | Il cavallo in d4 raggiunge otto case.

Il cavallo si muove a forma di L: due case in linea retta e una di lato. È l’unico pezzo che scavalca gli altri, e a ogni mossa cambia il colore della sua casa. Sul bordo perde gran parte della sua forza; per questo si dice che un cavallo sul bordo è un cavallo sprecato.

## Il pedone {pedone}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | Il pedone in d2 può avanzare di una o di due case; quello in e5 può andare in e6 o catturare in d6 o in f6.

Il pedone avanza di una casa in linea retta, mai all’indietro. Dalla sua casa di partenza può avanzare anche di due case in una volta. Ma cattura in modo diverso da come si muove: in diagonale in avanti, su una delle due case vicine. Se un pezzo sta proprio davanti a lui, è bloccato.

Che cosa succede quando un pedone raggiunge l’ultima traversa, e come cattura en passant, lo spiega il prossimo capitolo.

## Il valore dei pezzi {valore dei pezzi; materiale; qualità}

Per gli scambi si fa il conto, più o meno, in pedoni:

| Pezzo | Valore |
| Pedone | 1 |
| Cavallo | 3 |
| Alfiere | 3 |
| Torre | 5 |
| Donna | 9 |
| Re | inestimabile |

Vincere una torre in cambio di un alfiere o di un cavallo si dice vincere *la qualità*. I numeri sono solo un orientamento: un pezzo attivo può valere molto più di uno chiuso.

## I pezzi in squadra {batteria; coordinazione}

Un pezzo da solo ottiene raramente molto; i pezzi diventano forti insieme. Quando donna e alfiere stanno uno dietro l’altro su una diagonale, o due torri su una colonna, si parla di *batteria*: il pezzo dietro rinforza quello davanti, e insieme attaccano due volte la stessa casa. Così donna e alfiere mirano insieme su h7, oppure due torri raddoppiate penetrano lungo una colonna aperta.

Anche in difesa conta la coordinazione: pezzi che si proteggono a vicenda sono difficili da attaccare, mentre un pezzo indifeso è un bersaglio facile. Da qui la regola pratica: ogni pezzo dovrebbe essere protetto o avere un compito.

# Mosse speciali

Tre regole completano il movimento dei pezzi: l’arrocco, la presa en passant e la promozione.

## L’arrocco {arrocco; arrocco corto; arrocco lungo}

Una volta per partita re e torre possono muovere insieme: il re si sposta di due case verso la torre, e la torre salta sulla casa che il re ha appena attraversato. Dopo l’*arrocco corto* (0-0) il re bianco sta in g1 e la torre in f1; dopo l’*arrocco lungo* (0-0-0) il re sta in c1 e la torre in d1. Lo stesso vale per il Nero sull’ottava traversa.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Dopo l’arrocco corto.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Dopo l’arrocco lungo.

L’arrocco è consentito solo se

- né il re né la torre interessata si sono già mossi,
- tutte le case tra re e torre sono libere,
- il re non è sotto scacco,
- il re non attraversa né raggiunge una casa attaccata da un pezzo avversario.

La torre invece può essere attaccata, e nell’arrocco lungo può anche attraversare una casa attaccata. In Marble Chess si arrocca spostando il re di due case o direttamente sulla torre.

> Negli scacchi Chess960 il re e le torri partono da altre case. Dopo l’arrocco, però, si trovano esattamente come negli scacchi classici: il re in g1 e la torre in f1, oppure il re in c1 e la torre in d1.

## La presa en passant {en passant}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Il Nero ha appena giocato d7-d5. Il Bianco può giocare exd6 e.p. e togliere dalla scacchiera il pedone in d5.

Se un pedone avanza di due case dalla sua casa di partenza e si ferma proprio accanto a un pedone avversario, quel pedone può catturarlo come se fosse avanzato di una sola casa. È consentito solo alla mossa immediatamente successiva; poi il diritto decade. Nella notazione si aggiunge spesso «e.p.», dal francese *en passant*, «passando».

## La promozione {promozione; sottopromozione}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | Il pedone va in e8 e diventa donna: e8=D.

Quando un pedone raggiunge l’ultima traversa, nella stessa mossa viene trasformato in donna, torre, alfiere o cavallo del suo colore. Il giocatore sceglie liberamente, qualunque siano i pezzi ancora sulla scacchiera. Di solito si prende una donna. Una *sottopromozione* a cavallo o a torre può servire per evitare lo stallo o per vincere subito con uno scacco. In Marble Chess i quattro pezzi tra cui scegliere fluttuano sopra il pedone.

# Scacco, matto e patta

## Lo scacco {scacco}

Quando un pezzo attacca il re avversario, quel re è *sotto scacco*. Lo scacco va parato subito, in uno di tre modi:

- il re va su una casa sicura,
- si cattura il pezzo che dà scacco,
- si interpone un pezzo (contro cavalli e pedoni non funziona).

Una mossa che lascia o mette sotto scacco il proprio re non è consentita.

## Lo scacco matto {scacco matto; matto dell’imbecille}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | Il matto dell’imbecille: la donna in h4 dà matto al re bianco.

Se uno scacco non può essere parato in nessuno di questi modi, il re ha subito *scacco matto* e la partita è persa. Il matto più breve possibile è il matto dell’imbecille, dopo appena due mosse: 1.f3 e5 2.g4 Dh4#.

## Lo stallo {stallo}

@ k7/8/1Q6/8/8/8/8/7K | | | Il Nero ha il tratto, non è sotto scacco e non può muovere: stallo.

Se il giocatore che ha il tratto non ha mosse legali ma non è sotto scacco, è *stallo*. La partita finisce subito patta, anche se l’avversario era in grande vantaggio. Quindi attenzione, soprattutto nel finale con molto materiale.

## La patta {patta; triplice ripetizione; regola delle cinquanta mosse; materiale insufficiente}

Una partita finisce patta quando

- entrambi i giocatori si accordano per la patta,
- il giocatore che ha il tratto è in stallo,
- la stessa posizione si presenta per la terza volta con lo stesso giocatore al tratto (triplice ripetizione),
- nessuno dei due ha mosso un pedone o catturato qualcosa nelle sue ultime cinquanta mosse (regola delle cinquanta mosse),
- nessuno dei due può più dare matto, come con re contro re, o re e alfiere o cavallo contro re (materiale insufficiente).

In torneo la ripetizione o la regola delle cinquanta mosse vanno reclamate all’arbitro; Marble Chess riconosce da solo questi casi e chiude la partita.

## Il tempo scaduto {tempo scaduto; tempo di riflessione}

Quando si gioca con l’orologio, perde chi esaurisce per primo il proprio tempo. C’è un’eccezione: se l’avversario non può più dare matto con nessuna serie di mosse con i pezzi rimasti, la partita è patta.

## Un piccolo quiz

Due posizioni da risolvere da solo. «Risolvi» mette il problema sulla scacchiera; dopo, è anche nel tuo allenamento.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | Il Bianco dà matto in una mossa.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | Il Bianco dà matto. Attento allo stallo!

# La notazione {notazione}

La notazione permette di trascrivere le partite, rigiocarle e tramandarle. Oggi si usa ovunque la *notazione algebrica*.

## Pezzi e case {notazione algebrica}

Una mossa si descrive con il pezzo e la casa in cui va, per esempio Cf3: un cavallo va in f3. I pezzi si abbreviano con le maiuscole; le mosse di pedone non hanno lettera, quindi «e4» significa che un pedone va in e4.

| Pezzo | Italiano | Inglese |
| Re | R | K |
| Donna | D | Q |
| Torre | T | R |
| Alfiere | A | B |
| Cavallo | C | N |

## I segni {segni di notazione}

- **x** cattura, come in Axf7. Un pedone che cattura indica la sua colonna: exd5
- **+** dà scacco, come in Dh5+
- **#** dà matto, come in Dxf7#
- **0-0** e **0-0-0** sono l’arrocco corto e quello lungo
- **e8=D** promuove a donna
- **e.p.** sta per en passant

Se due pezzi dello stesso tipo possono andare sulla stessa casa, si aggiunge la colonna o la traversa di partenza: Cbd2 significa che il cavallo della colonna b va in d2; T1e2, che la torre della prima traversa va in e2.

## I segni di valutazione {segni di valutazione}

I commentatori giudicano le mosse con segni di punteggiatura:

| Segno | Significato |
| ! | buona mossa |
| !! | mossa brillante |
| ? | errore |
| ?? | errore grave |
| !? | mossa interessante |
| ?! | mossa dubbia |

L’analisi di Marble Chess segna le imprecisioni con ?!, gli errori con ? e gli errori gravi con ??.

## Leggere una partita {formulario; matto del barbiere}

Le mosse si numerano a coppie, prima quella del Bianco, poi quella del Nero. Un esempio famoso è il matto del barbiere, in cui sono caduti molti principianti:

1.e4 e5 2.Ac4 Cc6 3.Dh5 Cf6?? 4.Dxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | Dopo 4.Dxf7# il re non può prendere la donna, perché l’alfiere in c4 la protegge.

Alla scacchiera entrambi i giocatori trascrivono la partita su un *formulario*, proprio come la penna di Marble Chess scrive ogni mossa sul foglio accanto alla scacchiera.

## PGN e FEN {PGN; FEN}

Al computer le partite si salvano di solito in *PGN* (Portable Game Notation): prima righe di intestazione come \`[White "Morphy"]\` e \`[Result "1-0"]\`, poi le mosse. Una singola posizione si descrive con la *FEN* (Forsyth-Edwards Notation) in una sola riga, per esempio la posizione iniziale:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

Nell’archivio di Marble Chess puoi importare partite in PGN e copiare qualsiasi partita come PGN; nell’editor di posizione inserisci una FEN.

# Alla scacchiera

Chi gioca in un circolo o in un torneo incontra alcune regole e usanze che vanno oltre il movimento dei pezzi.

## Pezzo toccato {pezzo toccato; j’adoube}

Se tocca a te e tocchi deliberatamente uno dei tuoi pezzi, devi muoverlo; se tocchi un pezzo avversario, devi catturarlo, se puoi. Un pezzo lasciato resta dov’è. Se vuoi solo sistemare un pezzo, dillo prima: «acconcio», o in francese *j’adoube*.

## L’orologio {orologio; incremento; blitz; partita rapida}

In torneo ogni giocatore ha il proprio tempo di riflessione. Dopo la tua mossa premi l’orologio con la stessa mano, e così parte il tempo dell’avversario. Con l’*incremento*, per esempio «15+10», dopo ogni mossa si aggiungono secondi extra. Le partite si dividono in bullet (meno di tre minuti), blitz (fino a dieci minuti), rapide (meno di un’ora) e classiche, che possono durare diverse ore.

## Fair play {galateo; offerta di patta; abbandono}

- Prima e dopo la partita i giocatori si stringono la mano.
- Durante la partita non si parla con l’avversario e non lo si disturba.
- Sono vietati aiuti come libri, appunti o computer.
- La patta si offre dopo aver fatto la propria mossa e prima di premere l’orologio.
- Per abbandonare lo si dice oppure si rovescia il proprio re.
- Una mossa illegale viene ritirata; in torneo costa tempo, e la seconda fa perdere la partita.

# Imparare a giocare bene

Chi conosce le regole sa giocare a scacchi; giocare bene è un’altra cosa. Questo capitolo ti dà alcuni punti di riferimento utili fin dal primo giorno.

## Le tre fasi della partita {fasi della partita}

Una partita ha tre fasi che sfumano l’una nell’altra. Nell’*apertura* entrambi gli schieramenti mettono in gioco i pezzi, mettono al sicuro il re e lottano per il centro. Nel *mediogioco* gran parte dei pezzi è ancora sulla scacchiera; qui decidono piani, attacchi e combinazioni. Nel *finale* restano pochi pezzi, il re diventa un pezzo da combattimento e i pedoni corrono verso la promozione. *Lessico delle aperture*, *Tattica e strategia* e *Abbecedario dei finali* dedicano ciascuno un libro a una di queste fasi.

## I principi di apertura {principi di apertura; sviluppo}

- Occupa o controlla il centro con i pedoni, per esempio con e4 o d4.
- Sviluppa cavalli e alfieri, di solito prima i cavalli.
- Se possibile, non muovere due volte lo stesso pezzo in apertura.
- Non far uscire la donna troppo presto, o i pezzi minori la inseguiranno e perderai tempo.
- Arrocca presto, così il re è al sicuro e le torri sono collegate.
- Metti le torri sulle colonne aperte o semiaperte.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Partita italiana dopo 5.d4: i pezzi minori sono sviluppati e il Bianco costruisce un centro di pedoni con c3 e d4.

## Fermare il matto del barbiere {matto del barbiere}

Molti principianti cadono nel matto del barbiere, in cui donna e alfiere mirano insieme a f7. La difesa è semplice appena si vede la minaccia: dopo 1.e4 e5 2.Ac4 Cc6 3.Dh5, 3…g6 chiude la diagonale verso f7 e al tempo stesso attacca la donna. Sarebbe un errore 3…Cf6?? per via di 4.Dxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | Dopo 3…g6 la donna deve spostarsi; dopo 4.Df3, 4…Cf6 copre f7.

## Come trovare una mossa {metodo di pensiero; mosse candidate}

Prima di ogni mossa conviene un rapido controllo secondo una routine fissa:

- Che cosa vuole l’avversario con l’ultima mossa? Che cosa attacca, che cosa può catturare, dove può dare scacco?
- Quali scacchi, catture e minacce ho io?
- Quali due o tre mosse sono opzioni serie? Confronta queste *mosse candidate* invece di innamorarti della prima.
- Prima di muovere: la mia mossa lascia qualcosa senza protezione, o concede all’avversario uno scacco, una forchetta, una cattura?

## Contare attaccanti e difensori {attaccanti e difensori}

Prima di catturare, o prima di lasciare un pezzo dov’è, conta: quante volte è attaccata la casa, e quante volte è difesa? Se un pezzo è attaccato più volte di quante è difeso, di solito si può vincere; se è difeso tante volte quante è attaccato, catturare porta solo a una serie di cambi.

Contare però non basta, perché contano anche i valori. Una torre difesa due volte è persa lo stesso se la attacca un pedone. E in una serie di catture su una casa il pezzo meno prezioso va per primo: chi comincia con la donna spesso la perde contro un pezzo che vale meno.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | Dopo 5.d4 il pedone e5 è attaccato due volte, dal pedone e dal cavallo, e difeso una volta sola; inoltre il pedone d4 attacca l’alfiere. Il Nero risolve entrambi i problemi con 5…exd4.

## Errori tipici dei principianti {errori da principiante; pezzo in presa}

- Lasciare pezzi *in presa*: un pezzo attaccato che non è protetto è perso.
- Attaccare troppo presto con la donna e dimenticare lo sviluppo.
- Lasciare il proprio re al centro quando le linee si aprono.
- Pensare solo ai propri piani e trascurare le minacce dell’avversario.
- Dare stallo con un grande vantaggio materiale: assicurati che il re avversario abbia ancora una mossa.
- Giocare troppo in fretta anche se sull’orologio resta tempo a sufficienza.

## Quando cambiare {cambi}

Un cambio non è mai neutro, anche quando entrambe le parti danno lo stesso. Alcune regole pratiche aiutano a decidere:

- Chi ha più materiale cambia volentieri i pezzi: con meno pezzi sulla scacchiera il vantaggio pesa di più.
- Chi viene attaccato cambia i pezzi attaccanti; chi attacca evita i cambi.
- Non cambiare un pezzo buono con uno cattivo dell’avversario, per esempio un cavallo attivo con un alfiere chiuso dietro i propri pedoni.
- Cambia in modo da stare meglio dopo, non solo per semplificare la posizione.

Prima di ogni cattura conviene contare: quante volte è attaccata la casa, quante volte è difesa, e quanto vale ogni pezzo coinvolto?

## Gestire il tempo {gestione del tempo; zeitnot}

Con l’orologio, il tempo di riflessione fa parte della partita quanto i pezzi. Chi in apertura riflette a lungo su mosse conosciute finisce più tardi in *zeitnot* e deve muovere in fretta nella fase più difficile; è allora che si commette la maggior parte degli errori. Prenditi il tuo tempo nei momenti importanti: quando l’avversario minaccia qualcosa di nuovo, quando un cambio trasforma la posizione o quando scegli un piano. Le mosse semplici, come ricatturare dopo un cambio, si giocano rapidamente.

Una partita persa per il tempo è persa quanto una in cui subisci matto. Guarda quindi regolarmente l’orologio, e abituati a restare calmo nei momenti stretti giocando partite con incremento.

## I primi finali {matti elementari}

Molte partite si decidono nel finale, e già poche conoscenze portano lì molti mezzi punti e punti interi. Impara prima i matti elementari: il matto di donna e il matto di torre. Chi li padroneggia con sicurezza non regala più nessuna vittoria quando all’avversario resta solo il re. Poi vengono re e pedone contro re, con l’opposizione e la regola del quadrato.

L’*Abbecedario dei finali* spiega tutte queste posizioni. Sotto molti diagrammi puoi giocare la posizione contro il computer finché non la padroneggi a occhi chiusi.

## Proverbi scacchistici {proverbi scacchistici}

Molte regole pratiche ci sono state tramandate come proverbi. Come tutte le regole degli scacchi hanno eccezioni, ma hanno ragione molto più spesso di quanto sbaglino.

| Proverbio | Che cosa vuol dire |
| Cavallo sul bordo, cavallo sprecato. | Sul bordo un cavallo controlla al massimo la metà delle case che controlla al centro. |
| Se vedi una buona mossa, cercane una migliore. | Non giocare subito la prima buona idea, ma confrontala con altre. |
| Le torri vanno dietro ai pedoni passati. | Da dietro, una torre spinge il proprio pedone o trattiene quello avversario. |
| La minaccia è più forte della sua esecuzione. | Una minaccia lega l’avversario; eseguita, spesso è solo un cambio. |
| Ogni mossa di pedone crea una debolezza. | I pedoni non tornano mai indietro; le case che si lasciano alle spalle restano deboli. |
| I pedoni sono l’anima degli scacchi. | La struttura pedonale decide dove devono andare i pezzi. |

Il proverbio della mossa migliore è attribuito a Emanuel Lasker, quello della minaccia ad Aron Nimzowitsch o a Savielly Tartakower, la regola delle torri a Siegbert Tarrasch e l’anima degli scacchi a Philidor.

## Come migliorare {allenamento}

Si migliora più in fretta risolvendo regolarmente esercizi di tattica, perché la maggior parte delle partite tra dilettanti si decide per un errore tattico. Altrettanto importante è rigiocare le proprie partite: dove ho trascurato qualcosa, dove sarebbe stato possibile un piano migliore? L’analisi di Marble Chess ti mostra i momenti più importanti, e l’*Allenamento* contiene posizioni tratte dalle tue partite.

Gioca partite lunghe invece che solo blitz, impara i matti elementari e i finali più importanti, e rigioca le partite dei maestri di *Partite immortali*. Si impara moltissimo cercando di indovinare, prima di ogni mossa, che cosa ha giocato il maestro.
`,
};
