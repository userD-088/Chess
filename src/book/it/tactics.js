export default {
  title: 'Tattica e strategia',
  subtitle: 'Motivi · Combinazioni · Piani',
  short: 'Tattica',
  preface: `
# Prefazione

La tattica è l’arte di cogliere le occasioni, la strategia quella di crearle. La prima parte di questo libro mostra i motivi tattici, dalla forchetta al sacrificio, la seconda i principi della strategia: il centro, la sicurezza del re, la struttura pedonale, i pezzi e il piano. Gli esempi vanno da motivi semplici fino a posizioni come quelle che i maestri devono risolvere alla scacchiera, e molti provengono da partite celebri. Come trasformare un vantaggio in vittoria nel finale è l’argomento dell’*Abbecedario dei finali*.
`,
  text: `
# Tattica {tattica}

La maggior parte delle partite è decisa dalla tattica: brevi sequenze forzate che guadagnano materiale o danno matto. Devi conoscere i motivi seguenti e stare all’erta dopo ogni mossa del tuo avversario. Dietro quasi ogni combinazione si nasconde uno di essi, spesso diversi insieme.

## Il valore dei pezzi {valore dei pezzi; qualità}

Per contare il materiale, ai pezzi si dà un valore in pedoni:

| Pezzo | Valore | Osservazione |
| Pedone | 1 | acquista valore a ogni passo |
| Cavallo | 3 | forte nelle posizioni chiuse |
| Alfiere | 3 | un po’ più forte nelle posizioni aperte |
| Torre | 5 | ha bisogno di colonne aperte |
| Donna | 9 | vale circa quanto due torri |

Chi ottiene una torre in cambio di un alfiere o di un cavallo guadagna la *qualità*. La coppia degli alfieri vale circa mezzo pedone più di due pezzi minori qualsiasi. I valori sono solo un orientamento: un cavallo su una casa forte può fare più di una torre rinchiusa, e un pedone in settima traversa vale spesso quanto un pezzo. Conta ciò che i pezzi possono fare nella posizione.

## Come trovare la tattica {mosse candidate; pezzo indifeso}

La tattica nasce dalle debolezze: un pezzo non protetto, un re rinchiuso, un difensore sovraccarico. In ogni posizione guarda prima le mosse *forzanti*, perché lasciano all’avversario il minor numero di risposte:

- **Scacchi**: ogni scacco merita uno sguardo, anche il più improbabile.
- **Catture**: che cosa è in presa? Che cosa è difeso una volta ma attaccato due?
- **Minacce**: quali mosse attaccano qualcosa o minacciano matto?

Il grande maestro inglese John Nunn ha coniato una regola pratica: *i pezzi indifesi cadono.* I pezzi senza protezione sono il bersaglio di quasi tutte le forchette, infilate e attacchi di scoperta. Tieni protetti i tuoi pezzi e, tra quelli dell’avversario, individua quello che è al sicuro solo in apparenza.

Uno sguardo alla tua posizione conta altrettanto. Prima di muovere chiediti: che cosa minaccia il mio avversario dopo la mia mossa? Molte partite non si perdono per una combinazione brillante, ma per una cattura sfuggita. Quest’ultimo sguardo si chiama *controllo di sicurezza*.

## La forchetta {forchetta; attacco doppio}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | Il cavallo in c7 attacca insieme il re e la torre. Dopo la mossa del re, la torre cade.

Un pezzo attacca contemporaneamente due pezzi avversari; se ne può salvare uno solo. La forchetta di cavallo è particolarmente temuta, perché il cavallo attacca pezzi che non possono attaccarlo a loro volta. Ma fanno forchette anche i pedoni, le donne e i re. È la donna a trovare più spesso attacchi doppi, di frequente uno scacco che colpisce allo stesso tempo un pezzo indifeso.

Una forchetta di cavallo a re e donna si chiama *forchetta reale*; a re, donna e torre, *forchetta familiare*. Per trovare le forchette, cerca le case da cui un cavallo colpisce due pezzi di valore, poi chiediti come arrivarci, se necessario con un sacrificio che attiri un pezzo sulla casa giusta.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | Il trucco della forchetta: dopo 4…Cxe4 5.Cxe4 d5 il pedone fa forchetta ad alfiere e cavallo, e il Nero recupera il pezzo.

Il *trucco della forchetta* è un tipico motivo d’apertura: sembra che tu regali un pezzo e lo recuperi con una forchetta di pedone, spesso conquistando anche il centro.

## L’inchiodatura {inchiodatura}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | L’alfiere in b5 inchioda il cavallo c6 al re.

Un pezzo non può muoversi senza scoprire un pezzo di maggior valore che sta dietro di lui. Se dietro c’è il re, l’inchiodatura è *assoluta*: il pezzo inchiodato non può muoversi affatto. Se dietro ci sono solo la donna o una torre, è *relativa*: muoversi è permesso, ma costa materiale.

Un’inchiodatura si sfrutta attaccando di nuovo il pezzo inchiodato, meglio ancora con un pedone, perché il pezzo inchiodato non può scansarsi. La parte inchiodata cerca a sua volta di spezzare l’inchiodatura: interpone un pezzo, toglie dalla linea il re o la donna, oppure scaccia con un pedone il pezzo che inchioda.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | Il matto di Légal: 5.Cxe5! Axd1? 6.Axf7+ Re7 7.Cd5#.

Che un’inchiodatura relativa non sia assoluta lo mostra il *matto di Légal*, dal nome del maestro francese Legall de Kermeur, che l’avrebbe giocato intorno al 1750 al Café de la Régence di Parigi. Dopo 1.e4 e5 2.Cf3 d6 3.Ac4 Ag4 4.Cc3 g6? il Bianco sposta semplicemente il cavallo inchiodato: 5.Cxe5! Se il Nero prende la donna, i tre pezzi minori bianchi danno matto. È meglio 5…dxe5, ma dopo 6.Dxg4 il Bianco ha guadagnato un pedone.

## L’infilata {infilata; raggi X}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Dopo Ab2+ il re deve lasciare la diagonale, e l’alfiere prende la donna in h8.

È il rovescio dell’inchiodatura: il pezzo di maggior valore sta davanti, deve scansarsi, e il pezzo dietro di lui è perduto. Le infilate nascono soprattutto su colonne e diagonali lunghe, spesso con uno scacco al re.

Parente stretto è l’azione ai *raggi X*: un pezzo agisce attraverso un altro. Se due torri bianche stanno una dietro l’altra su una colonna, quella dietro difende una casa che quella davanti attacca, anche se quella davanti vi viene catturata.

## Attacco di scoperta e scacco doppio {attacco di scoperta; scacco di scoperta; scacco doppio; mulino}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Cf6+ è uno scacco doppio: cavallo e torre danno scacco insieme, il re deve muoversi.

Se un pezzo si sposta e apre la linea di un altro pezzo della stessa parte, nasce un *attacco di scoperta*: due minacce con una sola mossa. Se il pezzo smascherato attacca il re, è uno *scacco di scoperta*. Il pezzo che muove può allora fare quasi qualsiasi cosa, perfino prendere la donna o sacrificarsi, perché l’avversario deve prima parare lo scacco. Se entrambi i pezzi danno scacco, è uno *scacco doppio*: aiuta solo una mossa di re, né catturare né interporre bastano.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | Il mulino: 1.Txf7+ Rg8 2.Tg7+ Rh8 3.Txb7+ e così via.

La sua forma più forte è il *mulino*: una torre fa la spola tra due case, dando a turno scacco diretto e scacco di scoperta, mentre spazza via un pezzo dopo l’altro. L’esempio più famoso lo giocò Carlos Torre a Mosca nel 1925 contro l’ex campione del mondo Emanuel Lasker: dopo un sacrificio di donna, la sua torre ripulì mezza settima traversa a colpi di scacchi.

## Deviazione e adescamento {deviazione; adescamento; sovraccarico}

La *deviazione* allontana un difensore dal suo compito, per esempio con un sacrificio che deve accettare. L’*adescamento* costringe un pezzo avversario su una casa sfavorevole, spesso il re in una rete di matto. Se un pezzo deve svolgere due compiti insieme, è in *sovraccarico* e di solito può svolgerne solo uno.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | Muove il Bianco: la donna nera deve sorvegliare e8. Dopo 19.Dc4! Dd7 20.Dc7! Db5 21.a4! Dxa4 22.Te4! Db5 23.Dxb7! il Nero abbandonò.

L’esempio più famoso di sovraccarico è la partita Adams contro Torre, New Orleans 1920, la cui autenticità però è messa in dubbio. La donna nera e la torre c8 devono entrambe sorvegliare la torre e8, altrimenti il Bianco dà matto sull’ultima traversa con Txe8+ e Txe8. Il Bianco offre la sua donna quattro volte di fila: ogni volta non può essere presa, perché il pezzo che la catturasse lascerebbe l’ultima traversa. Alla fine la donna nera non riesce più a sorvegliare e8.

> Un sacrificio che non si può accettare è spesso più forte di uno che si deve accettare: agisce come una minaccia finché resta sulla scacchiera.

## La mossa intermedia {zwischenzug; mossa intermedia; trappola dell’elefante}

Invece di giocare subito la risposta attesa, per esempio una ricattura, si inserisce prima una mossa più forte: di solito uno scacco o una minaccia a cui l’avversario deve rispondere. È nota anche con il suo nome tedesco, *Zwischenzug*. Chi cerca le *mosse intermedie* trova spesso risorse che all’avversario sono sfuggite.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | La trappola dell’elefante: il Nero non ricattura subito, ma gioca prima 7…Ab4+!

Un esempio da manuale è la *trappola dell’elefante* nel gambetto di donna: 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Ag5 Cbd7 5.cxd5 exd5 6.Cxd5? Il Bianco crede che il cavallo f6 sia inchiodato. Ma dopo 6…Cxd5! 7.Axd8 il Nero non riprende la donna; prima dà scacco con 7…Ab4+! Dopo 8.Dd2 Axd2+ 9.Rxd2 Rxd8 il Nero ha un pezzo in più.

## Sgombero e interferenza {sgombero; interferenza; desperado}

Nello *sgombero* un pezzo si toglie di mezzo, spesso con scacco o sacrificandosi, per liberare una casa o una linea a un altro pezzo della stessa parte. Tipico è un cavallo che si sacrifica in h6 perché la donna possa entrare in g7, oppure un pedone che si lancia in avanti per aprire una diagonale all’alfiere.

L’*interferenza* è il rovescio: si mette un pezzo tra due pezzi avversari che si proteggono a vicenda, oppure tra un difensore e la casa che deve sorvegliare. Spesso basta una mossa di pedone che chiude una diagonale.

Il *desperado*, infine, è un pezzo comunque perduto che si vende il più caro possibile: prende tutto ciò che può prima di essere preso a sua volta.

## La mossa tranquilla {mossa tranquilla}

Non tutte le combinazioni sono fatte di scacchi e catture. A volte, nel mezzo di una combinazione, arriva una mossa discreta che non cattura nulla e non dà scacco, ma crea una minaccia contro cui non c’è più difesa. Queste *mosse tranquille* sono le più difficili da trovare, perché quando si calcola si guardano prima le mosse forzanti, e l’avversario le trascura altrettanto facilmente.

Tipica è una mossa che toglie al re avversario l’ultima casa di fuga, taglia fuori un pezzo o porta un altro pezzo nell’attacco. Quando una combinazione funziona quasi, conviene chiedersi: c’è una mossa calma dopo la quale l’avversario non può più fare nulla? Le mosse tranquille decidono anche i finali, per esempio le mosse d’attesa che mettono l’avversario in zugzwang.

## Pezzi intrappolati {pezzo intrappolato}

Un pezzo che non ha più case sicure è *intrappolato*, e spesso è perso anche se non è ancora attaccato. Le vittime più famose sono gli alfieri che catturano un pedone sul bordo: dopo Axa7 la mossa …b6 taglia all’alfiere la via del ritorno, e il re o una torre vanno a prenderlo. Nello stesso pericolo si trovano i cavalli sul bordo e le donne che vanno a caccia di pedoni in fondo al campo avversario.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | L’alfiere in a7 è intrappolato: il re controlla b8, e in b6 l’alfiere verrebbe catturato. Con …Rb7 il Nero andrà a prenderlo.

Prima di prendere un pedone in fondo al campo avversario, chiediti quindi come tornerà indietro il tuo pezzo. Al contrario, conviene cercare mosse che tolgano a un pezzo avversario le sue ultime case.

## Schemi di matto tipici {schema di matto; matto del corridoio; matto affogato; matto arabo; matto di Anastasia; matto di Boden; matto delle spalline}

Alcuni schemi di matto si ripetono così spesso che un giocatore forte li riconosce a colpo d’occhio. Sono la meta di molte combinazioni: chi conosce l’immagine cerca la strada per arrivarci.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Matto del corridoio
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Matto affogato

- *Matto del corridoio*: il re è rinchiuso dietro i propri pedoni, e una torre o la donna danno matto sull’ultima traversa. Una casa di fuga, come h3 o h6 al momento giusto, lo impedisce.
- *Matto affogato*: un cavallo dà matto a un re circondato dai propri pezzi.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Matto arabo
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Matto di Anastasia

- *Matto arabo*: torre e cavallo collaborano; il cavallo protegge la torre e la casa di fuga. È descritto già nei manoscritti arabi del Medioevo.
- *Matto di Anastasia*: un cavallo in e7 toglie al re le case g6 e g8, e una torre dà matto sulla colonna h. Il nome viene da un romanzo di Wilhelm Heinse del 1803.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Matto di Boden
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Matto delle spalline

- *Matto di Boden*: due alfieri su diagonali che si incrociano danno matto a un re arroccato lungo. Prende il nome da Samuel Boden, che lo giocò nel 1853.
- *Matto delle spalline*: le torri del re stanno alla sua sinistra e alla sua destra come spalline e gli tolgono le case di fuga.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Matto con l’appoggio di un pedone
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | Dopo il sacrificio d’alfiere minaccia Dh7#.

- *Matto con l’appoggio di un pedone*: un pedone in f6 protegge la donna in g7. Chi ha un pedone in f6 o in f3 davanti al re avversario dovrebbe pensare sempre a questa immagine.
- *Il classico sacrificio d’alfiere*: il Bianco prende in h7 con l’alfiere (Axh7+ Rxh7), salta in g5 con scacco e porta la donna in h5. Si chiama anche *dono greco* e funziona solo se manca il cavallo f6, nessun difensore controlla con sicurezza g5 e la donna raggiunge in fretta h5.

## Il sacrificio {sacrificio; combinazione; partita dell’Opera}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | La partita dell’Opera terminò con 16.Db8+ Cxb8 17.Td8#.

Una *combinazione* concatena più motivi, spesso con un *sacrificio*: si cede materiale di proposito per recuperarne di più o per dare matto. L’esempio più famoso lo giocò Paul Morphy nel 1858 in un palco dell’Opéra di Parigi contro il duca Carlo di Brunswick e il conte Isouard: dopo un sacrificio di donna diede matto con la sua ultima torre.

Si distinguono due tipi di sacrificio. Un sacrificio *calcolabile* porta con una sequenza chiara al matto o a un guadagno di materiale; in fondo è uno scambio differito. Un sacrificio *vero*, invece, cede materiale per vantaggi che non si possono calcolare fino in fondo: un vantaggio di sviluppo, un re esposto, l’iniziativa. L’attaccante austriaco Rudolf Spielmann, che scrisse un intero libro sul sacrificio, avrebbe osservato di vedere le combinazioni di Alekhine altrettanto bene; solo che non otteneva mai le posizioni in cui erano possibili.

## Salvarsi all’ultimo momento {scacco perpetuo; trappola di stallo}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | Il Bianco muove e si salva: 1.Dg8+! Rxg8, e il Bianco è in stallo.

Anche chi sta male ha risorse tattiche. La più importante è lo *scacco perpetuo*: se il re avversario non può sfuggire agli scacchi, la partita è patta. Altrettanto salvifica è una *trappola di stallo*. Se può muovere ancora un solo tuo pezzo, sacrifichi proprio quel pezzo in modo che l’avversario debba catturarlo. Dopo non hai più mosse e sei in stallo.

Nel diagramma il Nero ha una torre in più e sta vincendo. Ma il re bianco non può muovere, e il pedone h2 è bloccato. Dopo 1.Dg8+! il Nero deve catturare la donna, e il Bianco è in stallo. Chi è in vantaggio controlla quindi prima di ogni mossa se concede all’avversario uno stallo o uno scacco perpetuo. Qui giochi con il Bianco.

! play

## Il calcolo {calcolo; mosse candidate}

Chi vuole giocare una combinazione deve calcolarla a mente, senza toccare i pezzi. Il grande maestro sovietico Aleksandr Kotov descrisse a questo scopo un metodo che si insegna ancora oggi:

- Cerca prima tutte le *mosse candidate*, le mosse che entrano in considerazione, e fissale nella mente.
- Calcola poi ogni ramo una volta sola e a fondo, invece di saltare avanti e indietro tra le varianti.
- Alla fine di ogni variante valuta la posizione che ne risulta e confronta i risultati.
- Calcola le mosse forzanti più in profondità di quelle tranquille: dopo uno scacco l’avversario ha poca scelta, dopo una mossa tranquilla moltissima.

Devi saper vedere la posizione alla fine di una variante come se fosse sulla scacchiera. Questa capacità cresce con l’esercizio: con i problemi, rigiocando partite a mente e risolvendo studi. È anche una buona abitudine, quando hai trovato una mossa vincente, cercarne ancora una migliore. Un detto attribuito a Emanuel Lasker lo dice così: quando vedi una buona mossa, cercane una migliore.

## Piccolo quiz

Otto posizioni in cui decide un motivo di questo capitolo. L’esercizio non ti dice quale.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | Il Bianco guadagna materiale.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | Il Bianco guadagna materiale.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | Il Bianco guadagna materiale.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | Il Bianco dà matto in due mosse.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | Il Bianco guadagna materiale.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | Il Bianco dà matto in quattro mosse.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | Il Nero muove e guadagna un pezzo.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | Muove il Bianco. La donna nera ha troppo da fare.

# Strategia {strategia}

Strategia significa avere un piano. Una battuta attribuita a Savielly Tartakower lo dice così: la tattica è sapere che cosa fare quando c’è qualcosa da fare; la strategia è sapere che cosa fare quando non c’è niente da fare.

## Gli elementi della posizione {valutazione; Steinitz}

Wilhelm Steinitz, il primo campione del mondo, fu il primo a scomporre sistematicamente una posizione nei suoi elementi. Chi ha la mossa e non vede tattica li esamina uno per uno:

- **Materiale**: chi ne ha di più, e quanto vale in questa posizione?
- **Sicurezza del re**: quale re è più esposto, chi può attaccare?
- **Struttura pedonale**: dove sono le debolezze, i pedoni passati, le colonne aperte?
- **Attività dei pezzi**: quali pezzi stanno bene, quali male, chi controlla le case importanti?
- **Spazio e centro**: chi ha più libertà di movimento?
- **Sviluppo**: chi ha più pezzi in gioco, chi non ha ancora arroccato?

Da questi elementi Steinitz ricavò leggi che valgono ancora. Un vantaggio nasce di solito da molti piccoli vantaggi accumulati uno dopo l’altro. Solo la parte in vantaggio può attaccare, e deve farlo, altrimenti il vantaggio svanisce. La parte in svantaggio si difende e aspetta la sua occasione. Lo *squilibrio* di una posizione, come alfiere contro cavallo o spazio contro una struttura solida, dà a entrambe le parti il loro piano.

## Il centro {centro; vantaggio di spazio; ipermodernismo}

Chi controlla il centro ha più spazio e porta più in fretta i pezzi su entrambe le ali. I pezzi al centro sono più mobili: un cavallo in e5 raggiunge otto case, uno in a1 soltanto due. Più spazio significa anche che l’avversario si riorganizza con meno facilità.

La scuola classica intorno a Siegbert Tarrasch esigeva di occupare il centro con i pedoni. Gli *ipermoderni* degli anni Venti, soprattutto Aron Nimzowitsch e Richard Réti, mostrarono che lo si può controllare anche a distanza, con alfieri in fianchetto e cavalli, per attaccare più tardi un grande centro pedonale. Entrambe le visioni fanno oggi parte del bagaglio di ogni maestro.

In base ai pedoni centrali si distingue:

- Il *centro aperto*: i pedoni centrali sono stati scambiati. Contano lo sviluppo e il gioco dei pezzi; alfieri e torri diventano forti.
- Il *centro chiuso*: i pedoni sono bloccati. Il gioco si sposta sulle ali, i cavalli acquistano valore e i piani maturano lentamente.
- Il *centro mobile*: una parte può avanzare i pedoni centrali e respingere l’avversario; l’altra deve attaccarli prima che si mettano in moto.
- Il *centro in tensione*: i pedoni si fronteggiano senza scambiarsi. Chi scioglie la tensione al momento giusto spesso si impadronisce dell’iniziativa.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | Un centro chiuso dalla difesa est-indiana: il Bianco attacca sull’ala di donna, il Nero sull’ala di re.

## Spazio e sviluppo {sviluppo; iniziativa; tempo}

Un *tempo* è una mossa. Chi perde tempi in apertura, per esempio muovendo più volte lo stesso pezzo, resta indietro nello sviluppo, e questo si paga soprattutto nelle posizioni aperte. Un vantaggio di sviluppo però è passeggero: va sfruttato prima che l’avversario recuperi, di solito aprendo la posizione.

Chi ha l’*iniziativa* crea minacce a cui l’avversario deve rispondere; detta il corso degli eventi. L’iniziativa vale spesso più di un pedone. Un vantaggio di spazio dà respiro ai tuoi pezzi e soffoca quelli avversari. Chi ha poco spazio dovrebbe scambiare pezzi, perché ogni cambio rende più mobili quelli che restano. Chi ha molto spazio evita i cambi.

## La sicurezza del re {sicurezza del re; assalto di pedoni}

In apertura e nel mediogioco un re al centro della scacchiera è in pericolo. Dopo l’arrocco lo proteggono i suoi pedoni. Non spingerli senza motivo, perché ogni mossa di pedone crea buchi in cui i pezzi avversari possono penetrare. Solo nel finale, quando le donne sono uscite di scena, il re diventa un pezzo forte e attivo.

Se le parti hanno arroccato su lati opposti, spesso decide il tempo: chi lancia per primo i pedoni contro il re avversario apre linee per le torri e la donna. Un simile *assalto di pedoni* non costa nulla all’attaccante, perché i pedoni che avanzano non proteggono il suo re. Se entrambe le parti hanno arroccato sullo stesso lato, un assalto di pedoni è rischioso, perché scopre il proprio re.

Una vecchia regola dice: attacca sull’ala verso cui punta la tua catena pedonale. Una catena bianca d4 ed e5 punta verso l’ala di re, ed è lì che stanno le chance del Bianco. L’avversario cerca controgioco sull’altro lato.

## Arrocchi opposti {arrocchi opposti}

Quando i re hanno arroccato da lati diversi, uno corto e l’altro lungo, la partita diventa di solito tagliente. Ognuno può spingere i pedoni contro il re avversario senza scoprire il proprio. Comincia una corsa: chi apre per primo linee contro il re nemico spesso vince la partita.

In queste posizioni ogni tempo conta più di un pedone. Si sacrifica materiale senza esitare per aprire una colonna, e ci si difende solo quanto basta, perché ogni mossa di difesa frena il proprio attacco. Un esempio noto è l’attacco jugoslavo contro la Variante del dragone del *Lessico delle aperture*: il Bianco arrocca lungo e lancia all’assalto i pedoni h e g, mentre il Nero attacca sul lato di donna.

## Posizioni aperte e chiuse {posizione aperta; posizione chiusa}

Come vada trattata una posizione dipende soprattutto dai pedoni centrali. Se sono stati cambiati, la posizione è *aperta*: le linee sono libere, alfieri e torri si esprimono al meglio, e un vantaggio di sviluppo conta doppio, perché il re avversario si può attaccare in fretta. Qui ogni tempo conta, e decide la tattica.

Se i pedoni centrali sono bloccati l’uno contro l’altro, la posizione è *chiusa*. Allora i cavalli sono spesso migliori degli alfieri, il gioco è più lento, e le due parti manovrano dietro i loro pedoni. Le catene pedonali indicano il piano: si gioca sull’ala verso cui puntano i propri pedoni, come il Bianco sull’ala di re con pedoni in d4 ed e5, e si prepara una rottura pedonale che apra linee là dove i propri pezzi stanno meglio.

In mezzo stanno le posizioni con colonne *semiaperte*, colonne su cui solo l’avversario ha ancora un pedone, come la colonna c per il Nero nella difesa siciliana.

## La struttura pedonale {struttura pedonale; pedoni doppiati; pedone isolato; pedone arretrato; pedone passato; pedoni sospesi; catena pedonale}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | Il Bianco ha un pedone passato in a5, pedoni doppiati in c2 e c3 e un pedone isolato in e4.

«I pedoni sono l’anima degli scacchi», scrisse François-André Danican Philidor nel 1749. Poiché i pedoni non possono tornare indietro, ogni struttura pedonale dura a lungo e determina i piani di entrambe le parti.

- I *pedoni doppiati* stanno uno dietro l’altro sulla stessa colonna e non possono proteggersi a vicenda. In compenso aprono spesso una colonna per una torre.
- Un *pedone isolato* non ha pedoni della stessa parte sulle colonne vicine; deve essere protetto dai pezzi, e la casa davanti a lui diventa una base per l’avversario.
- Un *pedone arretrato* è rimasto indietro rispetto ai vicini e non può avanzare con sicurezza; la casa davanti a lui diventa spesso l’avamposto dell’avversario.
- I *pedoni sospesi* sono due pedoni affiancati, per esempio in c4 e d4, senza vicini. Sono mobili e controllano molte case, ma quando uno avanza si aprono dei buchi.
- Un *pedone passato* non ha davanti a sé pedoni avversari, né sulla sua colonna né su quelle vicine. I pedoni passati vanno spinti!

## Il pedone di donna isolato {pedone di donna isolato; blocco}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | Il Bianco ha un pedone di donna isolato. Attacca; il Nero blocca la casa d5.

Una delle strutture più importanti della strategia scacchistica nasce da molte aperture, come il gambetto di donna, la difesa Caro-Kann o la francese. Il pedone bianco d4 non ha vicini. Questo ha due facce.

Per il Bianco: il pedone controlla le case e5 e c5, dove si stabiliscono i suoi cavalli. Le colonne semiaperte c ed e appartengono alle sue torri. Il Bianco ha più spazio e di solito chance d’attacco sull’ala di re. Spesso scioglie la tensione con la spinta d4-d5, che apre la posizione al momento giusto.

Per il Nero: nessun pedone bianco potrà mai attaccare la casa d5 davanti al pedone. Lì il Nero piazza un pezzo, meglio di tutti un cavallo, che *blocca* il pedone. Con ogni cambio di pezzi la forza d’attacco del Bianco si affievolisce, e nel finale il pedone isolato è solo una debolezza. Nimzowitsch lo riassunse così: prima frenare, poi bloccare, poi distruggere.

## Catene pedonali e attacco di minoranza {catena pedonale; attacco di minoranza; maggioranza di pedoni}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | Francese: il Nero attacca d4, la base della catena bianca.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | La struttura Carlsbad: il Bianco progetta b4 e b5.

Una *catena pedonale* è formata da pedoni disposti in diagonale uno dietro l’altro che si proteggono a vicenda, come d4 ed e5. Nimzowitsch insegnava che una catena va attaccata alla *base*, il pedone più arretrato, perché se cade la base l’intera catena perde il suo sostegno. Per questo nella difesa francese il Nero attacca il pedone d4 con …c5, e non il pedone e5.

C’è una *maggioranza di pedoni* quando una parte ha su un’ala più pedoni dell’altra. Una maggioranza sana può forzare un pedone passato, e una maggioranza sull’ala di donna è particolarmente preziosa nel finale, perché il suo pedone passato nasce lontano dai re.

Sorprendentemente, a volte si attacca con la *minoranza*. Nell’*attacco di minoranza* della struttura Carlsbad, il Bianco avanza i suoi due pedoni a e b contro i tre pedoni a, b e c del Nero. Dopo b4-b5 e il cambio in c6, al Nero resta un pedone debole in c6 o in d5, che i pezzi bianchi poi assediano.

## I pedoni passati {pedone passato; blocco; pedone passato lontano}

Un pedone passato è tanto più forte quanto più è avanzato. Un pedone passato *protetto* è difeso da un pedone della stessa parte; pedoni passati *collegati* si proteggono a vicenda e insieme sono difficili da fermare. Un pedone passato *lontano* sta lontano dall’azione e attira il re avversario, mentre il tuo re fa piazza pulita sull’altra ala.

Contro un pedone passato aiuta il *blocco*: un pezzo si piazza davanti a lui e lo ferma. Il miglior bloccatore è il cavallo, perché davanti al pedone non perde nulla della sua forza e da lì salta oltre. Una donna o una torre come bloccatore, invece, sono uno spreco.

## Le case deboli {casa debole; buco; complesso di case}

Una *casa debole* è una casa che non può più essere protetta da un pedone della propria parte. Se si trova nel tuo campo si chiama anche *buco*: un pezzo avversario può stabilirvisi per sempre. I buchi nascono dalle mosse di pedone, e poiché i pedoni non tornano indietro, restano per sempre.

Se manca un alfiere, spesso tutte le case del suo colore diventano deboli: si parla di un *complesso di case* deboli. Chi per esempio cambia il suo alfiere camposcuro dopo …g6 deve convivere con buchi in f6 e h6, in cui penetrano una donna o un cavallo avversari.

## Alfieri buoni e cattivi {alfiere cattivo; coppia degli alfieri; alfieri di colore contrario}

Un alfiere i cui pedoni sono fissati sul suo colore è *cattivo*: morde il granito. Metti quindi i tuoi pedoni preferibilmente sul colore che il tuo alfiere non controlla. I due alfieri insieme, la *coppia degli alfieri*, sono spesso più forti di alfiere e cavallo nelle posizioni aperte, perché insieme controllano case di entrambi i colori.

Gli *alfieri di colore contrario* hanno due facce. Nel mediogioco favoriscono l’attaccante, perché il suo alfiere attacca case che l’alfiere avversario non potrà mai difendere. Nel finale, invece, portano spesso alla patta, anche con due pedoni in meno, perché il difensore trasforma le case di un colore in una fortezza.

## Alfiere contro cavallo {alfiere contro cavallo}

Se sia più forte l’alfiere o il cavallo dipende dalla posizione. L’alfiere ama le posizioni aperte con pedoni su entrambe le ali, perché attraversa la scacchiera in una mossa. Il cavallo ama le posizioni chiuse e i punti d’appoggio stabili; può attaccare case di entrambi i colori e salta oltre le catene pedonali.

Un buon cavallo su un avamposto contro un alfiere cattivo imprigionato dietro i propri pedoni è l’immagine classica di un vantaggio strategico. Al contrario, un alfiere contro un cavallo in un finale con pedoni su entrambe le ali è spesso nettamente superiore.

## Cavalli e avamposti {avamposto}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | Il cavallo in d5 sta su un avamposto: il pedone e4 lo protegge e nessun pedone nero può scacciarlo.

I cavalli hanno bisogno di punti d’appoggio stabili. Un *avamposto* è una casa nel campo avversario che un tuo pedone protegge e che nessun pedone avversario può più attaccare. Per un cavallo è il posto ideale. Spesso vale la pena investire molte mosse per portarci un cavallo, e cambiare prima un pezzo avversario che potrebbe controllare la stessa casa.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | Dalla variante Sveshnikov: il cavallo in d5 e il pedone arretrato d6 segnano la partita.

## Torri e colonne aperte {colonna aperta; colonna semiaperta; settima traversa}

Le torri hanno bisogno di colonne aperte, colonne senza pedoni. Una colonna *semiaperta* ha solo pedoni avversari; lì la torre attacca un pedone. Da una colonna aperta le torri penetrano spesso in settima traversa, dove attaccano pedoni e chiudono il re avversario sull’ultima traversa. Due torri in settima, i *maiali*, come si dice nel gergo scacchistico, decidono spesso la partita.

Se non c’è una colonna aperta, la si crea, di solito con una leva di pedoni. E se una colonna aperta appartiene a entrambe le parti, se la prende chi per primo vi raddoppia le torri o controlla le case d’ingresso.

## La profilassi {profilassi}

Nimzowitsch la chiamò *profilassi*: impedire i piani dell’avversario prima che possa realizzarli. Il campione del mondo Tigran Petrosian ne fece un intero stile, e anche Anatolij Karpov ne fu un maestro. La domanda di base è: che cosa farebbe il mio avversario se adesso toccasse a lui? Spesso la mossa migliore è quella che sventa questo piano invece di perseguire il proprio.

Un piccolo esempio è la casa di fuga h3, che previene un matto del corridoio e allo stesso tempo toglie la casa g4 ai pezzi avversari. Un grande esempio è un cavallo che compie un lungo giro per occupare una casa da cui altrimenti l’avversario sfonderebbe.

## Il pezzo peggiore {pezzo peggiore}

Quando non si vedono né un attacco né una combinazione, aiuta una semplice domanda: qual è il mio pezzo messo peggio? Un alfiere dietro i propri pedoni, un cavallo sul bordo, una torre che non partecipa ancora al gioco. Porta quel pezzo su una casa migliore, e spesso ne deriva già il piano per le mosse successive.

Fai la stessa domanda per l’avversario: quale dei suoi pezzi è debole, e come gli impedisco di migliorare? Molti grandi maestri non vincono le loro partite con sacrifici spettacolari, ma migliorando i propri pezzi mossa dopo mossa, finché l’avversario non ha più mosse buone.

## I cambi e il piano {cambi; piano; principio delle due debolezze}

Chi ha più materiale dovrebbe cambiare pezzi, ma non pedoni: più la scacchiera si svuota, più il vantaggio pesa. Chi è in svantaggio evita i cambi e cerca complicazioni. Cambia i tuoi pezzi cattivi con quelli buoni dell’avversario, e cambia i pezzi che difendono le sue debolezze. Tieni quelli che attaccano.

Ogni mossa dovrebbe servire a un piano: creare una debolezza e attaccarla, aprire una colonna, migliorare i propri pezzi. La domanda «Qual è il mio pezzo peggiore?» porta spesso alla mossa migliore. Un piano nasce dalla posizione: dove sono le debolezze? Di quali case ho bisogno? Dove devono stare i miei pezzi?

Una sola debolezza spesso si può difendere. Il *principio delle due debolezze* dice: chi crea una seconda debolezza sull’altra ala sovraccarica la difesa, perché i pezzi avversari non possono stare in due posti insieme. Collegato a questo è un principio reso celebre dall’allenatore Michail Šereševskij nel suo libro sulla strategia nei finali: non avere fretta! Chi ha il vantaggio migliora con calma la posizione prima di sferrare il colpo decisivo e non concede all’avversario possibilità di controgioco.

> Un detto attribuito a Nimzowitsch recita: la minaccia è più forte della sua esecuzione. Una minaccia lega l’avversario; una minaccia eseguita lo libera.

## Il sacrificio di qualità {sacrificio di qualità}

Dare una torre per un alfiere o un cavallo si chiama *sacrificio di qualità*. Sul piano tattico serve ad aprire un attacco o a scoprire il re. Ma esiste anche il sacrificio di qualità posizionale: si dà la qualità perché il pezzo minore sarà poi più forte della torre, per esempio un cavallo su un avamposto inattaccabile, o perché la struttura di pedoni avversaria viene distrutta.

Un maestro di quest’arte fu Tigran Petrosian. Nel Torneo dei Candidati di Zurigo 1953, contro Samuel Reshevsky, offrì la qualità con 25…Te6 per portare il cavallo in d5 e bloccare i pedoni centrali bianchi. Da allora la mossa è un modello di sacrificio che non porta un attacco, ma una posizione migliore.

## Dal mediogioco al finale {semplificazione}

Molte partite si decidono nel passaggio al finale. Prima di cambiare, immagina il finale che ne risulta: il re è attivo? C’è un pedone passato lontano? L’alfiere è buono o cattivo? Un pedone in più vince quasi sempre un finale di pedoni, spesso non un finale di torri, e di rado uno con alfieri di colore contrario.

Chi ha un vantaggio semplifica verso un finale che conosce con certezza. Per questo studiare i finali conviene anche a chi preferisce attaccare: chi sa quali finali sono vinti sa anche a quali cambi puntare nel mediogioco. Di più nell’*Abbecedario dei finali*.
`,
};
