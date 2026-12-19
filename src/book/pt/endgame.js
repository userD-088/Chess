export default {
  title: 'Cartilha de finais',
  subtitle: 'Mates básicos · Peões · Torres',
  short: 'Finais',
  preface: `
# Prefácio

O final mostra quanto vale uma vantagem. Esta cartilha explica as posições e as regras que todo enxadrista deveria conhecer: como dar mate com a dama ou com a torre, quando um peão consegue promover sozinho, o que é a oposição e como ganhar ou segurar os finais de torre. Depois vêm os finais de peças menores, dama contra torre, as fortalezas em que o lado mais fraco se salva e estudos famosos, as obras de arte do final.

Debaixo de alguns diagramas você encontra *Jogar a posição contra o computador*. A posição é colocada no tabuleiro, e você a joga contra o adversário mais forte do computador, que se defende com tenacidade e ataca com precisão. Essas partidas de treino não contam nas suas estatísticas.
`,
  text: `
# O rei no final {final}

Depois que as damas e a maioria das peças foram trocadas, começa o final. Agora valem outras leis que no meio-jogo:

- O rei vira uma peça de combate. Leve-o para o centro e para perto dos peões.
- Peões passados devem ser empurrados: um peão que nenhum peão adversário consegue mais parar muitas vezes vale tanto quanto uma peça.
- Quem tem mais material troca peças, não peões; quem tem menos troca peões.
- O afogamento é o último recurso do lado mais fraco. Quem está ganhando fica de olho nas casas de fuga do rei adversário.
- Não se apresse: no final pouca coisa escapa. Quem tem a vantagem melhora primeiro o rei e as peças antes de buscar a decisão.

Uma ideia volta sempre no final: o *zugzwang*. É o nome de uma posição em que o lado que tem a vez preferiria não jogar, porque qualquer lance piora sua posição. No meio-jogo o zugzwang é raro; nos finais com poucas peças ele decide partidas inteiras.

# Os mates básicos {mates básicos}

Rei e dama ou rei e torre sempre dão mate num rei sozinho, mas só na borda do tabuleiro. A arte está em levá-lo até lá.

## O mate com a dama {mate com a dama}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Jogam as brancas e dão mate em no máximo dez lances.

A dama cerca o rei: ela se coloca a um salto de cavalo dele e o acompanha, de modo que sua jaula fica menor a cada lance. Quando ele está na borda, o seu próprio rei se aproxima até que a dama possa dar mate, protegida pelo rei ou na fileira da borda.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Mate na borda.
@s k7/8/1Q6/8/8/8/8/K7 | | | Cuidado: se for a vez das pretas, é afogamento.

Quando o rei só tem uma ou duas casas, o afogamento ameaça. Deixe-lhe sempre um lance até que o seu próprio rei tenha chegado.

## O mate com a torre {mate com a torre}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Jogam as brancas: a torre corta, o rei empurra.

A torre sozinha só consegue cortar o rei, não empurrá-lo para trás; isso é trabalho do seu próprio rei. Ele se coloca diante do rei adversário com uma casa entre eles, e a torre dá xeque: o rei precisa recuar uma fileira. Se justamente nesse momento ele não tiver lance, a torre faz um lance de espera. Na borda, o xeque na fileira da borda é mate. Com jogo exato, bastam no máximo 16 lances.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Mate com a torre: a torre controla a oitava fileira, o rei as casas de fuga.

## Os dois bispos {par de bispos; dois cavalos}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Mate com os dois bispos.

Dois bispos junto com o rei também dão mate: lado a lado, formam uma parede que o rei adversário não consegue atravessar, e a cada lance empurram essa parede um pouco mais. O mate só sai num canto e leva no máximo 19 lances com jogo exato.

Dois cavalos sozinhos, ao contrário, não conseguem forçar o mate: o rei que se defende sempre escapa, ou fica afogado. Curiosamente isso muda quando o defensor ainda tem um peão, pois então ele tem lances e não pode mais ser afogado. O compositor de estudos russo Alexei Troitzky examinou no começo do século XX até onde esse peão pode ter avançado; seu limite se chama *linha de Troitzky*.

## Bispo e cavalo {bispo e cavalo; manobra em W}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Jogam as brancas e ganham, mas só num canto de casas claras. Pode levar até 33 lances.

O mais difícil dos mates básicos: rei, bispo e cavalo só dão mate num canto da cor que o bispo controla. Primeiro o rei é empurrado para a borda. Se ele fugir para o canto errado, é preciso levá-lo ao longo da borda até o certo. Para isso existe uma sequência em que o cavalo desenha um W no tabuleiro: a *manobra em W*.

Quem já ganhou esse final uma vez contra um bom defensor entende como rei, bispo e cavalo devem trabalhar juntos. Ele é raro na prática de torneios e, mesmo assim, até grandes mestres já o estragaram. A regra dos cinquenta lances é aqui um adversário de verdade.

! play

# Os finais de peões {final de peões}

Quando só restam os reis e peões, muitas vezes um único tempo decide. Os finais de peões podem ser calculados com mais precisão que qualquer outra fase da partida, e quem os domina sabe, a cada simplificação, se ela ganha. Um peão a mais aqui quase sempre basta.

## A regra do quadrado {regra do quadrado; peão passado}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Jogam as brancas: o rei está fora do quadrado, o peão promove.

Um rei ainda consegue alcançar um peão passado? Imagine um quadrado em que um dos lados vai do peão até sua casa de promoção. Se o rei consegue entrar nesse quadrado com o seu lance, ele alcança o peão; senão, o peão passa. Se a vez é do lado do peão, o rei já precisa estar dentro. Um peão na casa inicial conta, por causa do passo duplo, como se estivesse uma casa à frente.

No diagrama o quadrado vai de a4 a e8. Se fosse a vez das pretas, o rei entraria com Re5; com as brancas na vez, já é tarde.

! play

## A oposição {oposição; casa-chave; oposição a distância}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Jogam as brancas e ganham com Rd6 ou Rf6.

Quando os reis estão frente a frente numa coluna com uma casa entre eles, quem *não* tem a vez tem a *oposição*: o outro precisa sair do caminho e ceder passagem.

Com rei e peão contra rei, ganha o lado cujo rei chega à frente do peão. As casas decisivas, as *casas-chave*, ficam duas fileiras à frente do peão; quando o peão está na quinta ou na sexta fileira, as casas logo à frente dele também contam. Se o rei alcança uma delas, a partida está ganha. No diagrama ele já está numa: depois de 1.Rd6 Rd8 2.e6 Re8 3.e7 Rf7 4.Rd7 o peão promove.

! play

Quando os reis estão numa coluna com três ou cinco casas entre eles, fala-se de *oposição a distância*. Ela também pertence ao lado que não tem a vez, e quem a tem pode transformá-la a cada passo numa oposição próxima. Existe ainda a oposição diagonal. Todas as formas têm algo em comum: a distância é ímpar, e é a vez do outro lado.

## Zugzwang e triangulação {zugzwang; triangulação; zugzwang mútuo}

Em algumas posições perde quem tem a vez, seja qual for o lado: um *zugzwang mútuo*. Quem tem a escolha tenta então passar a vez ao adversário. Um peão que ainda pode avançar uma casa é para isso um precioso *tempo de reserva*.

Se não há mais lances de peão, muitas vezes ajuda a *triangulação*: o seu rei percorre um triângulo em três lances e volta à mesma casa, enquanto o rei adversário, com casas mais limitadas, precisa de apenas dois lances para a mesma volta ou nem consegue sair do caminho. Depois do triângulo surgiu a mesma posição, mas com o adversário na vez.

## O peão passado afastado {peão passado afastado}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | As brancas têm um peão passado afastado e ganham.

Um peão passado longe dos outros peões costuma ser decisivo num final de peões. O rei adversário precisa pará-lo e com isso se afasta dos próprios peões. Enquanto isso, o rei do lado mais forte marcha para a outra ala e faz a limpeza lá. Muitas vezes se sacrifica até o peão passado afastado só para atrair o rei adversário para longe.

No diagrama as brancas avançam o peão a. O rei preto o alcança, mas então fica no canto, enquanto o rei branco toma os peões de g7 e h7 e promove ele mesmo um peão.

! play

## A ruptura {ruptura}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Jogam as brancas e rompem: 1.b6!

Três peões contra três em colunas vizinhas, e os dois reis longe: ganha com uma *ruptura* o lado cujos peões já chegaram à quinta fileira. Depois de 1.b6! as pretas capturam com um dos dois peões. A 1…axb6 segue 2.c6! bxc6 3.a6, a 1…cxb6 segue 2.a6! bxa6 3.c6, e nos dois casos um peão branco chega à casa de promoção antes que o rei preto chegue.

! play

## O peão de torre {peão de torre}

@ k7/8/K7/P7/8/8/8/8 | | | Empate: o rei preto não sai do canto.

Com um peão na coluna a ou h essas regras não ajudam mais: se o rei defensor chega ao canto à frente do peão, não pode ser expulso sem ficar afogado. O final é empate. Basta até que o rei defensor controle as casas à frente do peão, por exemplo em c7 ou c8 contra um peão em a5.

## O peão passado protegido {peão passado protegido}

Um peão passado defendido por um peão da mesma cor se chama *peão passado protegido*. Num final de peões ele vale ouro: o rei adversário não pode capturá-lo, porque a casa está defendida, e mesmo assim nunca pode se afastar muito dele, senão o peão corre para promover. O rei fica preso a ele como por uma corrente.

O seu próprio rei, por outro lado, tem as mãos livres. Ele vai para a outra ala e captura ali os peões, enquanto o rei adversário só pode assistir. Por isso um peão passado protegido costuma valer mais do que um peão a mais em outro lugar. Quem o enfrenta precisa atacar o peão que o protege ou criar um peão passado próprio antes que o rei adversário chegue aos seus peões.

## Afastar com o ombro {afastar com o ombro}

Numa corrida, os reis podem fechar o caminho um do outro. Um rei que se coloca no caminho do rei adversário, de modo que ele tenha de fazer um desvio, o *afasta com o ombro*. Como um desvio custa lances, afastar com o ombro decide muitas vezes os finais de peões: o rei que defende chega um lance atrasado.

A mesma ideia funciona nos finais de torre, em que a torre empurra o rei adversário para o lado errado com um xeque, e nas corridas entre dois peões passados. Além disso, o caminho de um rei pelo tabuleiro costuma ser surpreendentemente flexível: o estudo de Réti a seguir mostra como um rei pode perseguir dois objetivos ao mesmo tempo numa diagonal sem perder tempo.

## O estudo de Réti {estudo de Réti; estudo}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Jogam as brancas e empatam, embora não consigam alcançar o peão preto.

Em 1921 Richard Réti publicou um estudo que parece um truque de mágica. O rei branco está muito fora do quadrado do peão de h5, e o rei preto vigia o peão branco. Mas o rei anda na diagonal, e na diagonal persegue dois objetivos ao mesmo tempo: 1.Rg7! h4 2.Rf6 Rb6 3.Re5! Agora ou ele alcança o peão h, ou apoia o próprio peão: 3…h3 4.Rd6 h2 5.c7 h1D 6.c8D com empate, e a 3…Rxc6 segue 4.Rf4, e o rei está dentro do quadrado.

A lição do estudo: um rei na diagonal avança tão depressa quanto em linha reta, e no caminho pode criar ameaças em duas direções. Aqui você joga com as brancas e precisa encontrar o empate.

! play

## Pequeno quiz

Quatro finais de peões em que exatamente um lance alcança o objetivo.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Jogam as brancas e ganham.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Jogam as brancas e ganham.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Jogam as brancas e ganham.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Jogam as brancas e empatam.

# Os finais de peças menores {final de peças menores}

Nos finais com bispos e cavalos, o que mais importa é a estrutura de peões: ela decide qual peça é forte e qual é fraca. O rei é aqui ainda mais importante que nos finais de torre, pois as peças menores sozinhas quase não conseguem parar um rei ativo.

## Bispo contra cavalo {bispo contra cavalo}

Com peões nas duas alas, o bispo costuma ser superior ao cavalo: ele passa de uma ala para a outra num só lance, enquanto o cavalo precisa de três ou quatro. Um peão passado na borda é especialmente desagradável para o cavalo, pois ali ele tem poucas casas de onde pará-lo.

Se todos os peões estão numa ala ou a posição está fechada, o cavalo fica igual ou até mais forte, sobretudo contra um bispo ruim cujos próprios peões estão fixados na sua cor. Por isso quem tem o bispo põe os peões na outra cor, e quem tem o cavalo tenta fixar os peões adversários na cor do bispo.

## Bispos de cores opostas {bispos de cores opostas}

Se cada lado tem só um bispo e eles andam em cores diferentes, o final muitas vezes é empate mesmo com dois peões a menos. O defensor coloca rei e bispo nas casas à frente dos peões que o seu bispo controla, e nenhuma peça adversária passa. O lado mais forte tem chances de vitória sobretudo com dois peões passados bem distantes um do outro: aí um só bispo não consegue parar os dois, e o rei não pode estar em toda parte ao mesmo tempo.

## Bispos da mesma cor {bispos da mesma cor}

Quando os dois bispos andam na mesma cor, eles disputam as mesmas casas, e um peão a mais vence com muito mais frequência do que com bispos de cores opostas. Um bispo ataca os peões adversários que estão na sua cor; por isso você coloca os seus peões na outra cor, onde o bispo adversário não os alcança.

Com bispo e um peão contra bispo, o defensor costuma empatar se o seu rei estiver na frente do peão, numa casa que o bispo adversário não pode atacar: dali ele não pode ser expulso. Se o rei não estiver na frente do peão, o atacante tenta desalojar o bispo adversário da diagonal em que ele segura o peão, muitas vezes colocando o próprio bispo no caminho.

## Os finais de cavalo {final de cavalos}

Mikhail Botvinnik dizia que os finais de cavalo são, na verdade, finais de peões. O que ele queria dizer: como nos finais de peões, decidem a posição do rei, o tempo e os peões passados, e um peão a mais costuma ganhar. Um cavalo precisa de muitos lances para mudar de ala e, contra um peão passado bem avançado, muitas vezes fica impotente. Em compensação, os cavalos permitem garfos surpreendentes que nenhuma outra combinação de peças oferece.

## Cavalo contra peões {cavalo contra peão}

Um cavalo detém um peão passado isolado se chegar a tempo a uma casa na frente dele; uma vez instalado diante do peão, é difícil desalojá-lo. Ele tem mais dificuldade contra um peão de torre: na borda dispõe de poucas casas, e um peão na sétima fileira apoiado pelo seu rei muitas vezes já não pode ser detido.

Contra dois peões passados ligados, um cavalo sozinho costuma ser impotente, e contra dois muito separados, mais ainda. Aqui o rei precisa ajudar. E vice-versa: contra um cavalo, crie peões passados nas duas alas ou na borda, onde o cavalo é mais lento. Ele precisa de muitos lances para ir de uma ala à outra, e no final são justamente esses lances que lhe faltam.

# Os finais de torre {final de torres}

Os finais de torre são os mais comuns de todos; mais ou menos uma em cada duas partidas que chegam ao final termina num deles. Uma tirada atribuída a Savielly Tartakower diz que todos os finais de torre são empatados. Não é bem assim, mas aqui um peão a mais muitas vezes não basta. Há duas posições que você precisa conhecer: uma para ganhar, a outra para segurar.

## A posição de Lucena {posição de Lucena; construir a ponte}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Jogam as brancas e ganham construindo a ponte.

O rei branco está à frente do seu peão na sétima fileira, sua torre corta o rei preto, e a torre preta segura o rei branco com xeques. As brancas ganham *construindo a ponte*: 1.Td1+ Re7 2.Td4! A torre vai para a quarta fileira. Agora o rei sai, e contra os xeques laterais a torre se interpõe: 2…Ta1 3.Rc7 Tc1+ 4.Rb6 Tb1+ 5.Rc6 Tc1+ 6.Rb5 Tb1+ 7.Tb4.

! play

## A posição de Philidor {posição de Philidor}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Jogam as pretas e empatam.

O rei defensor está à frente do peão, sua torre na terceira fileira vista do seu lado. Dali ela mantém o rei branco afastado: enquanto o peão não avança, a torre espera nessa fileira. Se o peão vai para a sexta fileira, a torre volta imediatamente lá para trás e dá xeque atrás de xeque, pois agora o rei branco não encontra abrigo à frente dela. Aqui você joga com as pretas.

! play

## O rei cortado {rei cortado}

Se o rei defensor não consegue se colocar à frente do peão, tudo depende de quão longe ele está cortado. Se a torre adversária está numa coluna entre ele e o peão, um rei cortado por uma coluna em geral ainda chega a tempo. Se está cortado por duas colunas ou mais, um peão que já está na quarta fileira em regra ganha: o rei branco o escolta para a frente, e no fim surge a posição de Lucena.

O corte ao longo de uma fileira é igualmente importante. Se o rei defensor está na quinta fileira e o peão ainda na segunda, uma torre na quarta fileira pode manter o rei longe do peão por muito tempo.

## O lado curto e o lado longo {lado curto; lado longo}

Um peão divide o tabuleiro num lado curto e num lado longo. Um peão na coluna e, por exemplo, tem três colunas de espaço até a coluna h e quatro até a coluna a. O rei defensor deve ficar no lado curto, a torre do defensor no lado longo: só de grande distância ela consegue dar xeques laterais sem que o rei adversário a ataque. Como regra prática, deveria haver pelo menos três colunas entre a torre e o peão.

## Torres atrás dos peões passados {regra de Tarrasch}

Uma torre atrás de um peão passado fica mais forte a cada passo do peão; uma torre à frente dele, cada vez mais fraca. Isso vale tanto para os seus peões passados quanto para os do adversário; por causa do professor Siegbert Tarrasch, chama-se *regra de Tarrasch*. Além disso, uma torre ativa que ataca e dá xeques muitas vezes vale um peão no final. Já uma torre passiva que só defende um peão muitas vezes perde a partida inteira.

## A torre na sétima fileira {sétima fileira}

Uma torre que invade a sétima fileira é uma das armas mais fortes do final. Ali estão os peões adversários que ainda não se moveram, e ela os ataca pelo lado, onde eles só podem defender uns aos outros. Ao mesmo tempo, ela prende o rei adversário na última fileira. Duas torres na sétima fileira costumam ser decisivas: capturam os peões um após o outro, forçam um xeque perpétuo ou dão mate no rei preso.

Por isso muitas vezes vale a pena entregar um peão se em troca a torre chegar à sétima fileira. O defensor, por sua vez, tenta garantir a sétima fileira com a torre ou com o rei antes que o adversário chegue lá.

## Torre contra peão {torre contra peão}

Uma torre quase sempre vence um peão sozinho se o seu rei chegar a tempo. Fica complicado quando o peão já avançou muito e o rei dele o escolta, enquanto o seu próprio rei está longe. Então cada tempo conta. Um truque útil é o empurrão de ombro: a torre dá xeque e obriga o rei adversário a sair do caminho, para longe da casa para onde vai o seu próprio rei.

## Um peão a mais {peão a mais}

Com quatro peões contra três na mesma ala, um final de torre costuma ser empate se o defensor jogar com precisão. Três contra dois numa ala muitas vezes também se segura. As chances são bem melhores se o peão a mais for um peão passado na outra ala. Aí ele amarra a torre adversária, e o seu rei penetra na posição.

Se o peão passado está na borda e a sua torre à frente dele, digamos o peão em a6 e a torre em a8, o adversário se defende com a torre de lado, na sexta fileira atrás do peão. Essa defesa leva o nome do compositor de estudos tcheco Josef Vančura, que a descreveu em 1924.

## Dois peões passados ligados contra uma torre {peões passados ligados}

Dois peões passados ligados fazem frente a uma torre se estiverem avançados o bastante e o rei adversário estiver longe. Uma regra prática: dois peões passados ligados na sexta fileira vencem uma torre sozinhos, pois assim que um deles pisa na sétima fileira, a torre só consegue detê-lo se entregando.

Mais atrás, geralmente vence a torre: ela ataca os peões por trás ou pelo lado e os obriga a avançar um de cada vez até seu rei vir ajudar. Com o rei na frente dos peões, o defensor muitas vezes segura até contra peões na quinta fileira. Como tantas vezes no final, a posição dos reis decide.

# Dama e torre contra menos {dama contra peão; dama contra torre}

Alguns finais com grande vantagem material são mais difíceis do que parecem.

## Dama contra peão {dama contra peão}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Contra o peão d a dama ganha.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Contra o peão c na sétima fileira é só empate.

Se um peão escoltado pelo seu rei está na penúltima fileira, a dama ganha contra um peão central ou de cavalo: com xeques e cravadas ela obriga o rei a se colocar à frente do peão, e a cada vez o seu próprio rei ganha um lance para se aproximar. Contra um peão de bispo ou de torre isso não funciona, porque o rei defensor vai para o canto, onde capturar o peão o deixa afogado. Se o seu próprio rei estiver perto o bastante, também se ganha ali.

## Dama contra torre {dama contra torre}

A dama ganha contra a torre, mas é uma das tarefas mais difíceis do final. A torre fica perto do seu rei, e a dama precisa separá-los com xeques e ataques duplos. Philidor mostrou já em 1777 a posição à qual tudo leva: o rei defensor na borda, a torre à frente dele, e a dama obriga a torre, com um lance de espera, a se separar do seu rei.

## A torre contra uma peça menor {torre contra bispo; torre contra cavalo}

Uma torre contra um bispo ou um cavalo sozinhos costuma ser empate. Contra o bispo, o rei foge para o canto cuja cor o bispo não controla: no outro canto ameaça mate. Contra o cavalo, o rei fica no centro se possível, e o cavalo se mantém perto dele; na borda ou no canto o cavalo é capturado com facilidade.

# Os finais de dama {final de damas}

Quando só restam as damas e alguns peões, duas coisas importam acima de tudo: os peões passados e a segurança dos reis. A dama é tão móvel que pode intervir em quase qualquer lugar; um único peão passado bem avançado já prende a dama adversária. Mais importante do que um peão a mais costuma ser saber qual peão passado está mais avançado e qual rei está mais protegido.

## O xeque perpétuo {xeque perpétuo}

A arma mais forte do defensor num final de damas é o *xeque perpétuo*: a dama dá xeque após xeque, e o rei adversário não encontra abrigo. Se ele não consegue escapar dos xeques, a partida termina empatada, porque mais cedo ou mais tarde a posição se repete. Por isso quem está em vantagem cuida primeiro do seu rei. Alguns peões próprios atrás dos quais ele possa se abrigar valem mais num final de damas do que um peão a mais no tabuleiro.

## Dama e peão contra dama {xeque cruzado}

Com dama e peão contra dama, decide a posição do rei defensor. Se ele estiver na frente do peão, a partida costuma terminar empatada. Se estiver longe, o lado mais forte tem boas chances de vitória, mas o caminho é longo: a cada passo do peão, o rei precisa escapar dos xeques. Aqui ajuda o *xeque cruzado*: um xeque é bloqueado com a própria dama, que ao se interpor também dá xeque. Então a dama adversária precisa trocar ou parar de dar xeques.

Surpreendentemente, o rei muitas vezes não procura abrigo junto ao próprio peão, e sim perto do rei adversário. Ali a dama adversária quase não consegue dar xeque sem permitir um xeque cruzado.

# Pequenas fortalezas {fortaleza}

Às vezes o lado mais fraco segura o empate apesar de ter menos material, porque o adversário não consegue mais entrar na sua posição. Isso se chama *fortaleza*.

## O bispo da cor errada {bispo da cor errada}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | O bispo não controla a casa de promoção h8: empate.

Com bispo e peão de torre só se ganha se o bispo controla a casa de promoção. Se ele é da outra cor, o rei adversário se entrincheira no canto, e é empate, mesmo com vários peões na mesma coluna de torre.

## Não dá para dar mate {material insuficiente}

Rei e cavalo ou rei e bispo não conseguem dar mate, e dois cavalos também não conseguem forçá-lo. Quem troca para um final desses salva o empate. Se nenhum dos lados consegue mais dar mate, o Marble Chess encerra a partida sozinho.

# Os estudos {estudo}

Um *estudo* é uma posição composta em que um lado ganha ou empata por um caminho surpreendente e único. Os estudos são a forma de arte do final: mostram ideias em estado puro, e quem os resolve treina o cálculo melhor que com qualquer outro exercício.

## A posição de Saavedra {posição de Saavedra; subpromoção}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Jogam as brancas e ganham.

O estudo mais famoso da história do xadrez surgiu em Glasgow em 1895. Georges Barbier tinha publicado a posição como empate, mas o padre espanhol Fernando Saavedra encontrou a vitória: 1.c7 Td6+ 2.Rb5 Td5+ 3.Rb4 Td4+ 4.Rb3 Td3+ 5.Rc2. Agora o peão parece promover, mas 5…Td4! arma uma cilada: depois de 6.c8D? Tc4+! 7.Dxc4 as pretas estão afogadas.

Então as brancas promovem a torre: 6.c8T!! Agora ameaça 7.Ta8 mate, as pretas precisam jogar 6…Ta4, e depois de 7.Rb3! ameaçam ao mesmo tempo o mate em c1 e a captura da torre. Uma *subpromoção* assim a uma peça mais fraca é rara nas partidas; nos estudos é um motivo favorito.

! play
`,
};
