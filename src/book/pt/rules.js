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

## A tripla repetição {tripla repetição}

Uma posição só conta como repetida se for igual em todos os aspectos: as mesmas peças nas mesmas casas, o mesmo jogador da vez e os mesmos lances possíveis, ou seja, também os mesmos direitos de roque e o mesmo direito de capturar en passant. As repetições não precisam vir seguidas; basta que a posição surja três vezes ao longo da partida.

O empate não vem sozinho: o jogador da vez o reivindica ao árbitro, seja porque a posição acabou de surgir pela terceira vez, seja porque seu próximo lance vai produzi-la. No segundo caso, ele anota o lance sem jogá-lo e então faz a reivindicação. Se a reivindicação estiver errada, a partida continua e o adversário recebe dois minutos a mais. Desde 2014, a partida termina sozinha na quinta repetição, mesmo que ninguém a reivindique.

A repetição é uma arma de defesa. Quem está perdendo procura um xeque perpétuo ou uma posição em que o adversário não consiga evitar a repetição de lances; quem está ganhando precisa encontrar um jeito de progredir.

## A regra dos cinquenta lances {regra dos cinquenta lances; regra dos setenta e cinco lances}

Cinquenta lances quer dizer cinquenta lances de cada lado: cem meios-lances em que nenhum peão se moveu e nada foi capturado. Cada lance de peão e cada captura zeram a contagem. Como na repetição, o jogador da vez reivindica o empate; desde 2014, a partida termina sozinha depois de 75 lances assim, a menos que o último lance tenha dado mate.

A regra é antiga; já aparece no século XVI. Ela foi pensada para finais que não podem ser ganhos, mas poderiam ser jogados sem fim. Quando os computadores começaram a resolver finais por completo, nos anos 1980, encontraram posições ganhas que exigem mais de cinquenta lances, como rei, torre e bispo contra rei e torre. Para alguns desses finais a FIDE permitiu cem lances por um tempo, mas em 1992 voltou aos cinquenta para todos: numa partida de verdade ninguém joga esses finais sem erros, de qualquer forma. As tabelas de finais de hoje conhecem vitórias que levam mais de quinhentos lances sem captura nem lance de peão.

## Posições mortas {posição morta; material insuficiente}

Uma posição está *morta* quando nenhum lado consegue dar mate, nem com a pior ajuda possível do adversário. A partida é então empate na hora, sem reivindicação. Com rei contra rei, rei e bispo contra rei, rei e cavalo contra rei, e rei e bispo contra rei e bispo com os dois bispos em casas da mesma cor, nenhum mate é possível.

É diferente com dois cavalos contra o rei sozinho: não dá para forçar o mate, mas se o defensor cometer um erro grosseiro, ele pode acontecer. Por isso a posição não está morta, e a partida continua até terminar empatada por repetição ou pela regra dos cinquenta lances.

A diferença importa quando o tempo acaba. Quem estoura o tempo perde, a menos que o adversário não pudesse dar mate com nenhuma sequência de lances legais. Rei e cavalo contra o rei sozinho são, portanto, empate mesmo no tempo, mas rei e cavalo contra rei e peão não: enquanto o peão estiver no tabuleiro, um mate é concebível, por exemplo quando o próprio peão do defensor tira do seu rei a casa de fuga.

| Material | A partida pode terminar em mate? |
| Rei contra rei | não |
| Rei e bispo contra rei | não |
| Rei e cavalo contra rei | não |
| Rei e dois cavalos contra rei | sim, mas não de forma forçada |
| Rei e cavalo contra rei e peão | sim, mas quase nunca de forma forçada |
| Rei e torre contra rei | sim, de forma forçada |

# O relógio {relógio de xadrez; perda por tempo}

Com relógio, cada jogador tem um tempo de reflexão fixo. Depois de jogar, o jogador aperta o relógio e o tempo do adversário começa a correr. Quem esgotar o tempo primeiro perde, a não ser que o adversário não consiga mais dar mate de jeito nenhum: então a partida termina empatada. Com *incremento*, alguns segundos são somados depois de cada lance. Ele foi inventado por Bobby Fischer: evita que um jogador perca uma posição ganha só porque o tempo acabou.

| Ritmo | Tempo de reflexão por jogador |
| Clássico | uma hora ou mais; nos grandes torneios, muitas vezes 90 minutos para 40 lances, depois 30 minutos, mais 30 segundos por lance |
| Rápido | mais de 10 e menos de 60 minutos |
| Blitz | 10 minutos ou menos |
| Bullet | menos de três minutos, muito popular on-line |

## Incremento e atraso {incremento; atraso}

Com *incremento*, o relógio soma um número fixo de segundos depois de cada lance; com 90 minutos mais 30 segundos por lance, um jogador tem sempre pelo menos meio minuto para cada lance, por menos tempo que lhe reste. Com o *atraso* criado por David Bronstein, o relógio devolve depois de cada lance o tempo usado, mas no máximo os segundos combinados: nunca se ganha tempo, mas lances rápidos não custam nada. O atraso simples funciona do mesmo jeito, só que o relógio espera os segundos combinados antes de começar a correr.

Os incrementos só se tornaram possíveis com os relógios eletrônicos do fim dos anos 1980. Os relógios mecânicos de antes tinham uma pequena *bandeira* vermelha que o ponteiro dos minutos levantava e que caía na hora cheia. Até hoje se diz que a bandeira de um jogador caiu quando o tempo dele acabou.

## Armageddon {Armageddon}

Quando um match ou um torneio precisa de qualquer jeito de um vencedor e nenhum desempate conseguiu encontrá-lo, decide uma partida *Armageddon*: as brancas recebem mais tempo que as pretas, por exemplo cinco minutos contra quatro, mas às pretas basta o empate para vencer. As cores costumam ser sorteadas; às vezes os jogadores disputam num leilão quem aceita menos tempo em troca de o empate lhe bastar.

O Armageddon ficou famoso com o torneio Norway Chess: a partir de 2019, cada partida clássica que terminava empatada era seguida na hora por uma partida Armageddon, para que cada rodada tivesse um vencedor.

# Diante do tabuleiro {peça tocada}

- Se você tocar de propósito numa peça sua, tem de jogá-la; se tocar numa peça adversária, tem de capturá-la, se puder. Para ajeitar uma peça na casa, avise antes: *ajusto* (*j’adoube*).
- Um lance ilegal é desfeito. Num torneio, na primeira vez o adversário ganha dois minutos a mais, e um segundo lance ilegal perde a partida; o Marble Chess só permite lances legais.
- O empate é oferecido depois de fazer o lance e antes de apertar o relógio.
- Nas partidas de ritmo lento, cada jogador anota todos os lances numa planilha.
- Celulares e outros aparelhos eletrônicos são proibidos na sala de jogo; quem é flagrado com um geralmente perde a partida.
- Não incomode o adversário, não use ajuda de fora e aperte a mão dele antes e depois da partida.

## O árbitro {árbitro}

Num torneio, o *árbitro* zela pelo cumprimento das regras. Ele decide as reivindicações de empate por repetição ou pela regra dos cinquenta lances, pune lances ilegais, observa os relógios no apuro de tempo e resolve disputas. Em partidas rápidas, muitas vezes só intervém quando um jogador reivindica algo, e nunca dá conselhos sobre a partida.

Se algo der errado diante do tabuleiro, pare o relógio e chame o árbitro em vez de discutir com o seu adversário. Contra a decisão dele, você geralmente pode recorrer a um comitê de apelação. Os árbitros são formados e avaliados; o título mais alto é o de árbitro internacional, concedido pela FIDE.

# Chess960 {Chess960}

No Chess960, também chamado de xadrez aleatório de Fischer, as peças da primeira fileira são sorteadas antes de cada partida; os peões ficam como sempre. Valem duas condições: os bispos ficam em casas de cores diferentes, e o rei fica em algum lugar entre as duas torres. As peças pretas espelham as brancas. Isso dá 960 posições iniciais possíveis, entre elas a habitual.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Uma das 960 posições iniciais.

Todas as regras continuam iguais; só o roque é generalizado: depois do roque pequeno, rei e torre ficam em g1 e f1 como no xadrez comum, depois do roque grande em c1 e d1. Todas as casas entre o rei e a torre e as casas de destino deles precisam estar vazias, fora o próprio rei e a própria torre, e o rei não pode estar em xeque nem passar por uma casa atacada.

# Outras maneiras de jogar {variantes do xadrez}

O Chess960 é apenas uma entre muitas variantes. Centenas foram inventadas; algumas são jogadas por muita gente, sobretudo online, e algumas afiam habilidades que também são úteis no xadrez comum.

## Crazyhouse e bughouse {crazyhouse; bughouse}

No *crazyhouse*, uma peça capturada muda de lado: em vez de mover, um jogador pode colocar uma peça que capturou em qualquer casa vazia como se fosse sua, mas um peão não na primeira nem na última fileira. A partida fica selvagem, porque nunca há um momento de calma; no shogi japonês a mesma ideia tem séculos.

O *bughouse* é o crazyhouse a quatro: duas equipes de dois jogam em dois tabuleiros lado a lado, os parceiros com cores opostas. O que um captura vai para o outro, que pode colocá-lo no seu tabuleiro. Os parceiros conversam durante a partida e pedem as peças de que precisam.

## Três xeques e rei da colina {três xeques; rei da colina}

No *três xeques*, também vence quem dá xeque pela terceira vez. No *rei da colina*, também vence quem leva seu rei a uma das quatro casas centrais d4, e4, d5 e e5. As duas variantes treinam o olhar para o rei: no três xeques cada xeque conta, e no rei da colina os reis marcham ousadamente para a frente, o que no xadrez comum costuma ser suicídio.

## Antixadrez {antixadrez}

No *antixadrez*, tudo é ao contrário: capturar é obrigatório, o rei é uma peça comum sem xeque, e vence quem perde todas as suas peças ou não consegue mais mover. Quem tem várias capturas pode escolher entre elas. Jogadores fortes estudaram a variante a fundo; em 2016, uma prova por computador mostrou que as brancas vencem depois de 1.e3.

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
