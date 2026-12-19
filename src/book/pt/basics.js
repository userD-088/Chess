export default {
  title: 'Os fundamentos do xadrez',
  subtitle: 'Tabuleiro · Peças · Regras · Notação',
  short: 'Fundamentos',
  preface: `
# Prefácio

Este livro explica o xadrez desde o começo: o tabuleiro e as peças, os lances especiais, o xeque, o mate e o empate, a notação e como se comportar diante do tabuleiro num torneio. Para conferir rapidamente uma regra, pegue o livrinho de regras ao lado; para aprender mais, pegue *Tática e estratégia*.

Para virar a página, clique na página da direita ou da esquerda, ou use as setas do teclado. A roda do mouse aproxima o livro e o afasta de novo. Um clique num item do sumário ou do índice remissivo abre a página dele; Home leva ao sumário, End ao índice remissivo. A fita vermelha marca o seu lugar.
`,
  text: `
# O jogo

O xadrez é um jogo para dois jogadores que jogam alternadamente. Não há sorte nele: vence quem planeja melhor e calcula com mais precisão. É justamente por isso que ele fascina as pessoas há bem mais de mil anos.

## Tabuleiro e casas {tabuleiro; casa; coluna; fileira; diagonal}

Joga-se num tabuleiro de 64 casas, alternadamente claras e escuras. Ele é colocado de modo que cada jogador tenha uma casa clara no canto mais próximo, à direita. Daí a regra “casa branca à direita”.

As linhas verticais se chamam *colunas* e são indicadas pelas letras de a até h; as horizontais se chamam *fileiras* e são numeradas de 1 a 8, a partir do lado das brancas. Assim cada casa tem um nome próprio: e4 fica na coluna e e na quarta fileira. As linhas oblíquas de casas da mesma cor se chamam *diagonais*.

## A posição inicial {posição inicial}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | A posição inicial. No canto inferior direito há uma casa clara.

No início as peças brancas ficam na primeira fileira, com os oito peões brancos à frente, na segunda. As pretas se colocam como num espelho na oitava e na sétima fileira. De fora para dentro vêm torre, cavalo e bispo, com dama e rei no meio. A dama fica na sua cor: a dama branca na casa clara d1, a dama preta na casa escura d8.

## O objetivo {objetivo do jogo; captura}

As brancas jogam primeiro; depois os jogadores se alternam, fazendo exatamente um lance de cada vez. Nenhuma peça pode ir para uma casa ocupada por uma peça do mesmo lado. Se ela vai para uma casa ocupada por uma peça inimiga, essa peça é *capturada* e sai do tabuleiro.

O objetivo é dar xeque-mate no rei inimigo: atacá-lo de modo que ele não consiga mais escapar do ataque de jeito nenhum. O rei em si nunca é capturado, porque a partida termina antes. Uma partida também pode ser decidida por abandono ou por tempo esgotado, ou terminar sem vencedor, num *empate*.

# As peças {movimento das peças}

Cada peça tem o seu jeito de se mover. Exceto o cavalo, nenhuma peça pode pular por cima de outras: o caminho dela termina diante de uma peça do próprio lado ou sobre uma peça inimiga, que ela captura.

## O rei {rei}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | O rei em d4 alcança oito casas.

O rei anda uma casa em qualquer direção. Mas nunca pode ir para uma casa atacada por uma peça inimiga, porque não pode se colocar em xeque. Por isso os dois reis nunca podem ficar lado a lado. Uma vez por partida ele pode rocar junto com uma torre; o próximo capítulo explica como.

## A dama {dama}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | A dama em d4 controla 27 casas.

A dama é a peça mais forte. Ela anda em linha reta (na horizontal, na vertical ou na diagonal) quantas casas quiser, desde que o caminho esteja livre. Justamente porque pode tanto, não deve sair cedo demais: senão as peças menores a perseguem e ganham tempo.

## A torre {torre}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | A torre em d4 alcança 14 casas.

A torre anda na horizontal ou na vertical quantas casas quiser. Ela mostra toda a sua força nas colunas abertas e na sétima fileira; no final, muitas vezes é a peça mais importante.

## O bispo {bispo}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | O bispo em d4 alcança 13 casas, todas da mesma cor.

O bispo anda na diagonal quantas casas quiser. Por isso fica sempre na cor em que começa: cada jogador tem um bispo de casas claras e um de casas escuras.

## O cavalo {cavalo}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | O cavalo em d4 alcança oito casas.

O cavalo anda em forma de L: duas casas em linha reta e uma para o lado. É a única peça que pula por cima das outras, e a cada lance troca a cor da sua casa. Na borda ele perde boa parte da força; por isso se diz que cavalo na borda é cavalo fraco.

## O peão {peão}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | O peão de d2 pode avançar uma ou duas casas; o de e5 pode ir para e6 ou capturar em d6 ou f6.

O peão anda uma casa em linha reta para a frente, nunca para trás. Da casa inicial ele também pode avançar duas casas de uma vez. Mas captura de forma diferente de como anda: na diagonal para a frente, numa das duas casas vizinhas. Se há uma peça logo à frente dele, ele fica bloqueado.

O que acontece quando um peão chega à última fileira, e como ele captura en passant, o próximo capítulo explica.

## O valor das peças {valor das peças; material; qualidade}

Nas trocas, conta-se mais ou menos em peões:

| Peça | Valor |
| Peão | 1 |
| Cavalo | 3 |
| Bispo | 3 |
| Torre | 5 |
| Dama | 9 |
| Rei | inestimável |

Ganhar uma torre por um bispo ou um cavalo se chama ganhar *a qualidade*. Os números são só uma referência: uma peça ativa pode valer muito mais do que uma peça presa.

## As peças em equipe {bateria; coordenação}

Uma peça sozinha raramente consegue muito; as peças ficam fortes juntas. Quando a dama e um bispo estão um atrás do outro numa diagonal, ou duas torres numa coluna, fala-se de uma *bateria*: a peça de trás reforça a da frente, e juntas elas atacam a mesma casa duas vezes. Assim, dama e bispo miram juntos em h7, ou duas torres dobradas invadem por uma coluna aberta.

Na defesa a coordenação também conta: peças que se protegem umas às outras são difíceis de atacar, enquanto uma peça desprotegida é um alvo fácil. Daí a regra prática: toda peça deve estar protegida ou ter uma tarefa.

# Lances especiais

Três regras completam o movimento das peças: o roque, a captura en passant e a promoção.

## O roque {roque; roque pequeno; roque grande}

Uma vez por partida, rei e torre podem se mover juntos: o rei anda duas casas em direção à torre, e a torre salta para a casa que o rei acabou de atravessar. Depois do *roque pequeno* (0-0) o rei branco fica em g1 e a torre em f1; depois do *roque grande* (0-0-0) o rei fica em c1 e a torre em d1. O mesmo vale para as pretas na oitava fileira.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Depois do roque pequeno.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Depois do roque grande.

O roque só é permitido se

- nem o rei nem a torre envolvida já se moveram,
- todas as casas entre rei e torre estão vazias,
- o rei não está em xeque,
- o rei não atravessa nem chega a uma casa atacada por uma peça inimiga.

A torre, por outro lado, pode estar atacada, e no roque grande também pode atravessar uma casa atacada. No Marble Chess se faz o roque movendo o rei duas casas ou direto sobre a torre.

> No Chess960 o rei e as torres começam em outras casas. Depois do roque, porém, eles ficam exatamente como no xadrez clássico: o rei em g1 e a torre em f1, ou o rei em c1 e a torre em d1.

## A captura en passant {en passant}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | As pretas acabam de jogar d7-d5. As brancas podem jogar exd6 e.p. e tirar do tabuleiro o peão de d5.

Se um peão avança duas casas a partir da casa inicial e para bem ao lado de um peão inimigo, este pode capturá-lo como se ele tivesse avançado só uma casa. Isso só é permitido no lance imediatamente seguinte; depois o direito expira. Na notação se acrescenta muitas vezes “e.p.”, do francês *en passant*, “de passagem”.

## A promoção {promoção; subpromoção}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | O peão vai para e8 e vira dama: e8=D.

Quando um peão chega à última fileira, no mesmo lance ele é transformado em dama, torre, bispo ou cavalo da sua cor. O jogador escolhe livremente, quaisquer que sejam as peças ainda no tabuleiro. Normalmente se escolhe a dama. Uma *subpromoção* a cavalo ou a torre pode ser necessária para evitar o afogamento ou para ganhar na hora com xeque. No Marble Chess as quatro peças para escolher flutuam acima do peão.

# Xeque, mate e empate

## O xeque {xeque}

Quando uma peça ataca o rei inimigo, esse rei está *em xeque*. O xeque precisa ser respondido na hora, de uma de três maneiras:

- o rei vai para uma casa segura,
- a peça que dá xeque é capturada,
- uma peça é colocada no meio (isso não funciona contra cavalos e peões).

Um lance que deixa ou coloca o próprio rei em xeque não é permitido.

## O xeque-mate {xeque-mate; mate do louco}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | O mate do louco: a dama em h4 dá mate no rei branco.

Se um xeque não pode ser respondido de nenhuma dessas maneiras, o rei levou *xeque-mate* e a partida está perdida. O mate mais curto possível é o mate do louco, depois de só dois lances: 1.f3 e5 2.g4 Dh4#.

## O afogamento {afogamento}

@ k7/8/1Q6/8/8/8/8/7K | | | As pretas têm a vez, não estão em xeque e não podem jogar: afogamento.

Se o jogador da vez não tem nenhum lance legal mas não está em xeque, é *afogamento*. A partida termina empatada na hora, mesmo que o adversário estivesse muito à frente. Então cuidado, sobretudo no final com muito material.

## Empates {empate; tripla repetição; regra dos cinquenta lances; material insuficiente}

Uma partida termina empatada quando

- os dois jogadores combinam o empate,
- o jogador da vez está afogado,
- a mesma posição surge pela terceira vez com o mesmo jogador da vez (tripla repetição),
- nenhum lado moveu um peão nem capturou nada nos seus últimos cinquenta lances (regra dos cinquenta lances),
- nenhum lado consegue mais dar mate, como em rei contra rei, ou rei e bispo ou cavalo contra rei (material insuficiente).

Nos torneios, a repetição ou a regra dos cinquenta lances precisa ser reivindicada junto ao árbitro; o Marble Chess percebe esses casos sozinho e encerra a partida.

## Tempo esgotado {perda por tempo; tempo de reflexão}

Quando se joga com relógio, perde quem esgota o tempo primeiro. Há uma exceção: se o adversário não consegue mais dar mate com nenhuma sequência de lances com as peças que restam, a partida termina empatada.

## Um pequeno teste

Duas posições para você resolver. “Resolver” monta o problema no tabuleiro; depois ele também fica no seu treino.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | As brancas dão mate em um lance.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | As brancas dão mate. Cuidado com o afogamento!

# A notação {notação}

A notação permite anotar partidas, reproduzi-las e passá-las adiante. Hoje se usa em toda parte a *notação algébrica*.

## Peças e casas {notação algébrica}

Um lance é descrito pela peça e pela casa para onde ela vai, por exemplo Cf3: um cavalo vai para f3. As peças são abreviadas com letras maiúsculas; os lances de peão não têm letra, então “e4” significa que um peão vai para e4.

| Peça | Português | Inglês |
| Rei | R | K |
| Dama | D | Q |
| Torre | T | R |
| Bispo | B | B |
| Cavalo | C | N |

## Os sinais {sinais de notação}

- **x** captura, como em Bxf7. Um peão que captura indica a sua coluna: exd5
- **+** dá xeque, como em Dh5+
- **#** dá mate, como em Dxf7#
- **0-0** e **0-0-0** são o roque pequeno e o roque grande
- **e8=D** promove a dama
- **e.p.** quer dizer en passant

Se duas peças do mesmo tipo podem ir para a mesma casa, acrescenta-se a coluna ou a fileira de saída: Cbd2 quer dizer que o cavalo da coluna b vai para d2; T1e2, que a torre da primeira fileira vai para e2.

## Os sinais de avaliação {sinais de avaliação}

Os comentaristas avaliam os lances com sinais de pontuação:

| Sinal | Significado |
| ! | bom lance |
| !! | lance brilhante |
| ? | erro |
| ?? | erro grave |
| !? | lance interessante |
| ?! | lance duvidoso |

A análise do Marble Chess marca as imprecisões com ?!, os erros com ? e os erros graves com ??.

## Lendo uma partida {planilha; mate do pastor}

Os lances são numerados aos pares, primeiro o das brancas, depois o das pretas. Um exemplo famoso é o mate do pastor, em que muitos iniciantes já caíram:

1.e4 e5 2.Bc4 Cc6 3.Dh5 Cf6?? 4.Dxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | Depois de 4.Dxf7# o rei não pode tomar a dama, porque o bispo em c4 a protege.

Diante do tabuleiro, os dois jogadores anotam a partida numa *planilha*, assim como a caneta do Marble Chess escreve cada lance na folha ao lado do tabuleiro.

## PGN e FEN {PGN; FEN}

No computador, as partidas costumam ser salvas em *PGN* (Portable Game Notation): primeiro linhas de cabeçalho como \`[White "Morphy"]\` e \`[Result "1-0"]\`, depois os lances. Uma posição isolada é descrita pela *FEN* (Forsyth-Edwards Notation) numa só linha, por exemplo a posição inicial:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

No arquivo do Marble Chess você pode importar partidas em PGN e copiar qualquer partida como PGN; no editor de posições você digita uma FEN.

# Diante do tabuleiro

Quem joga num clube ou num torneio encontra algumas regras e costumes que vão além do movimento das peças.

## Peça tocada {peça tocada; j’adoube}

Se é a sua vez e você toca de propósito numa peça sua, tem de jogá-la; se toca numa peça inimiga, tem de capturá-la, se puder. Uma peça que você soltou fica onde está. Se você só quer ajeitar uma peça, avise antes: “ajusto”, ou em francês, *j’adoube*.

## O relógio de xadrez {relógio de xadrez; incremento; blitz; xadrez rápido}

Nos torneios cada jogador tem o seu próprio tempo de reflexão. Depois do seu lance você aperta o relógio com a mesma mão, o que faz correr o tempo do adversário. Com *incremento*, por exemplo “15+10”, segundos extras são somados depois de cada lance. As partidas se dividem em bullet (menos de três minutos), blitz (até dez minutos), rápidas (menos de uma hora) e clássicas, que podem durar várias horas.

## Jogo limpo {etiqueta; oferta de empate; abandono}

- Antes e depois da partida, os jogadores se cumprimentam com um aperto de mão.
- Durante a partida não se conversa com o adversário nem se o incomoda.
- Ajudas como livros, anotações ou computadores são proibidas.
- O empate é oferecido depois de fazer o lance e antes de apertar o relógio.
- Para abandonar, diga isso ou derrube o próprio rei.
- Um lance ilegal é desfeito; nos torneios ele custa tempo, e o segundo perde a partida.

# Aprendendo a jogar bem

Quem conhece as regras sabe jogar xadrez; jogar bem é outra coisa. Este capítulo dá algumas orientações que ajudam desde o primeiro dia.

## As três fases da partida {fases da partida}

Uma partida tem três etapas que se misturam. Na *abertura* os dois lados põem as peças em jogo, colocam o rei em segurança e lutam pelo centro. No *meio-jogo* a maioria das peças ainda está no tabuleiro; aqui decidem planos, ataques e combinações. No *final* restam poucas peças, o rei vira uma peça de combate e os peões correm para a promoção. *Léxico de aberturas*, *Tática e estratégia* e *Cartilha de finais* dedicam cada um um livro a uma dessas etapas.

## Princípios de abertura {princípios de abertura; desenvolvimento}

- Ocupe ou controle o centro com peões, por exemplo com e4 ou d4.
- Desenvolva os cavalos e os bispos, normalmente os cavalos primeiro.
- Se possível, não mova a mesma peça duas vezes na abertura.
- Não tire a dama cedo demais, senão as peças menores a perseguem e você perde tempo.
- Faça o roque cedo, para que o seu rei fique seguro e as torres fiquem conectadas.
- Coloque as torres nas colunas abertas ou semiabertas.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Partida Italiana depois de 5.d4: as peças menores estão desenvolvidas, e as brancas montam um centro de peões com c3 e d4.

## Como evitar o mate do pastor {mate do pastor}

Muitos iniciantes caem no mate do pastor, em que dama e bispo miram juntos em f7. A defesa é simples quando se vê a ameaça: depois de 1.e4 e5 2.Bc4 Cc6 3.Dh5, 3…g6 fecha a diagonal para f7 e ao mesmo tempo ataca a dama. Seria um erro 3…Cf6?? por causa de 4.Dxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | Depois de 3…g6 a dama precisa sair; depois de 4.Df3, 4…Cf6 cobre f7.

## Como achar um lance {método de pensamento; lances candidatos}

Antes de cada lance vale a pena uma olhada rápida seguindo uma rotina fixa:

- O que o adversário quer com o último lance? O que ele ataca, o que pode capturar, onde pode dar xeque?
- Que xeques, capturas e ameaças eu tenho?
- Quais dois ou três lances são opções sérias? Compare esses *lances candidatos* em vez de se apaixonar pelo primeiro.
- Antes de jogar: o meu lance deixa algo sem proteção, ou permite ao adversário um xeque, um garfo, uma captura?

## Contar atacantes e defensores {atacantes e defensores}

Antes de capturar, ou antes de deixar uma peça onde está, conte: quantas vezes a casa está atacada, e quantas vezes está defendida? Se uma peça está atacada mais vezes do que está defendida, normalmente dá para ganhá-la; se está defendida tantas vezes quanto está atacada, capturar só leva a uma série de trocas.

Mas contar não basta, porque os valores também contam. Uma torre defendida duas vezes está perdida mesmo assim se um peão a atacar. E numa série de capturas na mesma casa, a peça mais barata vai primeiro: quem começa com a dama muitas vezes a perde para uma peça mais barata.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | Depois de 5.d4, o peão de e5 está atacado duas vezes, pelo peão e pelo cavalo, e defendido só uma vez; além disso, o peão de d4 ataca o bispo. As pretas resolvem os dois problemas com 5…exd4.

## Erros típicos de iniciante {erros de iniciante; peça pendurada}

- Deixar peças *penduradas*: uma peça atacada que não está protegida está perdida.
- Atacar cedo demais com a dama e esquecer o desenvolvimento.
- Deixar o próprio rei no centro quando as linhas se abrem.
- Pensar só nos próprios planos e não ver as ameaças do adversário.
- Afogar com uma grande vantagem material: confira se o rei inimigo ainda tem um lance.
- Jogar rápido demais, mesmo com tempo de sobra no relógio.

## Quando trocar {trocas}

Uma troca nunca é neutra, mesmo quando os dois lados entregam o mesmo. Algumas regras práticas ajudam a decidir:

- Quem tem material a mais troca peças de bom grado: com menos peças no tabuleiro, a vantagem pesa mais.
- Quem está sendo atacado troca as peças atacantes; quem ataca evita trocas.
- Não troque uma peça boa por uma ruim do adversário, como um cavalo ativo por um bispo preso atrás dos próprios peões.
- Troque de modo a ficar melhor depois, não só para simplificar a posição.

Antes de cada captura vale a pena contar: quantas vezes a casa está atacada, quantas vezes defendida, e quanto vale cada peça envolvida?

## Administrar o tempo {administração do tempo; apuro de tempo}

Com relógio, o tempo de reflexão faz parte da partida tanto quanto as peças. Quem pensa muito na abertura sobre lances conhecidos entra depois em *apuro de tempo* e precisa jogar depressa na fase mais difícil; é aí que acontece a maioria dos erros. Use o seu tempo nos momentos importantes: quando o adversário ameaça algo novo, quando uma troca muda a posição ou quando você escolhe um plano. Lances simples, como recapturar depois de uma troca, são feitos com rapidez.

Uma partida perdida por tempo está tão perdida quanto uma em que você leva mate. Por isso olhe para o relógio com regularidade, e acostume-se a manter a calma nos momentos apertados jogando partidas com incremento.

## Os primeiros finais {mates básicos}

Muitas partidas são decididas no final, e poucos conhecimentos já rendem ali muitos meios pontos e pontos inteiros. Aprenda primeiro os mates básicos: o mate com a dama e o mate com a torre. Quem os domina com segurança não joga mais nenhuma vitória fora quando o adversário só tem o rei. Depois vêm rei e peão contra rei, com a oposição e a regra do quadrado.

A *Cartilha de finais* explica todas essas posições. Abaixo de muitos diagramas você pode jogar a posição contra o computador até dominá-la de olhos fechados.

## Ditados do xadrez {ditados do xadrez}

Muitas regras práticas chegaram até nós como ditados. Como todas as regras do xadrez, elas têm exceções, mas acertam muito mais vezes do que erram.

| Ditado | O que quer dizer |
| Cavalo na borda é cavalo fraco. | Na borda, um cavalo controla no máximo metade das casas que controla no centro. |
| Se você vir um bom lance, procure um melhor. | Não jogue logo a primeira boa ideia; compare-a com outras. |
| As torres ficam atrás dos peões passados. | De trás, uma torre empurra o próprio peão ou segura o do adversário. |
| A ameaça é mais forte que a execução. | Uma ameaça amarra o adversário; executada, muitas vezes é só uma troca. |
| Todo lance de peão cria uma fraqueza. | Os peões nunca voltam; as casas que deixam para trás continuam fracas. |
| Os peões são a alma do xadrez. | A estrutura de peões decide onde as peças devem ficar. |

O ditado do lance melhor é atribuído a Emanuel Lasker, o da ameaça a Aron Nimzowitsch ou a Savielly Tartakower, a regra das torres a Siegbert Tarrasch e a alma do xadrez a Philidor.

## Como melhorar {treino}

Melhora-se mais rápido resolvendo com regularidade exercícios de tática, porque a maioria das partidas entre amadores é decidida por um erro tático. Tão importante quanto isso é rever as próprias partidas: onde deixei passar algo, onde um plano melhor teria sido possível? A análise do Marble Chess mostra os momentos mais importantes, e o *Treino* tem posições das suas próprias partidas.

Jogue partidas longas em vez de só blitz, aprenda os mates básicos e os finais mais importantes, e reproduza as partidas de mestres de *Partidas imortais*. Aprende-se muitíssimo tentando adivinhar, antes de cada lance, o que o mestre jogou.
`,
};
