export default {
  title: 'Le regole degli scacchi',
  subtitle: 'Una guida tascabile',
  short: 'Regole',
  preface: `
# Prefazione

Questo libretto riassume in poche pagine le regole degli scacchi così come le ha stabilite la FIDE, la Federazione internazionale degli scacchi. Serve per una consultazione rapida; *Le basi degli scacchi* le spiega per esteso, con molti esempi.
`,
  text: `
# Il gioco {regole degli scacchi}

## Scacchiera e pezzi {posizione iniziale}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | La posizione iniziale.

Gli scacchi si giocano su una scacchiera di 64 case chiare e scure, sistemata in modo che ogni giocatore abbia una casa chiara nell’angolo alla sua destra. Ogni giocatore ha 16 pezzi: un re, una donna, due torri, due alfieri, due cavalli e otto pedoni. All’inizio la donna sta su una casa del proprio colore.

## A turno {mossa}

Il Bianco muove per primo, poi i giocatori si alternano. Ogni mossa sposta esattamente un pezzo; solo l’arrocco ne sposta due. Chi ha il tratto deve muovere, anche se ogni mossa lo danneggia.

## Lo scopo {scopo del gioco}

Lo scopo è dare scacco matto al re avversario: è attaccato e non ha via di scampo. Una partita finisce anche quando un giocatore abbandona, quando gli scade il tempo, oppure con la patta.

# Come si muovono i pezzi {movimento dei pezzi}

| Pezzo | Movimento |
| Re | una casa in qualsiasi direzione |
| Donna | di quante case vuole, in linea retta o in diagonale |
| Torre | di quante case vuole, in linea retta |
| Alfiere | di quante case vuole, in diagonale |
| Cavallo | due case in linea retta e una di lato |
| Pedone | una casa in avanti, due alla sua prima mossa |

Solo il cavallo può scavalcare altri pezzi; tutti gli altri hanno bisogno di una via libera. Un pezzo cattura spostandosi sulla casa di un pezzo avversario, che lascia la scacchiera. Il pedone cattura in modo diverso da come muove: di una casa in diagonale in avanti. Non si possono catturare i propri pezzi, né il re avversario: a lui si dà matto.

# Mosse speciali

## L’arrocco {arrocco}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | Il re si sposta di due case, la torre lo scavalca.

Una volta per partita il re e una torre muovono insieme: il re va di due case verso la torre, e la torre si porta sulla casa che il re ha attraversato. È consentito solo se

- né il re né quella torre si sono già mossi,
- tra di loro non c’è nulla,
- il re non è sotto scacco e non attraversa né raggiunge una casa attaccata.

## La presa en passant {en passant}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Il Nero ha appena giocato d7-d5; il Bianco cattura exd6 en passant.

Quando un pedone avanza di due case dalla sua casa di partenza e si ferma proprio accanto a un pedone avversario, quel pedone può catturarlo alla mossa immediatamente successiva come se fosse avanzato di una sola casa. Il pedone che cattura finisce sulla casa saltata, e il pedone catturato scompare dalla scacchiera. Chi non coglie subito l’occasione la perde.

## La promozione {promozione}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | Con b7-b8 il pedone diventa donna, torre, alfiere o cavallo.

Quando un pedone raggiunge l’ultima traversa, nella stessa mossa diventa una donna, una torre, un alfiere o un cavallo del suo colore, a scelta del giocatore. Sulla scacchiera possono quindi esserci più donne contemporaneamente. Quasi sempre si sceglie la donna; scegliere un pezzo più debole si chiama *sottopromozione*.

# Scacco e matto

## Lo scacco {scacco}

Un re attaccato è sotto scacco. Lo scacco va parato subito: muovendo il re, catturando il pezzo che attacca o interponendo un pezzo. Nessuna mossa può lasciare o mettere sotto scacco il proprio re.

## Lo scacco matto {scacco matto}

@s f2f3 e7e5 g2g4 d8h4 | | | Il matto dell’imbecille: 1.f3 e5 2.g4 Dh4#.

Se lo scacco non può essere parato, il re ha subito scacco matto. La partita è finita e vince il giocatore che ha dato matto.

# La patta {patta; stallo; ripetizione; regola delle cinquanta mosse}

La partita è patta quando

- il giocatore che ha il tratto non ha mosse legali ma non è sotto scacco (*stallo*),
- entrambi i giocatori si accordano per la patta,
- la stessa posizione si presenta per la terza volta con lo stesso giocatore al tratto e le stesse mosse possibili, e un giocatore reclama la patta; alla quinta volta la partita finisce da sé,
- per cinquanta mosse nessuno dei due ha mosso un pedone né catturato nulla, e un giocatore reclama la patta; dopo 75 mosse di questo tipo la partita finisce da sé,
- nessuno dei due può più dare matto, nemmeno con le mosse più goffe dell’avversario (una *posizione morta*), per esempio re contro re, re e alfiere contro re, oppure re e cavallo contro re.

In Marble Chess la partita finisce da sé già alla terza ripetizione e dopo cinquanta mosse.

@s k7/8/1Q6/8/8/8/8/7K | | | Il Nero, che ha il tratto, è in stallo.

# L’orologio {orologio; tempo scaduto}

Con l’orologio ogni giocatore ha un tempo di riflessione fisso. Dopo aver mosso, il giocatore preme l’orologio e comincia a scorrere il tempo dell’avversario. Chi esaurisce per primo il suo tempo perde, a meno che l’avversario non possa più dare matto in alcun modo: allora la partita è patta. Con l’*incremento*, dopo ogni mossa si aggiungono alcuni secondi. L’ha inventato Bobby Fischer: evita che un giocatore perda una posizione vinta solo perché gli scade il tempo.

| Tipo | Tempo di riflessione per giocatore |
| Classica | un’ora o più, nei grandi tornei spesso 90 minuti per 40 mosse, poi 30 minuti, più 30 secondi a mossa |
| Rapid | più di 10 e meno di 60 minuti |
| Blitz | 10 minuti o meno |
| Bullet | meno di tre minuti, molto diffuso online |

# Alla scacchiera {pezzo toccato}

- Se tocchi deliberatamente uno dei tuoi pezzi, devi muoverlo; se tocchi un pezzo avversario, devi catturarlo, se puoi. Per sistemare un pezzo sulla sua casa, dillo prima: *acconcio* (*j’adoube*).
- Una mossa illegale viene ritirata. In torneo, la prima volta l’avversario riceve due minuti in più, e una seconda mossa illegale fa perdere la partita; Marble Chess consente solo mosse legali.
- La patta si propone dopo aver fatto la propria mossa e prima di premere l’orologio.
- Nelle partite a cadenza lunga ogni giocatore trascrive tutte le mosse su un formulario.
- I telefoni cellulari e gli altri dispositivi elettronici sono vietati nella sala di gioco; chi viene trovato con uno addosso di solito perde la partita.
- Non disturbare l’avversario, non usare aiuti esterni e stringigli la mano prima e dopo la partita.

# Chess960 {Chess960}

Negli scacchi Chess960, detti anche scacchi casuali di Fischer, i pezzi della prima traversa vengono sorteggiati prima di ogni partita; i pedoni stanno al solito posto. Valgono due condizioni: gli alfieri stanno su case di colore diverso, e il re sta da qualche parte tra le due torri. I pezzi del Nero rispecchiano quelli del Bianco. Ne risultano 960 posizioni iniziali possibili, tra cui quella consueta.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Una delle 960 posizioni iniziali.

Tutte le regole restano le stesse; solo l’arrocco è generalizzato: dopo l’arrocco corto re e torre stanno su g1 e f1 come negli scacchi normali, dopo quello lungo su c1 e d1. Tutte le case tra il re e la torre e le loro case di arrivo devono essere libere, a parte il re e la torre stessi, e il re non può essere sotto scacco né attraversare una casa attaccata.

# I tornei {torneo}

Chi gioca in un circolo o nei tornei incontra regole che vanno oltre il gioco sulla scacchiera: come si abbinano i giocatori, come si contano i punti, che cosa significa il punteggio Elo e come si ottiene un titolo.

## Le formule di torneo {girone all’italiana; sistema svizzero; eliminazione diretta}

In un *girone all’italiana* ognuno gioca contro tutti, in un doppio girone due volte, una con il Bianco e una con il Nero. Così si gioca anche il Torneo dei Candidati, il cui vincitore sfida il campione del mondo. Con molti partecipanti questo richiede troppo tempo. Allora si gioca con il *sistema svizzero*, usato per la prima volta a Zurigo nel 1895: c’è un numero fisso di turni, e a ogni turno si affrontano giocatori con lo stesso punteggio. Così i migliori si incontrano presto, senza che ognuno debba giocare contro tutti.

Nell’*eliminazione diretta* chi perde un incontro è fuori; spesso sono due partite, seguite in caso di parità da partite rapide e lampo. Così si disputa la Coppa del Mondo FIDE.

| Turno | Scacchiera 1 | Scacchiera 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

La tabella mostra un girone all’italiana con quattro giocatori; chi è nominato per primo ha il Bianco.

## Punti e spareggi {spareggio tecnico; Buchholz; Sonneborn-Berger}

Una vittoria vale un punto, una patta mezzo punto, una sconfitta nulla. Se alla fine più giocatori hanno gli stessi punti, decide lo *spareggio tecnico*. Per il *Buchholz* si sommano i punti di tutti gli avversari: chi ha incontrato avversari più forti passa davanti. Per il *Sonneborn-Berger* si contano per intero i punti degli avversari battuti e per metà quelli degli avversari con cui si è pattato. Altri criteri sono lo scontro diretto e il numero di vittorie. Quando è in palio un titolo, spesso si gioca uno spareggio a cadenza più rapida.

## Le gare a squadre {incontro a squadre; Olimpiadi degli scacchi}

In un incontro a squadre due squadre si affrontano su più scacchiere, di solito da quattro a otto. I giocatori siedono in ordine di forza, il più forte in prima scacchiera, e i colori si alternano da una scacchiera all’altra. Ogni partita porta punti individuali, e la squadra che ne raccoglie di più vince l’incontro e ottiene i punti di squadra. In molti paesi esistono campionati in cui i circoli si affrontano per un’intera stagione.

La più grande competizione a squadre sono le *Olimpiadi degli scacchi*, disputate dal 1927, per lo più ogni due anni. Vi giocano su quattro scacchiere squadre di quasi tutti i paesi del mondo, in un torneo open e in uno femminile.

## Il punteggio Elo {punteggio Elo; rating}

Il punteggio Elo stima la forza di gioco. Dalla differenza tra due punteggi si ricava quanti punti ci si può aspettare in media contro l’altro. Chi ottiene più del previsto sale, altrimenti il punteggio scende. Quanto si muove dipende dal coefficiente di sviluppo: i giocatori nuovi guadagnano e perdono punti più in fretta di quelli esperti, perché il loro punteggio rispecchi presto la loro forza.

| Differenza | Punteggio atteso del più forte |
| 0 | 50% |
| 100 | 64% |
| 200 | 76% |
| 300 | 85% |
| 400 | 91% |

Un buon giocatore di circolo ha circa 1800-2000 punti, i grandi maestri di solito più di 2500, e l’élite mondiale supera i 2750. Anche Marble Chess stima la tua forza secondo questo principio; il passaporto del giocatore, nelle statistiche, ne mostra l’andamento.

## I titoli {grande maestro; maestro internazionale; maestro FIDE}

La FIDE assegna titoli a vita. Quelli di *grande maestro* e di *maestro internazionale* li ha introdotti nel 1950. Per questi due titoli servono un punteggio minimo e diverse *norme*, cioè risultati particolarmente buoni in tornei con giocatori titolati di paesi diversi, su almeno 27 partite in tutto. I titoli di maestro FIDE e di candidato maestro si ottengono con il solo punteggio. Esistono anche titoli femminili; tutti gli altri titoli sono aperti anche alle donne.

| Titolo | Sigla | Punteggio |
| Grande maestro | GM | 2500 |
| Maestro internazionale | IM | 2400 |
| Maestro FIDE | FM | 2300 |
| Candidato maestro | CM | 2200 |
| Grande maestro femminile | WGM | 2300 |
| Maestro internazionale femminile | WIM | 2200 |
| Maestro FIDE femminile | WFM | 2100 |
| Candidato maestro femminile | WCM | 2000 |
`,
};
