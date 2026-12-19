export default {
  title: 'Tática e estratégia',
  subtitle: 'Motivos · Combinações · Planos',
  short: 'Tática',
  preface: `
# Prefácio

A tática é a arte de aproveitar as oportunidades; a estratégia, a de criá-las. A primeira parte deste livro mostra os motivos táticos, do garfo ao sacrifício; a segunda, os princípios da estratégia: o centro, a segurança do rei, a estrutura de peões, as peças e o plano. Os exemplos vão de motivos simples a posições como as que os mestres precisam resolver diante do tabuleiro, e muitos vêm de partidas famosas. Como transformar uma vantagem em vitória no final é o assunto da *Cartilha de finais*.
`,
  text: `
# Tática {tática}

A maioria das partidas é decidida pela tática: sequências curtas e forçadas que ganham material ou dão mate. Você deve conhecer os motivos a seguir e ficar atento a eles depois de cada lance do adversário. Por trás de quase toda combinação está um deles, muitas vezes vários ao mesmo tempo.

## O valor das peças {valor das peças; qualidade}

Para contar o material, as peças recebem valores em peões:

| Peça | Valor | Observação |
| Peão | 1 | ganha valor a cada passo |
| Cavalo | 3 | forte em posições fechadas |
| Bispo | 3 | um pouco mais forte em posições abertas |
| Torre | 5 | precisa de colunas abertas |
| Dama | 9 | vale mais ou menos duas torres |

Quem ganha uma torre em troca de um bispo ou de um cavalo ganha a *qualidade*. O par de bispos vale cerca de meio peão a mais que duas peças menores avulsas. Os valores são só uma orientação: um cavalo numa casa forte pode fazer mais que uma torre trancada, e um peão na sétima fileira muitas vezes vale tanto quanto uma peça. O que conta é o que as peças podem fazer na posição.

## Como encontrar a tática {lances candidatos; peça desprotegida}

A tática nasce das fraquezas: uma peça sem proteção, um rei trancado, um defensor sobrecarregado. Em toda posição, olhe primeiro os lances *forçantes*, porque eles deixam ao adversário o menor número de respostas:

- **Xeques**: todo xeque merece uma olhada, mesmo o mais improvável.
- **Capturas**: o que está pendurado? O que está defendido uma vez, mas atacado duas?
- **Ameaças**: quais lances atacam algo ou ameaçam mate?

O grande mestre inglês John Nunn cunhou uma regra prática: *peças desprotegidas caem.* Peças sem proteção são o alvo de quase todos os garfos, espetos e ataques descobertos. Mantenha suas peças protegidas e, entre as do adversário, repare qual só parece estar segura.

Olhar a própria posição importa tanto quanto. Antes de jogar, pergunte-se: o que o meu adversário ameaça depois do meu lance? Muitas partidas não se perdem por uma combinação brilhante, mas por uma captura que passou despercebida. Essa última olhada se chama *checagem de segurança*.

## O garfo {garfo; ataque duplo}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | O cavalo em c7 ataca ao mesmo tempo o rei e a torre. Depois que o rei se move, a torre cai.

Uma peça ataca duas peças adversárias ao mesmo tempo; só uma pode ser salva. O garfo de cavalo é especialmente temido, porque o cavalo ataca peças que não podem atacá-lo de volta. Mas peões, damas e reis também dão garfos. Quem mais encontra ataques duplos é a dama, muitas vezes com um xeque que atinge ao mesmo tempo uma peça desprotegida.

Um garfo de cavalo em rei e dama se chama *garfo real*; em rei, dama e torre, *garfo familiar*. Para achar garfos, procure as casas de onde um cavalo atinge duas peças valiosas e depois pergunte-se como chegar lá, se preciso com um sacrifício que atraia uma peça para a casa certa.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | O truque do garfo: depois de 4…Cxe4 5.Cxe4 d5 o peão dá garfo em bispo e cavalo, e as pretas recuperam a peça.

O *truque do garfo* é um motivo típico de abertura: você parece entregar uma peça e a recupera com um garfo de peão, muitas vezes ganhando de quebra o centro.

## A cravada {cravada}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | O bispo em b5 crava o cavalo de c6 no rei.

Uma peça não pode se mover sem expor uma peça mais valiosa que está atrás dela. Se atrás está o rei, a cravada é *absoluta*: a peça cravada não pode se mover de jeito nenhum. Se atrás estão só a dama ou uma torre, ela é *relativa*: mover é permitido, mas custa material.

Explora-se uma cravada atacando de novo a peça cravada, de preferência com um peão, porque a peça cravada não pode sair do caminho. O lado cravado, por sua vez, tenta desfazer a cravada: interpõe uma peça, tira o rei ou a dama da linha, ou expulsa com um peão a peça que crava.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | O mate de Legal: 5.Cxe5! Bxd1? 6.Bxf7+ Re7 7.Cd5#.

Que uma cravada relativa não é absoluta mostra o *mate de Legal*, nome dado em homenagem ao mestre francês Legall de Kermeur, que o teria jogado por volta de 1750 no Café de la Régence, em Paris. Depois de 1.e4 e5 2.Cf3 d6 3.Bc4 Bg4 4.Cc3 g6? as brancas simplesmente tiram o cavalo cravado: 5.Cxe5! Se as pretas tomam a dama, as três peças menores brancas dão mate. 5…dxe5 é melhor, mas depois de 6.Dxg4 as brancas ganharam um peão.

## O espeto {espeto; raio X}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Depois de Bb2+ o rei precisa deixar a diagonal, e o bispo toma a dama em h8.

É o contrário da cravada: a peça mais valiosa está na frente, precisa sair do caminho, e a peça de trás se perde. Os espetos surgem sobretudo em colunas e diagonais longas, muitas vezes com um xeque ao rei.

Parente próximo é o *raio X*: uma peça age através de outra. Se duas torres brancas estão uma atrás da outra numa coluna, a de trás defende uma casa que a da frente ataca, mesmo que a da frente seja capturada ali.

## Ataque descoberto e xeque duplo {ataque descoberto; xeque descoberto; xeque duplo; moinho}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Cf6+ é um xeque duplo: cavalo e torre dão xeque ao mesmo tempo, o rei precisa se mover.

Se uma peça sai do lugar e abre a linha de outra peça do mesmo lado, surge um *ataque descoberto*: duas ameaças com um só lance. Se a peça desmascarada ataca o rei, é um *xeque descoberto*. A peça que se move pode então fazer quase qualquer coisa, até tomar a dama ou se sacrificar, porque o adversário precisa primeiro defender o xeque. Se as duas peças dão xeque, é um *xeque duplo*: só um lance de rei ajuda; nem capturar nem interpor resolvem.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | O moinho: 1.Txf7+ Rg8 2.Tg7+ Rh8 3.Txb7+ e assim por diante.

Sua forma mais forte é o *moinho*: uma torre vai e volta entre duas casas, dando alternadamente xeque direto e xeque descoberto, enquanto recolhe peça após peça. O exemplo mais famoso foi jogado por Carlos Torre em Moscou, em 1925, contra o ex-campeão mundial Emanuel Lasker: depois de um sacrifício de dama, sua torre limpou meia sétima fileira só com xeques.

## Desvio e atração {desvio; atração; sobrecarga}

Um *desvio* afasta um defensor de sua tarefa, por exemplo com um sacrifício que ele precisa aceitar. Uma *atração* força uma peça adversária a ir para uma casa desfavorável, muitas vezes o rei para uma rede de mate. Se uma peça precisa cumprir duas tarefas ao mesmo tempo, ela sofre uma *sobrecarga* e em geral só consegue cumprir uma delas.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | Jogam as brancas: a dama preta precisa vigiar e8. Depois de 19.Dc4! Dd7 20.Dc7! Db5 21.a4! Dxa4 22.Te4! Db5 23.Dxb7! as pretas abandonaram.

O exemplo mais famoso de sobrecarga é a partida Adams contra Torre, Nova Orleans 1920, embora sua autenticidade seja posta em dúvida. A dama preta e a torre de c8 precisam ambas vigiar a torre de e8, senão as brancas dão mate na última fileira com Txe8+ e Txe8. As brancas oferecem a dama quatro vezes seguidas: nenhuma vez ela pode ser tomada, porque a peça que a capturasse deixaria a última fileira. No fim, a dama preta já não consegue vigiar e8.

> Um sacrifício que não pode ser aceito muitas vezes é mais forte que um que precisa ser aceito: ele age como uma ameaça enquanto continuar no tabuleiro.

## O lance intermediário {zwischenzug; lance intermediário; armadilha do elefante}

Em vez de jogar logo a resposta esperada, como uma recaptura, intercala-se antes um lance mais forte: em geral um xeque ou uma ameaça que o adversário precisa responder. Ele é conhecido também pelo nome alemão, *Zwischenzug*. Quem procura *lances intermediários* muitas vezes encontra recursos que o adversário deixou passar.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | A armadilha do elefante: as pretas não recapturam logo, mas jogam antes 7…Bb4+!

Um exemplo clássico é a *armadilha do elefante* no gambito da dama: 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Bg5 Cbd7 5.cxd5 exd5 6.Cxd5? As brancas acham que o cavalo de f6 está cravado. Mas depois de 6…Cxd5! 7.Bxd8 as pretas não retomam a dama; primeiro dão xeque com 7…Bb4+! Depois de 8.Dd2 Bxd2+ 9.Rxd2 Rxd8 as pretas estão com uma peça a mais.

## Desobstrução e interferência {desobstrução; interferência; desesperado}

Na *desobstrução*, uma peça sai do lugar, muitas vezes com xeque ou se sacrificando, para liberar uma casa ou uma linha para outra peça do mesmo lado. Típico é um cavalo que se sacrifica em h6 para que a dama possa entrar em g7, ou um peão que avança de repente para abrir uma diagonal para o bispo.

A *interferência* é o contrário: coloca-se uma peça entre duas peças adversárias que se protegem, ou entre um defensor e a casa que ele precisa vigiar. Muitas vezes basta um lance de peão que bloqueie uma diagonal.

Um *desesperado*, por fim, é uma peça que está perdida de qualquer jeito e se vende o mais caro possível: toma tudo o que pode antes de ser tomada.

## O lance tranquilo {lance tranquilo}

Nem toda combinação é feita de xeques e capturas. Às vezes, no meio de uma combinação, vem um lance discreto que não captura nada e não dá xeque, mas cria uma ameaça contra a qual já não há defesa. Esses *lances tranquilos* são os mais difíceis de encontrar, porque ao calcular olhamos primeiro para os lances forçados, e o adversário os ignora com a mesma facilidade.

É típico um lance que tira do rei adversário a última casa de fuga, isola uma peça ou traz mais uma peça para o ataque. Quando uma combinação quase funciona, vale a pena perguntar: existe um lance calmo depois do qual o adversário não pode fazer mais nada? Lances tranquilos também decidem finais, por exemplo os lances de espera que colocam o adversário em zugzwang.

## Peças presas {peça presa}

Uma peça que não tem mais nenhuma casa segura está *presa*, e muitas vezes está perdida mesmo sem estar atacada ainda. As vítimas mais famosas são bispos que capturam um peão na borda: depois de Bxa7, o lance …b6 corta o caminho de volta do bispo, e o rei ou uma torre vem buscá-lo. Cavalos na borda e damas que vão caçar peões no fundo do campo adversário correm o mesmo perigo.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | O bispo de a7 está preso: o rei controla b8, e em b6 o bispo seria capturado. Com …Rb7, as pretas vão buscá-lo.

Então, antes de pegar um peão no fundo do campo adversário, pergunte-se como a sua peça vai voltar. Ao contrário, vale a pena procurar lances que tirem de uma peça adversária as suas últimas casas.

## Padrões de mate típicos {padrão de mate; mate do corredor; mate sufocado; mate árabe; mate de Anastácia; mate de Boden; mate das dragonas}

Alguns padrões de mate se repetem com tanta frequência que um jogador forte os reconhece num relance. Eles são o objetivo de muitas combinações: quem conhece a imagem procura o caminho até ela.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Mate do corredor
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Mate sufocado

- *Mate do corredor*: o rei está trancado atrás dos próprios peões, e uma torre ou a dama dá mate na última fileira. Uma casa de fuga, como h3 ou h6 no momento certo, evita isso.
- *Mate sufocado*: um cavalo dá mate num rei cercado pelas próprias peças.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Mate árabe
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Mate de Anastácia

- *Mate árabe*: torre e cavalo trabalham juntos; o cavalo protege a torre e a casa de fuga. Ele já aparece descrito em manuscritos árabes da Idade Média.
- *Mate de Anastácia*: um cavalo em e7 tira do rei as casas g6 e g8, e uma torre dá mate na coluna h. O nome vem de um romance de Wilhelm Heinse de 1803.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Mate de Boden
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Mate das dragonas

- *Mate de Boden*: dois bispos em diagonais que se cruzam dão mate num rei que fez o roque grande. O nome vem de Samuel Boden, que o jogou em 1853.
- *Mate das dragonas*: as próprias torres do rei ficam à sua esquerda e à sua direita como dragonas e lhe tiram as casas de fuga.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Mate com apoio de um peão
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | Depois do sacrifício de bispo, ameaça Dh7#.

- *Mate com apoio de um peão*: um peão em f6 protege a dama em g7. Quem tem um peão em f6 ou em f3 diante do rei adversário deve sempre pensar nessa imagem.
- *O sacrifício clássico de bispo*: as brancas tomam em h7 com o bispo (Bxh7+ Rxh7), saltam para g5 com xeque e levam a dama a h5. Ele também é chamado de *presente grego* e só funciona se faltar o cavalo de f6, nenhum defensor controlar com segurança g5 e a dama chegar rápido a h5.

## O sacrifício {sacrifício; combinação; partida da Ópera}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | A partida da Ópera terminou com 16.Db8+ Cxb8 17.Td8#.

Uma *combinação* encadeia vários motivos, muitas vezes com um *sacrifício*: entrega-se material de propósito para recuperar mais ou para dar mate. O exemplo mais famoso foi jogado por Paul Morphy em 1858, num camarote da Ópera de Paris, contra o duque Carlos de Brunswick e o conde Isouard: depois de um sacrifício de dama, ele deu mate com a última torre.

Distinguem-se dois tipos de sacrifício. Um sacrifício *calculável* leva, por uma sequência clara, ao mate ou a um ganho de material; no fundo é uma troca com atraso. Um sacrifício *real*, ao contrário, entrega material por vantagens que não podem ser calculadas até o fim: uma vantagem de desenvolvimento, um rei exposto, a iniciativa. O atacante austríaco Rudolf Spielmann, que escreveu um livro inteiro sobre o sacrifício, teria comentado que via as combinações de Alekhine tão bem quanto ele; só nunca conseguia as posições em que elas eram possíveis.

## Salvação no último instante {xeque perpétuo; armadilha de afogamento}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | As brancas jogam e se salvam: 1.Dg8+! Rxg8, e as brancas estão afogadas.

Mesmo quem está pior tem recursos táticos. O mais importante é o *xeque perpétuo*: se o rei adversário não consegue escapar dos xeques, a partida termina empatada. Igualmente salvadora é uma *armadilha de afogamento*. Se só uma das suas peças ainda pode se mover, você sacrifica justamente essa peça de forma que o adversário seja obrigado a capturá-la. Depois disso você não tem mais nenhum lance e está afogado.

No diagrama, as pretas têm uma torre a mais e estão ganhando. Mas o rei branco não pode se mover, e o peão de h2 está bloqueado. Depois de 1.Dg8+! as pretas precisam capturar a dama, e as brancas estão afogadas. Por isso quem está em vantagem verifica antes de cada lance se permite ao adversário um afogamento ou um xeque perpétuo. Aqui você joga com as brancas.

! play

## O cálculo {cálculo; lances candidatos}

Quem quer jogar uma combinação precisa calculá-la de cabeça, sem tocar nas peças. O grande mestre soviético Alexander Kotov descreveu para isso um método ensinado até hoje:

- Procure primeiro todos os *lances candidatos*, os lances que entram em consideração, e guarde-os na memória.
- Depois calcule cada ramo uma vez e a fundo, em vez de pular de uma variante para outra.
- No fim de cada variante, avalie a posição resultante e compare os resultados.
- Calcule os lances forçantes mais a fundo que os tranquilos: depois de um xeque o adversário tem pouca escolha; depois de um lance tranquilo, muita.

Você precisa conseguir enxergar a posição no fim de uma variante como se ela estivesse no tabuleiro. Essa capacidade cresce com o treino: com exercícios, reproduzindo partidas de cabeça e resolvendo estudos. Também é um bom hábito, quando você encontrou um lance vencedor, procurar mais uma vez um melhor. Um ditado atribuído a Emanuel Lasker diz assim: quando você vir um bom lance, procure um melhor.

## Pequeno quiz

Oito posições em que um motivo deste capítulo decide. O exercício não diz qual.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | As brancas ganham material.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | As brancas ganham material.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | As brancas ganham material.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | As brancas dão mate em dois lances.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | As brancas ganham material.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | As brancas dão mate em quatro lances.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | As pretas jogam e ganham uma peça.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | Jogam as brancas. A dama preta tem coisas demais para fazer.

# Estratégia {estratégia}

Estratégia quer dizer ter um plano. Uma tirada atribuída a Savielly Tartakower diz assim: tática é saber o que fazer quando há algo a fazer; estratégia é saber o que fazer quando não há nada a fazer.

## Os elementos da posição {avaliação; Steinitz}

Wilhelm Steinitz, o primeiro campeão mundial, foi o primeiro a decompor sistematicamente uma posição em seus elementos. Quem tem a vez e não vê tática os examina um por um:

- **Material**: quem tem mais, e quanto ele vale nesta posição?
- **Segurança do rei**: qual rei está mais exposto, quem pode atacar?
- **Estrutura de peões**: onde estão as fraquezas, os peões passados, as colunas abertas?
- **Atividade das peças**: quais peças estão bem colocadas, quais mal, quem controla as casas importantes?
- **Espaço e centro**: quem tem mais liberdade de movimento?
- **Desenvolvimento**: quem tem mais peças em jogo, quem ainda não rocou?

Desses elementos Steinitz deduziu leis que valem até hoje. Uma vantagem costuma nascer de muitas pequenas vantagens acumuladas uma a uma. Só o lado que tem vantagem pode atacar, e precisa fazê-lo, senão a vantagem se perde. O lado em desvantagem se defende e espera sua chance. O *desequilíbrio* de uma posição, como bispo contra cavalo ou espaço contra uma estrutura sólida, dá aos dois lados o seu plano.

## O centro {centro; vantagem de espaço; hipermodernismo}

Quem controla o centro tem mais espaço e leva as peças mais depressa para as duas alas. Peças no centro são mais móveis: um cavalo em e5 alcança oito casas; um em a1, só duas. Mais espaço também significa que o adversário se reagrupa com menos facilidade.

A escola clássica em torno de Siegbert Tarrasch exigia ocupar o centro com peões. Os *hipermodernos* dos anos 1920, sobretudo Aron Nimzowitsch e Richard Réti, mostraram que também é possível controlá-lo a distância, com bispos em fianqueto e cavalos, para atacar mais tarde um grande centro de peões. As duas visões fazem parte hoje da bagagem de todo mestre.

Conforme os peões do centro, distingue-se:

- O *centro aberto*: os peões centrais foram trocados. Contam o desenvolvimento e o jogo de peças; bispos e torres ficam fortes.
- O *centro fechado*: os peões estão travados. O jogo se desloca para as alas, os cavalos ganham valor e os planos amadurecem devagar.
- O *centro móvel*: um lado pode avançar seus peões centrais e empurrar o adversário para trás; o outro precisa atacá-los antes que comecem a rolar.
- O *centro em tensão*: os peões se encaram sem se trocar. Quem desfaz a tensão no momento certo muitas vezes toma a iniciativa.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | Um centro fechado da Defesa Índia do Rei: as brancas atacam na ala da dama, as pretas na ala do rei.

## Espaço e desenvolvimento {desenvolvimento; iniciativa; tempo}

Um *tempo* é um lance. Quem perde tempos na abertura, por exemplo movendo a mesma peça várias vezes, fica para trás no desenvolvimento, e isso cobra seu preço sobretudo em posições abertas. Uma vantagem de desenvolvimento, porém, é passageira: precisa ser usada antes que o adversário a recupere, em geral abrindo a posição.

Quem tem a *iniciativa* faz ameaças que o adversário precisa responder; dita o rumo dos acontecimentos. A iniciativa muitas vezes vale mais que um peão. Uma vantagem de espaço dá lugar às suas peças e aperta as do adversário. Quem tem pouco espaço deve trocar peças, pois cada troca torna as restantes mais móveis. Quem tem muito espaço evita trocas.

## A segurança do rei {segurança do rei; avalanche de peões}

Na abertura e no meio-jogo, um rei no centro do tabuleiro corre perigo. Depois do roque, seus peões o protegem. Não os avance sem motivo, pois cada lance de peão cria buracos por onde as peças adversárias podem penetrar. Só no final, quando as damas já saíram, o rei se torna uma peça forte e ativa.

Se os lados rocaram em alas opostas, muitas vezes o tempo decide: quem lança primeiro os peões contra o rei adversário abre linhas para as torres e a dama. Uma *avalanche de peões* assim não custa nada ao atacante, porque os peões que avançam não protegem o próprio rei. Se os dois lados rocaram na mesma ala, uma avalanche de peões é arriscada, porque expõe o próprio rei.

Uma velha regra diz: ataque na ala para onde aponta a sua cadeia de peões. Uma cadeia branca d4 e e5 aponta para a ala do rei, e é lá que estão as chances das brancas. O adversário procura contrajogo do outro lado.

## Roques opostos {roques opostos}

Quando os reis rocaram para lados diferentes, um pequeno e o outro grande, a partida costuma ficar aguda. Cada lado pode avançar os peões contra o rei adversário sem expor o próprio. Começa uma corrida: quem abre primeiro linhas contra o rei inimigo muitas vezes vence a partida.

Nessas posições cada tempo conta mais do que um peão. Sacrifica-se material sem hesitar para abrir uma coluna, e a defesa se limita ao necessário, porque cada lance defensivo freia o próprio ataque. Um exemplo conhecido é o ataque iugoslavo contra a Variante do dragão, do *Léxico de aberturas*: as brancas rocam grande e avançam os peões h e g, enquanto as pretas atacam na ala da dama.

## Posições abertas e fechadas {posição aberta; posição fechada}

Como uma posição deve ser jogada depende sobretudo dos peões centrais. Quando eles foram trocados, a posição é *aberta*: as linhas estão livres, bispos e torres mostram sua força, e uma vantagem de desenvolvimento conta em dobro, porque o rei adversário pode ser atacado depressa. Aqui cada tempo importa, e a tática decide.

Quando os peões centrais estão travados uns contra os outros, a posição é *fechada*. Aí os cavalos muitas vezes são melhores que os bispos, o jogo é mais lento, e os dois lados manobram atrás de seus peões. As cadeias de peões mostram o plano: joga-se na ala para a qual os próprios peões apontam, como as brancas na ala do rei com peões em d4 e e5, e prepara-se uma ruptura de peões que abra linhas onde as próprias peças estão melhor colocadas.

Entre um caso e outro ficam as posições com colunas *semiabertas*, colunas em que só o adversário ainda tem um peão, como a coluna c para as pretas na defesa siciliana.

## A estrutura de peões {estrutura de peões; peões dobrados; peão isolado; peão atrasado; peão passado; peões pendentes; cadeia de peões}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | As brancas têm um peão passado em a5, peões dobrados em c2 e c3 e um peão isolado em e4.

“Os peões são a alma do xadrez”, escreveu François-André Danican Philidor em 1749. Como os peões não podem voltar, toda estrutura de peões dura muito e molda os planos dos dois lados.

- *Peões dobrados* ficam um atrás do outro na mesma coluna e não podem se proteger. Em compensação, muitas vezes abrem uma coluna para uma torre.
- Um *peão isolado* não tem peões do mesmo lado nas colunas vizinhas; precisa ser protegido por peças, e a casa à sua frente vira uma base para o adversário.
- Um *peão atrasado* ficou para trás dos vizinhos e não pode avançar com segurança; a casa à sua frente muitas vezes vira o posto avançado do adversário.
- *Peões pendentes* são dois peões lado a lado, digamos em c4 e d4, sem vizinhos. Eles são móveis e controlam muitas casas, mas quando um avança aparecem buracos.
- Um *peão passado* não tem peões adversários à sua frente, nem na própria coluna nem nas vizinhas. Peões passados devem ser empurrados!

## O peão da dama isolado {peão da dama isolado; bloqueio}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | As brancas têm um peão da dama isolado. Elas atacam; as pretas bloqueiam a casa d5.

Uma das estruturas mais importantes da estratégia enxadrística nasce de muitas aberturas, como o gambito da dama, a Defesa Caro-Kann ou a Francesa. O peão branco de d4 não tem vizinhos. Isso tem dois lados.

Para as brancas: o peão controla as casas e5 e c5, onde se instalam seus cavalos. As colunas semiabertas c e e pertencem às suas torres. As brancas têm mais espaço e em geral chances de ataque na ala do rei. Muitas vezes elas desfazem a tensão com a ruptura d4-d5, que abre a posição no momento certo.

Para as pretas: nenhum peão branco jamais poderá atacar a casa d5, à frente do peão. Ali as pretas colocam uma peça, de preferência um cavalo, que *bloqueia* o peão. A cada troca de peças a força de ataque das brancas diminui, e no final o peão isolado é só uma fraqueza. Nimzowitsch resumiu assim: primeiro conter, depois bloquear, depois destruir.

## Cadeias de peões e ataque da minoria {cadeia de peões; ataque da minoria; maioria de peões}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | Francesa: as pretas atacam d4, a base da cadeia branca.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | A estrutura Carlsbad: as brancas planejam b4 e b5.

Uma *cadeia de peões* é formada por peões dispostos em diagonal, um atrás do outro, que se protegem, como d4 e e5. Nimzowitsch ensinou que uma cadeia deve ser atacada pela *base*, o peão mais recuado, pois se a base cai, a cadeia inteira perde o apoio. Por isso, na Defesa Francesa, as pretas atacam o peão d4 com …c5, e não o peão e5.

Há *maioria de peões* quando um lado tem mais peões que o outro numa ala. Uma maioria saudável pode forçar um peão passado, e uma maioria na ala da dama é especialmente valiosa no final, porque seu peão passado nasce longe dos reis.

Surpreendentemente, às vezes se ataca com a *minoria*. No *ataque da minoria* da estrutura Carlsbad, as brancas avançam seus dois peões a e b contra os três peões a, b e c das pretas. Depois de b4-b5 e da troca em c6, sobra às pretas um peão fraco em c6 ou em d5, que as peças brancas então cercam.

## Os peões passados {peão passado; bloqueio; peão passado afastado}

Um peão passado é tanto mais forte quanto mais avançou. Um peão passado *protegido* é defendido por um peão do mesmo lado; peões passados *ligados* se protegem e juntos são difíceis de parar. Um peão passado *afastado* fica longe da ação e atrai o rei adversário enquanto o seu próprio rei faz a limpeza na outra ala.

Contra um peão passado ajuda o *bloqueio*: uma peça se coloca à frente dele e o detém. O melhor bloqueador é o cavalo, porque à frente do peão não perde nada de sua força e dali salta adiante. Uma dama ou uma torre como bloqueador, por outro lado, é um desperdício.

## As casas fracas {casa fraca; buraco; complexo de casas}

Uma *casa fraca* é uma casa que já não pode ser protegida por um peão do próprio lado. Se ela fica no seu próprio campo, também se chama *buraco*: uma peça adversária pode se instalar ali de vez. Buracos nascem de lances de peão e, como os peões não voltam, ficam para sempre.

Se falta um bispo, muitas vezes todas as casas da sua cor ficam fracas: fala-se de um *complexo de casas* fracas. Quem troca, por exemplo, o bispo das casas escuras depois de …g6 precisa conviver com buracos em f6 e h6, por onde penetram uma dama ou um cavalo adversários.

## Bispos bons e ruins {bispo ruim; par de bispos; bispos de cores opostas}

Um bispo cujos próprios peões estão fixados na sua cor é *ruim*: ele morde granito. Por isso coloque seus peões de preferência na cor que o seu bispo não controla. Os dois bispos juntos, o *par de bispos*, costumam ser mais fortes que bispo e cavalo em posições abertas, porque juntos controlam casas das duas cores.

*Bispos de cores opostas* têm duas caras. No meio-jogo favorecem o atacante, pois o bispo dele ataca casas que o bispo adversário nunca poderá defender. No final, ao contrário, muitas vezes levam ao empate, mesmo com dois peões a menos, porque o defensor transforma as casas de uma cor numa fortaleza.

## Bispo contra cavalo {bispo contra cavalo}

Se o bispo ou o cavalo é mais forte depende da posição. O bispo adora posições abertas com peões nas duas alas, pois atravessa o tabuleiro num só lance. O cavalo adora posições fechadas e pontos de apoio firmes; pode atacar casas das duas cores e pula por cima das cadeias de peões.

Um bom cavalo num posto avançado contra um bispo ruim preso atrás dos próprios peões é a imagem clássica de uma vantagem estratégica. Inversamente, um bispo contra um cavalo num final com peões nas duas alas muitas vezes é claramente superior.

## Cavalos e postos avançados {posto avançado}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | O cavalo em d5 está num posto avançado: o peão de e4 o protege, e nenhum peão preto pode expulsá-lo.

Cavalos precisam de pontos de apoio firmes. Um *posto avançado* é uma casa no campo adversário que um peão seu protege e que nenhum peão adversário consegue mais atacar. Para um cavalo é o lugar ideal. Muitas vezes vale a pena investir muitos lances para levar um cavalo até lá, e trocar antes uma peça adversária que poderia controlar a mesma casa.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | Da Variante Sveshnikov: o cavalo em d5 e o peão atrasado de d6 marcam a partida.

## Torres e colunas abertas {coluna aberta; coluna semiaberta; sétima fileira}

As torres precisam de colunas abertas, colunas sem peões. Uma coluna *semiaberta* só tem peões adversários; nela a torre ataca um peão. A partir de uma coluna aberta, as torres muitas vezes penetram na sétima fileira, onde atacam peões e prendem o rei adversário na última fileira. Duas torres na sétima, os *porcos*, como se diz na gíria do xadrez, muitas vezes decidem a partida.

Se não há coluna aberta, cria-se uma, em geral com uma alavanca de peões. E se uma coluna aberta pertence aos dois lados, ela fica com quem primeiro dobra as torres nela ou controla as casas de entrada.

## A profilaxia {profilaxia}

Nimzowitsch a chamou de *profilaxia*: impedir os planos do adversário antes que ele possa executá-los. O campeão mundial Tigran Petrosian fez dela um estilo inteiro, e Anatoly Karpov também foi um mestre nela. A pergunta básica é: o que o meu adversário faria se fosse a vez dele agora? Muitas vezes o melhor lance é aquele que frustra esse plano em vez de perseguir o próprio.

Um exemplo pequeno é a casa de fuga h3, que evita um mate do corredor e ao mesmo tempo tira a casa g4 das peças adversárias. Um exemplo grande é um cavalo que faz um longo caminho para ocupar uma casa pela qual o adversário, de outro modo, invadiria.

## A pior peça {pior peça}

Quando não há à vista nem ataque nem combinação, uma pergunta simples ajuda: qual das minhas peças está pior colocada? Um bispo atrás dos próprios peões, um cavalo na borda, uma torre que ainda não entrou no jogo. Leve essa peça para uma casa melhor, e muitas vezes daí já surge o plano para os próximos lances.

Faça a mesma pergunta sobre o adversário: qual das peças dele é fraca, e como impeço que ela melhore? Muitos grandes mestres não vencem suas partidas com sacrifícios espetaculares, e sim melhorando suas peças lance a lance, até que o adversário não tenha mais bons lances.

## As trocas e o plano {trocas; plano; princípio das duas fraquezas}

Quem tem mais material deve trocar peças, mas não peões: quanto mais vazio o tabuleiro, mais claramente a vantagem pesa. Quem está em desvantagem evita trocas e busca complicações. Troque suas peças ruins pelas boas do adversário, e troque as peças que defendem as fraquezas dele. Fique com as que atacam.

Todo lance deve servir a um plano: criar uma fraqueza e atacá-la, abrir uma coluna, melhorar as próprias peças. A pergunta “Qual é a minha pior peça?” muitas vezes leva ao melhor lance. Um plano nasce da posição: onde estão as fraquezas? De quais casas eu preciso? Onde as minhas peças devem ficar?

Uma única fraqueza muitas vezes pode ser defendida. O *princípio das duas fraquezas* diz: quem cria uma segunda fraqueza na outra ala sobrecarrega a defesa, pois as peças adversárias não podem estar em dois lugares ao mesmo tempo. Ligado a ele está um princípio que o treinador Mikhail Shereshevsky tornou famoso em seu livro sobre a estratégia nos finais: não se apresse! Quem tem a vantagem melhora a posição com calma antes de dar o golpe decisivo e não dá ao adversário nenhuma chance de contrajogo.

> Um ditado atribuído a Nimzowitsch diz: a ameaça é mais forte que a sua execução. Uma ameaça amarra o adversário; uma ameaça executada o liberta.

## O sacrifício de qualidade {sacrifício de qualidade}

Entregar uma torre por um bispo ou um cavalo se chama *sacrifício de qualidade*. Taticamente, ele serve para abrir um ataque ou expor o rei. Mas existe também o sacrifício de qualidade posicional: entrega-se a qualidade porque a peça menor depois será mais forte do que a torre, por exemplo um cavalo num posto avançado inatacável, ou porque a estrutura de peões adversária fica destruída.

Um mestre dessa arte foi Tigran Petrosian. No Torneio de Candidatos de Zurique de 1953, contra Samuel Reshevsky, ele ofereceu a qualidade com 25…Te6 para levar o cavalo a d5 e bloquear os peões centrais brancos. Desde então, o lance é um modelo de sacrifício que não traz um ataque, mas uma posição melhor.

## Do meio-jogo ao final {simplificação}

Muitas partidas se decidem na passagem para o final. Antes de trocar, imagine o final que vai surgir: o rei está ativo? Há um peão passado afastado? O bispo é bom ou ruim? Um peão a mais quase sempre ganha um final de peões, muitas vezes não um final de torres, e raramente um com bispos de cores opostas.

Quem tem vantagem simplifica para um final que conhece com certeza. Por isso estudar finais vale a pena até para quem prefere atacar: quem sabe quais finais estão ganhos também sabe quais trocas buscar no meio-jogo. Mais sobre isso na *Cartilha de finais*.
`,
};
