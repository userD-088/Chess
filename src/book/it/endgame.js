export default {
  title: 'Abbecedario dei finali',
  subtitle: 'Matti elementari · Pedoni · Torri',
  short: 'Finali',
  preface: `
# Prefazione

Il finale mostra quanto vale un vantaggio. Questo abbecedario spiega le posizioni e le regole che ogni scacchista dovrebbe conoscere: come dare matto con la donna o con la torre, quando un pedone può andare a promozione da solo, che cos’è l’opposizione e come vincere o difendere i finali di torre. Seguono i finali di pezzi minori, donna contro torre, le fortezze in cui la parte più debole si salva e studi celebri, le opere d’arte del finale.

Sotto alcuni diagrammi troverai *Gioca la posizione contro il computer*. La posizione viene messa sulla scacchiera e la giochi contro l’avversario più forte del computer, che si difende con tenacia e attacca con precisione. Queste partite di allenamento non contano nelle tue statistiche.
`,
  text: `
# Il re nel finale {finale}

Una volta cambiate le donne e la maggior parte dei pezzi, comincia il finale. Ora valgono leggi diverse dal mediogioco:

- Il re diventa un pezzo da combattimento. Portalo al centro e verso i pedoni.
- I pedoni passati vanno spinti: un pedone che nessun pedone avversario può più fermare vale spesso quanto un pezzo.
- Chi ha più materiale cambia i pezzi, non i pedoni; chi ne ha meno cambia i pedoni.
- Lo stallo è l’ultima risorsa della parte più debole. Chi sta vincendo tiene d’occhio le case di fuga del re avversario.
- Non avere fretta: nel finale scappa poco. Chi ha il vantaggio migliora prima re e pezzi, poi cerca la decisione.

Un’idea ritorna di continuo nel finale: lo *zugzwang*. Si chiama così una posizione in cui la parte che ha la mossa preferirebbe non muovere affatto, perché ogni mossa peggiora la sua posizione. Nel mediogioco lo zugzwang è raro; nei finali con pochi pezzi decide intere partite.

# I matti elementari {matti elementari}

Re e donna o re e torre danno sempre matto a un re solo, ma soltanto sul bordo della scacchiera. L’arte sta nello spingerlo fin lì.

## Il matto di donna {matto di donna}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Il Bianco muove e dà matto al massimo in dieci mosse.

La donna rinchiude il re: si mette a un salto di cavallo da lui e lo segue, così che la sua gabbia si restringe a ogni mossa. Quando è sul bordo, il tuo re si avvicina finché la donna può dare matto, protetta dal re o sulla traversa del bordo.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Matto sul bordo.
@s k7/8/1Q6/8/8/8/8/K7 | | | Attenzione: se muove il Nero, è stallo.

Quando al re restano solo una o due case, incombe lo stallo. Lasciagli sempre una mossa finché il tuo re non è arrivato.

## Il matto di torre {matto di torre}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Muove il Bianco: la torre taglia, il re spinge.

La torre da sola può solo tagliare il re, non respingerlo; ci pensa il tuo re. Si mette di fronte al re avversario con una casa in mezzo, e la torre dà scacco: il re deve tornare indietro di una traversa. Se proprio allora non ha mosse, la torre fa una mossa d’attesa. Sul bordo, lo scacco sulla traversa del bordo è matto. Con il gioco esatto servono al massimo 16 mosse.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Matto di torre: la torre controlla l’ottava traversa, il re le case di fuga.

## I due alfieri {coppia degli alfieri; due cavalli}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Matto con i due alfieri.

Anche due alfieri danno matto insieme al re: affiancati formano un muro che il re avversario non può attraversare, e a ogni mossa spostano questo muro un po’ più in là. Il matto riesce solo in un angolo e richiede al massimo 19 mosse con il gioco esatto.

Due cavalli da soli, invece, non possono forzare il matto: il re che si difende sfugge sempre, oppure è in stallo. Curiosamente le cose cambiano se il difensore ha ancora un pedone, perché allora ha delle mosse e non può più finire in stallo. Il compositore di studi russo Aleksej Troickij esaminò all’inizio del Novecento fin dove può essere avanzato questo pedone; il suo limite si chiama *linea di Troickij*.

## Alfiere e cavallo {alfiere e cavallo; manovra a W}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Il Bianco muove e vince, ma solo in un angolo di case chiare. Possono servire fino a 33 mosse.

Il più difficile dei matti elementari: re, alfiere e cavallo danno matto solo in un angolo del colore controllato dall’alfiere. Prima si spinge il re sul bordo. Se fugge nell’angolo sbagliato, bisogna spingerlo lungo il bordo fino a quello giusto. Per questo esiste una sequenza in cui il cavallo disegna una W sulla scacchiera: la *manovra a W*.

Chi ha vinto una volta questo finale contro un buon difensore capisce come devono collaborare re, alfiere e cavallo. Nella pratica di torneo è raro, eppure perfino dei grandi maestri l’hanno rovinato. La regola delle cinquanta mosse è qui un vero avversario.

! play

# I finali di pedoni {finale di pedoni}

Quando restano solo i re e i pedoni, spesso decide un solo tempo. I finali di pedoni si possono calcolare con più precisione di qualsiasi altra fase della partita, e chi li padroneggia sa a ogni semplificazione se vince. Un pedone in più qui basta quasi sempre.

## La regola del quadrato {regola del quadrato; pedone passato}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Muove il Bianco: il re è fuori dal quadrato, il pedone va a promozione.

Un re può ancora raggiungere un pedone passato? Immagina un quadrato con un lato che va dal pedone alla sua casa di promozione. Se il re con la sua mossa può entrare in questo quadrato, raggiunge il pedone; altrimenti il pedone passa. Se ha la mossa la parte del pedone, il re deve già trovarsi dentro. Un pedone sulla casa di partenza conta, per via del passo doppio, come se fosse una casa più avanti.

Nel diagramma il quadrato va da a4 a e8. Se muovesse il Nero, il re entrerebbe con Re5; con il Bianco al tratto è troppo tardi.

! play

## L’opposizione {opposizione; casa chiave; opposizione a distanza}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Il Bianco muove e vince con Rd6 o Rf6.

Quando i re si fronteggiano su una colonna con una casa in mezzo, chi *non* ha la mossa ha l’*opposizione*: l’altro deve scansarsi e cedere il passo.

Con re e pedone contro re vince la parte il cui re arriva davanti al pedone. Le case decisive, le *case chiave*, si trovano due traverse davanti al pedone; quando il pedone è in quinta o in sesta traversa, contano anche le case subito davanti a lui. Se il re ne raggiunge una, la partita è vinta. Nel diagramma ci si trova già: dopo 1.Rd6 Rd8 2.e6 Re8 3.e7 Rf7 4.Rd7 il pedone va a promozione.

! play

Quando i re stanno su una colonna con tre o cinque case in mezzo, si parla di *opposizione a distanza*. Anch’essa appartiene alla parte che non ha la mossa, e chi la detiene può trasformarla a ogni passo in opposizione ravvicinata. Esiste anche l’opposizione diagonale. Tutte le forme hanno in comune che la distanza è dispari e che deve muovere l’altra parte.

## Zugzwang e triangolazione {zugzwang; triangolazione; zugzwang reciproco}

In alcune posizioni perde chi deve muovere, qualunque sia la parte: uno *zugzwang reciproco*. Chi ha la scelta cerca allora di passare la mossa all’avversario. Un pedone che può ancora avanzare di una casa è per questo un prezioso *tempo di riserva*.

Se non ci sono più mosse di pedone, spesso aiuta la *triangolazione*: il tuo re percorre un triangolo in tre mosse e torna sulla stessa casa, mentre il re avversario, che ha case più limitate, per lo stesso ritorno ha bisogno di sole due mosse oppure non può scansarsi affatto. Dopo il triangolo si ripresenta la stessa posizione, ma con l’avversario al tratto.

## Il pedone passato lontano {pedone passato lontano}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | Il Bianco ha un pedone passato lontano e vince.

Un pedone passato lontano dagli altri pedoni è di solito decisivo in un finale di pedoni. Il re avversario deve fermarlo e così si allontana dai propri pedoni. Nel frattempo il re della parte più forte marcia sull’altra ala e fa piazza pulita. Spesso si sacrifica perfino il pedone passato lontano solo per attirare lontano il re avversario.

Nel diagramma il Bianco spinge il pedone a. Il re nero lo raggiunge, ma poi si trova nell’angolo, mentre il re bianco prende i pedoni g7 e h7 e porta lui stesso un pedone a promozione.

! play

## Lo sfondamento {sfondamento}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Il Bianco muove e sfonda: 1.b6!

Tre pedoni contro tre su colonne vicine, ed entrambi i re lontani: vince con uno *sfondamento* la parte i cui pedoni hanno già raggiunto la quinta traversa. Dopo 1.b6! il Nero cattura con uno dei due pedoni. A 1…axb6 segue 2.c6! bxc6 3.a6, a 1…cxb6 segue 2.a6! bxa6 3.c6, e in entrambi i casi un pedone bianco raggiunge la casa di promozione prima che arrivi il re nero.

! play

## Il pedone di torre {pedone di torre}

@ k7/8/K7/P7/8/8/8/8 | | | Patta: il re nero non lascia l’angolo.

Con un pedone sulla colonna a o h queste regole non aiutano più: se il re difensore raggiunge l’angolo davanti al pedone, non lo si può scacciare senza metterlo in stallo. Il finale è patta. Basta perfino che il re difensore controlli le case davanti al pedone, per esempio in c7 o c8 contro un pedone in a5.

## Il pedone passato protetto {pedone passato protetto}

Un pedone passato difeso da un pedone dello stesso colore si chiama *pedone passato protetto*. In un finale di pedoni vale oro: il re avversario non può catturarlo, perché la casa è difesa, eppure non può mai allontanarsene troppo, altrimenti il pedone corre a promuovere. Gli resta legato come da una catena.

Il tuo re, invece, ha mano libera. Va sull’altra ala e lì cattura i pedoni, mentre il re avversario può solo stare a guardare. Per questo un pedone passato protetto vale spesso più di un pedone in più altrove. Chi lo ha contro deve attaccare il pedone che lo protegge o crearsi un proprio pedone passato prima che il re avversario arrivi ai suoi pedoni.

## La spallata {spallata}

In una corsa i re possono sbarrarsi la strada a vicenda. Un re che si mette sulla strada del re avversario, costringendolo a una deviazione, lo respinge con una *spallata*. Poiché una deviazione costa mosse, la spallata decide spesso i finali di pedoni: il re che difende arriva con una mossa di ritardo.

La stessa idea funziona nei finali di torre, dove la torre spinge con uno scacco il re avversario dalla parte sbagliata, e nelle corse tra due pedoni passati. Del resto il cammino di un re sulla scacchiera è spesso sorprendentemente flessibile: lo studio di Réti che segue mostra come un re possa perseguire due obiettivi contemporaneamente lungo una diagonale senza perdere tempo.

## Lo studio di Réti {studio di Réti; studio}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Il Bianco muove e patta, anche se non può raggiungere il pedone nero.

Nel 1921 Richard Réti pubblicò uno studio che sembra un gioco di prestigio. Il re bianco si trova molto fuori dal quadrato del pedone h5, e il re nero sorveglia il pedone bianco. Ma il re cammina in diagonale, e in diagonale persegue due obiettivi insieme: 1.Rg7! h4 2.Rf6 Rb6 3.Re5! Ora o raggiunge il pedone h, o sostiene il proprio pedone: 3…h3 4.Rd6 h2 5.c7 h1D 6.c8D con patta, e a 3…Rxc6 segue 4.Rf4, e il re è nel quadrato.

La lezione dello studio: un re in diagonale avanza altrettanto in fretta che in linea retta, e strada facendo può creare minacce in due direzioni. Qui giochi con il Bianco e devi trovare la patta.

! play

## Piccolo quiz

Quattro finali di pedoni in cui una sola mossa raggiunge lo scopo.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Il Bianco muove e vince.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Il Bianco muove e vince.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Il Bianco muove e vince.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Il Bianco muove e patta.

# I finali di pezzi minori {finale di pezzi minori}

Nei finali con alfieri e cavalli conta soprattutto la struttura pedonale: decide quale pezzo è forte e quale debole. Il re qui è ancora più importante che nei finali di torre, perché i pezzi minori da soli non riescono quasi a fermare un re attivo.

## Alfiere contro cavallo {alfiere contro cavallo}

Con pedoni su entrambe le ali l’alfiere è di solito superiore al cavallo: passa da un’ala all’altra in una mossa, mentre il cavallo ne ha bisogno di tre o quattro. Un pedone passato sul bordo è particolarmente sgradevole per il cavallo, perché lì ha poche case da cui fermarlo.

Se tutti i pedoni sono su un’ala o la posizione è chiusa, il cavallo diventa pari o persino più forte, soprattutto contro un alfiere cattivo i cui pedoni sono fissati sul suo colore. Chi ha l’alfiere mette quindi i pedoni sull’altro colore, e chi ha il cavallo cerca di fissare i pedoni avversari sul colore dell’alfiere.

## Alfieri di colore contrario {alfieri di colore contrario}

Se ogni parte ha un solo alfiere e corrono su colori diversi, il finale è spesso patta anche con due pedoni in meno. Il difensore mette re e alfiere sulle case davanti ai pedoni controllate dal suo alfiere, e nessun pezzo avversario passa. La parte più forte ha chance di vittoria soprattutto con due pedoni passati molto distanti: allora un solo alfiere non può fermarli entrambi e il re non può essere dappertutto.

## Alfieri dello stesso colore {alfieri dello stesso colore}

Quando i due alfieri corrono sullo stesso colore, si contendono le stesse case, e un pedone in più vince molto più spesso che con alfieri di colore contrario. Un alfiere attacca i pedoni avversari che stanno sul suo colore; perciò si mettono i propri pedoni sull’altro colore, dove l’alfiere avversario non arriva.

Con alfiere e un pedone contro alfiere, chi difende di solito pareggia se il suo re si trova davanti al pedone su una casa che l’alfiere avversario non può attaccare: da lì non lo si può scacciare. Se il re non è davanti al pedone, l’attaccante cerca di allontanare l’alfiere avversario dalla diagonale da cui ferma il pedone, spesso interponendo il proprio alfiere.

## I finali di cavallo {finale di cavallo}

Michail Botvinnik diceva che i finali di cavallo sono in realtà finali di pedoni. Intendeva dire che, come nei finali di pedoni, decidono la posizione del re, il tempo e i pedoni passati, e che un pedone in più di solito vince. Un cavallo ha bisogno di molte mosse per cambiare ala, e contro un pedone passato molto avanzato è spesso impotente. In compenso i cavalli permettono forchette sorprendenti che nessun’altra combinazione di pezzi offre.

## Cavallo contro pedoni {cavallo contro pedone}

Un cavallo ferma un pedone passato isolato se raggiunge in tempo una casa davanti a lui; una volta piazzato davanti al pedone, è difficile scacciarlo. Fa più fatica contro un pedone di torre: sul bordo ha poche case, e un pedone in settima traversa sostenuto dal suo re spesso non si può più fermare.

Contro due pedoni passati uniti, un cavallo da solo è di solito impotente, e contro due pedoni molto distanti ancora di più. Qui deve aiutare il re. E viceversa: contro un cavallo, crea pedoni passati su entrambe le ali o sul bordo, dove il cavallo è più lento. Gli servono molte mosse per passare da un’ala all’altra, e nel finale sono proprio quelle mosse a mancargli.

# I finali di torre {finale di torre}

I finali di torre sono i più frequenti di tutti; circa una partita su due che arriva al finale finisce in uno di essi. Una battuta attribuita a Savielly Tartakower dice che tutti i finali di torre sono patti. Non è proprio così, ma un pedone in più qui spesso non basta. Due posizioni devi conoscerle: una per vincere, l’altra per difendersi.

## La posizione di Lucena {posizione di Lucena; costruire il ponte}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Il Bianco muove e vince costruendo il ponte.

Il re bianco sta davanti al suo pedone in settima traversa, la sua torre taglia il re nero e la torre nera trattiene il re bianco con gli scacchi. Il Bianco vince *costruendo il ponte*: 1.Td1+ Re7 2.Td4! La torre va in quarta traversa. Ora il re esce, e contro gli scacchi laterali la torre si interpone: 2…Ta1 3.Rc7 Tc1+ 4.Rb6 Tb1+ 5.Rc6 Tc1+ 6.Rb5 Tb1+ 7.Tb4.

! play

## La posizione di Philidor {posizione di Philidor}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Il Nero muove e patta.

Il re difensore sta davanti al pedone, la sua torre sulla terza traversa vista dal suo lato. Lì tiene lontano il re bianco: finché il pedone non avanza, la torre aspetta su questa traversa. Se il pedone va in sesta traversa, la torre torna subito in fondo e dà scacco dopo scacco, perché ora il re bianco non trova riparo davanti a lei. Qui giochi con il Nero.

! play

## Il re tagliato fuori {re tagliato fuori}

Se il re difensore non riesce a mettersi davanti al pedone, tutto dipende da quanto è tagliato fuori. Se la torre avversaria sta su una colonna tra lui e il pedone, un re tagliato fuori di una colonna di solito arriva ancora in tempo. Se è tagliato fuori di due colonne o più, un pedone già in quarta traversa di regola vince: il re bianco lo scorta in avanti, e alla fine nasce la posizione di Lucena.

Tagliare lungo una traversa è altrettanto importante. Se il re difensore sta in quinta traversa e il pedone è ancora in seconda, una torre in quarta traversa può tenere a lungo il re lontano dal pedone.

## Il lato corto e il lato lungo {lato corto; lato lungo}

Un pedone divide la scacchiera in un lato corto e un lato lungo. Un pedone sulla colonna e, per esempio, ha tre colonne di spazio verso la colonna h e quattro verso la colonna a. Il re difensore va sul lato corto, la torre del difensore sul lato lungo: solo da grande distanza può dare scacchi laterali senza che il re avversario la attacchi. Come regola pratica, tra torre e pedone dovrebbero esserci almeno tre colonne.

## Le torri vanno dietro ai pedoni passati {regola di Tarrasch}

Una torre dietro un pedone passato diventa più forte a ogni passo del pedone, una torre davanti a lui sempre più debole. Ciò vale per i tuoi pedoni passati come per quelli dell’avversario; dal nome del didatta Siegbert Tarrasch si chiama *regola di Tarrasch*. Inoltre, una torre attiva che attacca e dà scacco vale spesso un pedone nel finale. Una torre passiva che si limita a difendere un pedone, invece, spesso perde l’intera partita.

## La torre in settima traversa {settima traversa}

Una torre che penetra in settima traversa è una delle armi più forti del finale. Lì stanno i pedoni avversari che non hanno ancora mosso, e la torre li attacca di lato, dove possono solo difendersi a vicenda. Allo stesso tempo chiude il re avversario sull’ultima traversa. Due torri in settima traversa sono spesso decisive: catturano i pedoni uno dopo l’altro, costringono a uno scacco perpetuo o danno matto al re chiuso in trappola.

Per questo spesso conviene dare un pedone se in cambio la torre arriva in settima traversa. Chi difende, dal canto suo, cerca di proteggere la settima traversa con la torre o con il re prima che ci arrivi l’avversario.

## Torre contro pedone {torre contro pedone}

Una torre batte quasi sempre un pedone solo se il suo re arriva in tempo. Diventa problematico quando il pedone è già molto avanzato e il suo re lo scorta, mentre il tuo re è lontano. Allora conta ogni tempo. Un trucco utile è la spallata: la torre dà scacco e costringe il re avversario a scansarsi, lontano dalla casa verso cui si dirige il tuo re.

## Un pedone in più {pedone in più}

Con quattro pedoni contro tre sulla stessa ala, un finale di torre è di solito patta se il difensore gioca con precisione. Anche tre contro due su un’ala spesso si tiene. Le chance sono molto migliori se il pedone in più è un pedone passato sull’altra ala. Allora lega la torre avversaria, e il tuo re penetra nella posizione.

Se il pedone passato è sul bordo e la tua torre davanti a lui, diciamo il pedone in a6 e la torre in a8, l’avversario si difende con la torre di lato, sulla sesta traversa dietro il pedone. Questa difesa prende il nome dal compositore di studi ceco Josef Vančura, che la descrisse nel 1924.

## Due pedoni passati uniti contro una torre {pedoni passati uniti}

Due pedoni passati uniti tengono testa a una torre se sono abbastanza avanzati e il re avversario è lontano. Una regola pratica: due pedoni passati uniti in sesta traversa battono da soli una torre, perché appena uno dei due mette piede in settima, la torre può fermarlo solo sacrificandosi.

Più indietro di solito vince la torre: attacca i pedoni da dietro o di lato e li costringe ad avanzare uno alla volta finché non arriva il suo re ad aiutarla. Con il re davanti ai pedoni, il difensore spesso resiste perfino contro pedoni in quinta traversa. Come spesso nel finale, decide la posizione dei re.

# Donna e torre contro meno {donna contro pedone; donna contro torre}

Alcuni finali con un grande vantaggio materiale sono più difficili di quanto sembrino.

## Donna contro pedone {donna contro pedone}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Contro il pedone d la donna vince.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Contro il pedone c in settima traversa è solo patta.

Se un pedone scortato dal suo re si trova sulla penultima traversa, la donna vince contro un pedone centrale o di cavallo: con scacchi e inchiodature costringe il re a mettersi davanti al pedone, e ogni volta il tuo re guadagna una mossa per avvicinarsi. Contro un pedone d’alfiere o di torre questo non funziona, perché il re difensore va nell’angolo, dove catturare il pedone lo mette in stallo. Se il tuo re è abbastanza vicino, si vince anche lì.

## Donna contro torre {donna contro torre}

La donna vince contro la torre, ma è uno dei compiti più difficili del finale. La torre resta vicino al suo re, e la donna deve separarli con scacchi e attacchi doppi. Philidor mostrò già nel 1777 la posizione a cui tutto conduce: il re difensore sul bordo, la torre davanti a lui, e la donna costringe la torre, con una mossa d’attesa, a separarsi dal suo re.

## La torre contro un pezzo minore {torre contro alfiere; torre contro cavallo}

Una torre contro un alfiere o un cavallo da soli è di solito patta. Contro l’alfiere il re si rifugia nell’angolo il cui colore l’alfiere non controlla: nell’altro angolo minaccia il matto. Contro il cavallo il re resta possibilmente al centro, e il cavallo gli sta vicino; sul bordo o nell’angolo il cavallo viene catturato facilmente.

# I finali di donna {finale di donna}

Quando restano solo le donne e qualche pedone, contano soprattutto due cose: i pedoni passati e la sicurezza dei re. La donna è così mobile che può intervenire quasi ovunque; basta un solo pedone passato molto avanzato per legare la donna avversaria. Più importante di un pedone in più è spesso quale pedone passato è più avanzato e quale re è meglio riparato.

## Lo scacco perpetuo {scacco perpetuo}

L’arma più forte di chi difende in un finale di donna è lo *scacco perpetuo*: la donna dà scacco dopo scacco, e il re avversario non trova riparo. Se non può sfuggire agli scacchi, la partita è patta, perché prima o poi la posizione si ripete. Chi è in vantaggio, quindi, pensa prima di tutto al proprio re. Qualche pedone dietro cui ripararsi vale di più, in un finale di donna, di un pedone in più sulla scacchiera.

## Donna e pedone contro donna {scacco incrociato}

Con donna e pedone contro donna decide la posizione del re che difende. Se si trova davanti al pedone, la partita è di solito patta. Se è lontano, il lato più forte ha buone possibilità di vincere, ma la strada è lunga: a ogni passo del pedone il re deve sfuggire agli scacchi. Qui aiuta lo *scacco incrociato*: uno scacco si para interponendo la propria donna, che a sua volta dà scacco. Allora la donna avversaria deve cambiarsi o smettere di dare scacco.

Sorprendentemente, il re spesso non cerca riparo accanto al proprio pedone, ma vicino al re avversario. Lì la donna avversaria non può quasi più dare scacco senza concedere uno scacco incrociato.

# Piccole fortezze {fortezza}

A volte la parte più debole tiene la patta nonostante il materiale in meno, perché l’avversario non riesce più a entrare nella sua posizione. Questo si chiama *fortezza*.

## L’alfiere sbagliato {alfiere sbagliato}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | L’alfiere non controlla la casa di promozione h8: patta.

Con alfiere e pedone di torre si vince solo se l’alfiere controlla la casa di promozione. Se è dell’altro colore, il re avversario si trincera nell’angolo, ed è patta, anche con più pedoni sulla stessa colonna di torre.

## Non basta per dare matto {materiale insufficiente}

Re e cavallo o re e alfiere non possono dare matto, e nemmeno due cavalli possono forzarlo. Chi cambia verso un finale del genere si salva con la patta. Se nessuna delle due parti può più dare matto, Marble Chess chiude la partita da solo.

# Gli studi {studio}

Uno *studio* è una posizione composta in cui una parte vince o patta per una via sorprendente e unica. Gli studi sono la forma d’arte del finale: mostrano idee allo stato puro, e chi li risolve allena il calcolo meglio che con qualsiasi altro esercizio.

## La posizione di Saavedra {posizione di Saavedra; sottopromozione}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Il Bianco muove e vince.

Lo studio più famoso della storia degli scacchi nacque a Glasgow nel 1895. Georges Barbier aveva pubblicato la posizione come patta, ma il sacerdote spagnolo Fernando Saavedra trovò la vittoria: 1.c7 Td6+ 2.Rb5 Td5+ 3.Rb4 Td4+ 4.Rb3 Td3+ 5.Rc2. Ora il pedone sembra andare a donna, ma 5…Td4! tende una trappola: dopo 6.c8D? Tc4+! 7.Dxc4 il Nero è in stallo.

Il Bianco promuove quindi a torre: 6.c8T!! Ora minaccia 7.Ta8 matto, il Nero deve giocare 6…Ta4, e dopo 7.Rb3! minacciano sia il matto in c1 sia la cattura della torre. Una simile *sottopromozione* a un pezzo più debole è rara nelle partite; negli studi è un motivo prediletto.

! play
`,
};
