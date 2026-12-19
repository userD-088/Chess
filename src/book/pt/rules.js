export default {
  title: 'As regras do xadrez',
  subtitle: 'Um guia de bolso',
  short: 'Regras',
  preface: `
# Prefácio

Este livrinho resume em poucas páginas as regras do xadrez como as estabelece a FIDE, a Federação Internacional de Xadrez. Ele foi feito para consultas rápidas; *Os fundamentos do xadrez* as explica em detalhe, com muitos exemplos.
`,
  text: `
# O jogo {regras do xadrez}

## Tabuleiro e peças {posição inicial}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | A posição inicial.

O xadrez é jogado num tabuleiro de 64 casas claras e escuras, colocado de modo que cada jogador tenha uma casa clara no canto à sua direita. Cada jogador tem 16 peças: um rei, uma dama, duas torres, dois bispos, dois cavalos e oito peões. No início a dama fica numa casa da sua própria cor.

## Cada um na sua vez {lance}

As brancas jogam primeiro; depois os jogadores se alternam. Cada lance move exatamente uma peça; só o roque move duas. O jogador da vez tem de jogar, mesmo que todos os lances o prejudiquem.

## O objetivo {objetivo do jogo}

O objetivo é dar xeque-mate no rei adversário: ele está atacado e não tem saída. A partida também termina quando um jogador abandona, quando o tempo de um jogador se esgota ou com um empate.

# Como as peças se movem {movimento das peças}

| Peça | Movimento |
| Rei | uma casa em qualquer direção |
| Dama | qualquer distância em linha reta ou na diagonal |
| Torre | qualquer distância em linha reta |
| Bispo | qualquer distância na diagonal |
| Cavalo | duas casas em linha reta e uma para o lado |
| Peão | uma casa para a frente, duas no seu primeiro lance |

Só o cavalo pode saltar por cima de outras peças; todas as outras precisam de caminho livre. Uma peça captura indo para a casa de uma peça inimiga, que sai do tabuleiro. O peão captura de modo diferente de como anda: uma casa na diagonal para a frente. Não se podem capturar as próprias peças nem o rei inimigo: este leva xeque-mate.

# Lances especiais

## O roque {roque}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | O rei anda duas casas, a torre salta por cima dele.

Uma vez por partida o rei e uma torre se movem juntos: o rei anda duas casas em direção à torre, e a torre vai para a casa que o rei atravessou. Isso só é permitido se

- nem o rei nem aquela torre já se moveram,
- não há nada entre eles,
- o rei não está em xeque e não atravessa nem chega a uma casa atacada.

## En passant {en passant}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | As pretas acabam de jogar d7-d5; as brancas capturam exd6 en passant.

Quando um peão avança duas casas a partir da casa inicial e para bem ao lado de um peão inimigo, este pode capturá-lo no lance seguinte como se ele tivesse avançado só uma casa. O peão que captura vai para a casa pulada, e o peão capturado sai do tabuleiro. Quem não aproveita a chance imediatamente a perde.

## A promoção {promoção}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | Com b7-b8 o peão vira dama, torre, bispo ou cavalo.

Quando um peão chega à última fileira, no mesmo lance ele se transforma numa dama, numa torre, num bispo ou num cavalo da sua cor, à escolha do jogador. Por isso pode haver várias damas no tabuleiro ao mesmo tempo. Quase sempre se escolhe a dama; escolher uma peça mais fraca se chama *subpromoção*.

# Xeque e mate

## Xeque {xeque}

Um rei atacado está em xeque. O xeque precisa ser respondido na hora: movendo o rei, capturando a peça atacante ou colocando uma peça no meio. Nenhum lance pode deixar ou colocar o próprio rei em xeque.

## Xeque-mate {xeque-mate}

@s f2f3 e7e5 g2g4 d8h4 | | | O mate do louco: 1.f3 e5 2.g4 Dh4#.

Se o xeque não tem resposta, o rei levou xeque-mate. A partida terminou, e vence o jogador que deu o mate.

# Empates {empate; afogamento; repetição; regra dos cinquenta lances}

A partida termina empatada quando

- o jogador da vez não tem nenhum lance legal mas não está em xeque (*afogamento*),
- os dois jogadores combinam o empate,
- a mesma posição surge pela terceira vez com o mesmo jogador da vez e os mesmos lances possíveis, e um jogador reivindica o empate; na quinta vez a partida termina sozinha,
- durante cinquenta lances nenhum lado moveu um peão nem capturou nada, e um jogador reivindica o empate; depois de 75 lances assim a partida termina sozinha,
- nenhum lado consegue mais dar mate, nem com os lances mais desajeitados do adversário (uma *posição morta*), por exemplo rei contra rei, rei e bispo contra rei, ou rei e cavalo contra rei.

No Marble Chess a partida termina sozinha já na terceira repetição e depois de cinquenta lances.

@s k7/8/1Q6/8/8/8/8/7K | | | As pretas, com a vez, estão afogadas.

# O relógio {relógio de xadrez; perda por tempo}

Com relógio, cada jogador tem um tempo de reflexão fixo. Depois de jogar, o jogador aperta o relógio e o tempo do adversário começa a correr. Quem esgotar o tempo primeiro perde, a não ser que o adversário não consiga mais dar mate de jeito nenhum: então a partida termina empatada. Com *incremento*, alguns segundos são somados depois de cada lance. Ele foi inventado por Bobby Fischer: evita que um jogador perca uma posição ganha só porque o tempo acabou.

| Ritmo | Tempo de reflexão por jogador |
| Clássico | uma hora ou mais; nos grandes torneios, muitas vezes 90 minutos para 40 lances, depois 30 minutos, mais 30 segundos por lance |
| Rápido | mais de 10 e menos de 60 minutos |
| Blitz | 10 minutos ou menos |
| Bullet | menos de três minutos, muito popular on-line |

# Diante do tabuleiro {peça tocada}

- Se você tocar de propósito numa peça sua, tem de jogá-la; se tocar numa peça adversária, tem de capturá-la, se puder. Para ajeitar uma peça na casa, avise antes: *ajusto* (*j’adoube*).
- Um lance ilegal é desfeito. Num torneio, na primeira vez o adversário ganha dois minutos a mais, e um segundo lance ilegal perde a partida; o Marble Chess só permite lances legais.
- O empate é oferecido depois de fazer o lance e antes de apertar o relógio.
- Nas partidas de ritmo lento, cada jogador anota todos os lances numa planilha.
- Celulares e outros aparelhos eletrônicos são proibidos na sala de jogo; quem é flagrado com um geralmente perde a partida.
- Não incomode o adversário, não use ajuda de fora e aperte a mão dele antes e depois da partida.

# Chess960 {Chess960}

No Chess960, também chamado de xadrez aleatório de Fischer, as peças da primeira fileira são sorteadas antes de cada partida; os peões ficam como sempre. Valem duas condições: os bispos ficam em casas de cores diferentes, e o rei fica em algum lugar entre as duas torres. As peças pretas espelham as brancas. Isso dá 960 posições iniciais possíveis, entre elas a habitual.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Uma das 960 posições iniciais.

Todas as regras continuam iguais; só o roque é generalizado: depois do roque pequeno, rei e torre ficam em g1 e f1 como no xadrez comum, depois do roque grande em c1 e d1. Todas as casas entre o rei e a torre e as casas de destino deles precisam estar vazias, fora o próprio rei e a própria torre, e o rei não pode estar em xeque nem passar por uma casa atacada.

# Torneios {torneio}

Quem joga num clube ou em torneios encontra regras que vão além do jogo no tabuleiro: como os jogadores são emparelhados, como os pontos são contados, o que significa o rating Elo e como se conquista um título.

## Sistemas de torneio {todos contra todos; sistema suíço; sistema eliminatório}

No sistema *todos contra todos*, cada um joga contra todos os outros; em turno duplo, duas vezes, uma com as brancas e outra com as pretas. Assim também é disputado o Torneio de Candidatos, cujo vencedor desafia o campeão mundial. Com muitos participantes, isso leva tempo demais. Então se joga pelo *sistema suíço*, usado pela primeira vez em Zurique em 1895: há um número fixo de rodadas, e em cada rodada se enfrentam jogadores com a mesma pontuação. Assim os melhores logo se encontram, sem que todos tenham de jogar contra todos.

No *sistema eliminatório*, quem perde um match está fora; muitas vezes são duas partidas, seguidas em caso de empate de partidas rápidas e de blitz. Assim é disputada a Copa do Mundo da FIDE.

| Rodada | Tabuleiro 1 | Tabuleiro 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

A tabela mostra um torneio todos contra todos com quatro jogadores; quem é citado primeiro joga com as brancas.

## Pontos e desempate {desempate; Buchholz; Sonneborn-Berger}

Uma vitória vale um ponto, um empate meio ponto e uma derrota nada. Se no fim vários jogadores tiverem a mesma pontuação, decide o *desempate*. No *Buchholz* somam-se os pontos de todos os adversários: quem enfrentou adversários mais fortes fica na frente. No *Sonneborn-Berger* contam-se inteiros os pontos dos adversários vencidos e pela metade os dos adversários com quem se empatou. Outros critérios são o confronto direto e o número de vitórias. Quando um título está em jogo, muitas vezes se disputa um desempate com ritmo mais rápido.

## Competições por equipes {match por equipes; Olimpíada de Xadrez}

Num match por equipes, duas equipes se enfrentam em vários tabuleiros, geralmente de quatro a oito. Os jogadores sentam por ordem de força, o mais forte no primeiro tabuleiro, e as cores se alternam de um tabuleiro para outro. Cada partida rende pontos de tabuleiro, e a equipe que soma mais pontos de tabuleiro vence o match e recebe os pontos de match. Em muitos países há ligas em que os clubes se enfrentam ao longo de uma temporada inteira.

A maior competição por equipes é a *Olimpíada de Xadrez*, disputada desde 1927, quase sempre a cada dois anos. Nela jogam, em quatro tabuleiros, equipes de quase todos os países do mundo, numa categoria aberta e numa feminina.

## O rating Elo {rating Elo; rating}

O rating Elo estima a força de jogo. Da diferença entre dois ratings resulta quantos pontos se pode esperar em média contra o outro. Quem se sai melhor do que o esperado sobe; caso contrário, o rating cai. O quanto ele se move depende do fator de desenvolvimento: jogadores novos ganham e perdem pontos mais depressa do que os experientes, para que seu rating logo corresponda à sua força.

| Diferença | Resultado esperado do mais forte |
| 0 | 50% |
| 100 | 64% |
| 200 | 76% |
| 300 | 85% |
| 400 | 91% |

Um bom jogador de clube tem cerca de 1800 a 2000, os grandes mestres geralmente mais de 2500, e a elite mundial passa de 2750. O Marble Chess também estima a sua força segundo esse princípio; o passaporte do jogador, nas estatísticas, mostra a evolução.

## Os títulos {grande mestre; mestre internacional; mestre FIDE}

A FIDE concede títulos vitalícios. Os de *grande mestre* e *mestre internacional* foram criados em 1950. Para esses dois títulos é preciso um rating mínimo e várias *normas*, ou seja, resultados especialmente fortes em torneios com jogadores titulados de países diferentes, ao longo de pelo menos 27 partidas no total. Os títulos de mestre FIDE e de candidato a mestre são obtidos só com o rating. Há também títulos femininos; todos os outros títulos também estão abertos às mulheres.

| Título | Sigla | Rating |
| Grande mestre | GM | 2500 |
| Mestre internacional | IM | 2400 |
| Mestre FIDE | FM | 2300 |
| Candidato a mestre | CM | 2200 |
| Grande mestre feminina | WGM | 2300 |
| Mestre internacional feminina | WIM | 2200 |
| Mestre FIDE feminina | WFM | 2100 |
| Candidata a mestre feminina | WCM | 2000 |
`,
};
