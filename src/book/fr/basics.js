export default {
  title: 'Les bases des échecs',
  subtitle: 'Échiquier · Pièces · Règles · Notation',
  short: 'Bases',
  preface: `
# Préface

Ce livre explique les échecs depuis le début : l’échiquier et les pièces, les coups spéciaux, l’échec, le mat et la nulle, la notation et la conduite à tenir devant l’échiquier en tournoi. Pour vérifier rapidement une règle, prenez le petit livret des règles posé à côté ; pour aller plus loin, prenez *Tactique et stratégie*.

Pour tourner une page, cliquez sur la page de droite ou de gauche, ou utilisez les flèches du clavier. La molette de la souris rapproche le livre puis l’éloigne de nouveau. Un clic sur une entrée du sommaire ou de l’index ouvre sa page ; la touche Début mène au sommaire, Fin à l’index. Le ruban rouge garde votre page.
`,
  text: `
# Le jeu

Les échecs sont un jeu pour deux joueurs qui jouent à tour de rôle. Le hasard n’y a aucune part : celui qui planifie mieux et calcule plus juste gagne. C’est justement pour cela qu’ils fascinent les hommes depuis bien plus de mille ans.

## L’échiquier et les cases {échiquier; case; colonne; rangée; diagonale}

On joue sur un échiquier de 64 cases, alternativement claires et foncées. Il est placé de sorte que chaque joueur ait une case claire dans le coin le plus proche à sa droite. D’où la règle « blanc à droite ».

Les lignes verticales s’appellent des *colonnes* et sont désignées par les lettres a à h ; les lignes horizontales s’appellent des *rangées* et sont numérotées de 1 à 8, en comptant depuis le côté des Blancs. Chaque case a ainsi son propre nom : e4 se trouve sur la colonne e et la quatrième rangée. Les lignes obliques de cases de même couleur s’appellent des *diagonales*.

## La position initiale {position initiale}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | La position initiale. Une case claire se trouve dans le coin en bas à droite.

Au départ, les pièces blanches se tiennent sur la première rangée, avec devant elles les huit pions blancs sur la deuxième. Les Noirs se placent en miroir sur la huitième et la septième rangée. De l’extérieur vers l’intérieur viennent la tour, le cavalier et le fou, avec la dame et le roi au milieu. La dame se place sur sa couleur : la dame blanche sur la case claire d1, la dame noire sur la case foncée d8.

## Le but {but du jeu; prise}

Les Blancs jouent en premier, puis les joueurs jouent à tour de rôle, un coup à la fois. Aucune pièce ne peut aller sur une case occupée par une pièce de son camp. Si elle va sur une case occupée par une pièce adverse, celle-ci est *prise* et retirée de l’échiquier.

Le but est de mettre le roi adverse échec et mat : l’attaquer de telle sorte qu’il ne puisse plus échapper à l’attaque d’aucune façon. Le roi lui-même n’est jamais pris, car la partie se termine avant. Une partie peut aussi se décider par abandon ou par dépassement du temps, ou se terminer sans vainqueur, par une *nulle*.

# Les pièces {marche des pièces}

Chaque pièce a sa propre façon de se déplacer. À part le cavalier, aucune pièce ne peut sauter par-dessus les autres : son chemin s’arrête devant une pièce de son camp ou sur une pièce adverse, qu’elle prend.

## Le roi {roi}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | Le roi en d4 atteint huit cases.

Le roi se déplace d’une case dans n’importe quelle direction. Mais il ne peut jamais aller sur une case attaquée par une pièce adverse, car il ne doit pas se mettre lui-même en échec. C’est aussi pour cela que les deux rois ne peuvent jamais se trouver côte à côte. Une fois par partie, il peut roquer avec une tour ; le chapitre suivant explique comment.

## La dame {dame}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | La dame en d4 contrôle 27 cases.

La dame est la pièce la plus forte. Elle se déplace d’autant de cases qu’elle veut en ligne droite (horizontalement, verticalement ou en diagonale), tant que le chemin est libre. Justement parce qu’elle peut tant de choses, elle ne doit pas sortir trop tôt : sinon des pièces moins fortes la pourchassent et gagnent du temps.

## La tour {tour}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | La tour en d4 atteint 14 cases.

La tour se déplace d’autant de cases qu’elle veut horizontalement ou verticalement. Elle montre toute sa force sur les colonnes ouvertes et sur la septième rangée ; en finale, c’est souvent la pièce la plus importante.

## Le fou {fou}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | Le fou en d4 atteint 13 cases, toutes de la même couleur.

Le fou se déplace d’autant de cases qu’il veut en diagonale. Il reste donc toujours sur la couleur de sa case de départ : chaque joueur a un fou de cases blanches et un fou de cases noires.

## Le cavalier {cavalier}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | Le cavalier en d4 atteint huit cases.

Le cavalier se déplace en forme de L : deux cases tout droit et une sur le côté. C’est la seule pièce qui saute par-dessus les autres, et à chaque coup il change de couleur de case. Sur le bord, il perd une grande partie de sa force. On dit d’ailleurs qu’un cavalier au bord est un cavalier faible.

## Le pion {pion}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | Le pion d2 peut avancer d’une ou de deux cases ; le pion e5 peut aller en e6 ou prendre en d6 ou en f6.

Le pion avance d’une case tout droit, jamais en arrière. Depuis sa case de départ, il peut aussi avancer de deux cases d’un coup. Mais il prend autrement qu’il ne se déplace : en diagonale vers l’avant, sur l’une des deux cases voisines. Si une pièce se trouve juste devant lui, il est bloqué.

Ce qui se passe quand un pion atteint la dernière rangée, et comment il prend en passant, le chapitre suivant l’explique.

## La valeur des pièces {valeur des pièces; matériel; qualité}

Pour les échanges, on compte à peu près en pions :

| Pièce | Valeur |
| Pion | 1 |
| Cavalier | 3 |
| Fou | 3 |
| Tour | 5 |
| Dame | 9 |
| Roi | inestimable |

Gagner une tour contre un fou ou un cavalier s’appelle gagner *la qualité*. Les chiffres ne sont qu’un repère : une pièce active peut valoir bien plus qu’une pièce enfermée.

## Les pièces en équipe {batterie; coordination}

Une pièce seule accomplit rarement grand-chose ; les pièces deviennent fortes ensemble. Quand la dame et un fou se tiennent l’un derrière l’autre sur une diagonale, ou deux tours sur une colonne, on parle de *batterie* : la pièce de derrière renforce celle de devant, et ensemble elles attaquent deux fois une même case. Ainsi la dame et le fou visent ensemble h7, ou deux tours doublées pénètrent par une colonne ouverte.

En défense aussi, la coordination compte : des pièces qui se protègent mutuellement sont difficiles à attaquer, tandis qu’une pièce non protégée est une cible facile. D’où la règle empirique : chaque pièce doit être protégée ou avoir une tâche.

# Les coups spéciaux

Trois règles complètent la marche des pièces : le roque, la prise en passant et la promotion.

## Le roque {roque; petit roque; grand roque}

Une fois par partie, le roi et une tour peuvent se déplacer ensemble : le roi va de deux cases vers la tour, et la tour saute sur la case que le roi vient de franchir. Après le *petit roque* (0-0), le roi blanc se trouve en g1 et la tour en f1 ; après le *grand roque* (0-0-0), le roi est en c1 et la tour en d1. Il en va de même pour les Noirs sur la huitième rangée.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Après le petit roque.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Après le grand roque.

Le roque n’est permis que si

- ni le roi ni la tour concernée n’ont encore bougé,
- toutes les cases entre le roi et la tour sont libres,
- le roi n’est pas en échec,
- le roi ne traverse ni n’atteint une case attaquée par une pièce adverse.

La tour, en revanche, peut être attaquée, et lors du grand roque elle peut aussi traverser une case attaquée. Dans Marble Chess, on roque en déplaçant le roi de deux cases ou directement sur la tour.

> Au Chess960, le roi et les tours partent d’autres cases. Après le roque, ils se trouvent pourtant exactement comme aux échecs classiques : le roi en g1 et la tour en f1, ou le roi en c1 et la tour en d1.

## La prise en passant {prise en passant}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Les Noirs viennent de jouer d7-d5. Les Blancs peuvent jouer exd6 e.p. et retirer de l’échiquier le pion d5.

Si un pion avance de deux cases depuis sa case de départ et arrive juste à côté d’un pion adverse, celui-ci peut le prendre comme s’il n’avait avancé que d’une case. Ce n’est permis qu’au coup immédiatement suivant ; ensuite, le droit expire. En notation, on ajoute souvent « e.p. », pour *en passant*.

## La promotion {promotion; sous-promotion}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | Le pion va en e8 et devient une dame : e8=D.

Lorsqu’un pion atteint la dernière rangée, il est transformé dans le même coup en dame, tour, fou ou cavalier de sa couleur. Le joueur choisit librement, quelles que soient les pièces encore sur l’échiquier. En général, on prend une dame. Une *sous-promotion* en cavalier ou en tour peut être nécessaire pour éviter le pat ou pour gagner aussitôt avec échec. Dans Marble Chess, les quatre pièces au choix flottent au-dessus du pion.

# Échec, mat et nulle

## L’échec {échec}

Quand une pièce attaque le roi adverse, ce roi est *en échec*. L’échec doit être paré aussitôt, de l’une de trois façons :

- le roi va sur une case sûre,
- la pièce qui donne échec est prise,
- une pièce est interposée (cela ne marche pas contre les cavaliers et les pions).

Un coup qui laisse son propre roi en échec, ou l’y met, n’est pas permis.

## L’échec et mat {échec et mat; mat du lion}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | Le mat du lion : la dame en h4 mate le roi blanc.

Si un échec ne peut être paré d’aucune de ces façons, le roi est *mat* et la partie est perdue. Le mat le plus court possible est le mat du lion, après deux coups seulement : 1.f3 e5 2.g4 Dh4#.

## Le pat {pat}

@ k7/8/1Q6/8/8/8/8/7K | | | Les Noirs ont le trait, ne sont pas en échec et ne peuvent pas jouer : pat.

Si le joueur qui a le trait n’a aucun coup légal mais n’est pas en échec, il est *pat*. La partie se termine aussitôt par la nulle, même si l’adversaire avait une grosse avance. Faites donc attention, surtout en finale avec beaucoup de matériel.

## La nulle {nulle; triple répétition; règle des cinquante coups; matériel insuffisant}

Une partie se termine par la nulle lorsque

- les deux joueurs se mettent d’accord sur la nulle,
- le joueur qui a le trait est pat,
- la même position se présente pour la troisième fois avec le même joueur au trait (triple répétition),
- aucun camp n’a joué de pion ni rien pris lors de ses cinquante derniers coups (règle des cinquante coups),
- aucun camp ne peut plus mater, comme avec roi contre roi, ou roi et fou ou cavalier contre roi (matériel insuffisant).

En tournoi, une répétition ou la règle des cinquante coups doit être réclamée auprès de l’arbitre ; Marble Chess repère ces cas tout seul et termine la partie.

## Le temps dépassé {perte au temps; temps de réflexion}

Quand on joue avec une pendule, celui qui dépasse son temps le premier perd. Il y a une exception : si l’adversaire ne peut plus mater par aucune suite de coups avec les pièces qui lui restent, la partie est nulle.

## Un petit quiz

Deux positions à résoudre vous-même. « Résoudre » installe le problème sur l’échiquier ; ensuite, il figure aussi dans votre entraînement.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | Les Blancs matent en un coup.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | Les Blancs matent. Attention au pat !

# La notation {notation}

La notation permet de noter les parties, de les rejouer et de les transmettre. Aujourd’hui, on utilise partout la *notation algébrique*.

## Pièces et cases {notation algébrique}

Un coup se décrit par la pièce et la case où elle va, par exemple Cf3 : un cavalier va en f3. Les pièces sont abrégées par des majuscules ; les coups de pion n’ont pas de lettre, si bien que « e4 » signifie qu’un pion va en e4.

| Pièce | Français | Anglais |
| Roi | R | K |
| Dame | D | Q |
| Tour | T | R |
| Fou | F | B |
| Cavalier | C | N |

## Les signes {signes de notation}

- **x** prend, comme dans Fxf7. Un pion qui prend indique sa colonne : exd5
- **+** donne échec, comme dans Dh5+
- **#** donne mat, comme dans Dxf7#
- **0-0** et **0-0-0** sont le petit et le grand roque
- **e8=D** promeut en dame
- **e.p.** signifie en passant

Si deux pièces de même type peuvent aller sur la même case, on ajoute la colonne ou la rangée de départ : Cbd2 signifie que le cavalier de la colonne b va en d2 ; T1e2, que la tour de la première rangée va en e2.

## Les signes d’annotation {signes d’annotation}

Les commentateurs jugent les coups avec des signes de ponctuation :

| Signe | Signification |
| ! | bon coup |
| !! | coup brillant |
| ? | erreur |
| ?? | gaffe |
| !? | coup intéressant |
| ?! | coup douteux |

L’analyse de Marble Chess marque les imprécisions par ?!, les erreurs par ? et les gaffes par ??.

## Lire une partie {feuille de partie; coup du berger}

Les coups sont numérotés par paires, d’abord celui des Blancs, puis celui des Noirs. Un exemple célèbre est le coup du berger, dans lequel beaucoup de débutants sont tombés :

1.e4 e5 2.Fc4 Cc6 3.Dh5 Cf6?? 4.Dxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | Après 4.Dxf7#, le roi ne peut pas prendre la dame, car le fou c4 la protège.

Devant l’échiquier, les deux joueurs notent la partie sur une *feuille de partie*, tout comme le stylo de Marble Chess écrit chaque coup sur la feuille posée à côté de l’échiquier.

## PGN et FEN {PGN; FEN}

Sur ordinateur, les parties sont le plus souvent enregistrées au format *PGN* (Portable Game Notation) : d’abord des lignes d’en-tête comme \`[White "Morphy"]\` et \`[Result "1-0"]\`, puis les coups. Une position isolée se décrit en une ligne par la *FEN* (Forsyth-Edwards Notation), par exemple la position initiale :

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

Dans les archives de Marble Chess, vous pouvez importer des parties PGN et copier n’importe quelle partie au format PGN ; dans l’éditeur de position, vous saisissez une FEN.

# Devant l’échiquier

Qui joue en club ou en tournoi rencontre quelques règles et usages qui vont au-delà de la marche des pièces.

## Pièce touchée {pièce touchée; j’adoube}

Si c’est votre tour et que vous touchez délibérément l’une de vos pièces, vous devez la jouer ; si vous touchez une pièce adverse, vous devez la prendre, si c’est possible. Une pièce lâchée reste où elle est. Si vous voulez seulement remettre une pièce en place, dites-le d’abord : *j’adoube*.

## La pendule {pendule; incrément; blitz; partie rapide}

En tournoi, chaque joueur a son propre temps de réflexion. Après votre coup, vous appuyez sur la pendule avec la même main, ce qui lance le temps de votre adversaire. Avec un *incrément*, par exemple « 15+10 », des secondes supplémentaires s’ajoutent après chaque coup. On distingue le bullet (moins de trois minutes), le blitz (jusqu’à dix minutes), les parties rapides (moins d’une heure) et les parties classiques, qui peuvent durer plusieurs heures.

## Le fair-play {étiquette; proposition de nulle; abandon}

- Avant et après la partie, les joueurs se serrent la main.
- Pendant la partie, on ne parle pas à son adversaire et on ne le dérange pas.
- Les aides comme les livres, les notes ou les ordinateurs sont interdites.
- On propose la nulle après avoir joué son coup et avant d’appuyer sur la pendule.
- Pour abandonner, on le dit ou on couche son propre roi.
- Un coup illégal est repris ; en tournoi, il coûte du temps, et le deuxième fait perdre la partie.

# Apprendre à bien jouer

Qui connaît les règles sait jouer aux échecs ; bien jouer est une autre affaire. Ce chapitre vous donne quelques repères utiles dès le premier jour.

## Les trois phases de la partie {phases de la partie}

Une partie a trois étapes qui se fondent l’une dans l’autre. Dans l’*ouverture*, les deux camps mettent leurs pièces en jeu, abritent leur roi et luttent pour le centre. Dans le *milieu de partie*, la plupart des pièces sont encore sur l’échiquier ; ce sont les plans, les attaques et les combinaisons qui décident. Dans la *finale*, il ne reste que quelques pièces, le roi devient une pièce de combat, et les pions font la course à la promotion. *Lexique des ouvertures*, *Tactique et stratégie* et *Abécédaire des finales* consacrent chacun un livre à l’une de ces étapes.

## Les principes d’ouverture {principes d’ouverture; développement}

- Occupez ou contrôlez le centre avec des pions, par exemple avec e4 ou d4.
- Développez les cavaliers et les fous, en général les cavaliers d’abord.
- Si possible, ne jouez pas deux fois la même pièce dans l’ouverture.
- Ne sortez pas la dame trop tôt, sinon des pièces plus petites la pourchassent et vous perdez du temps.
- Roquez tôt, pour que votre roi soit à l’abri et que les tours soient reliées.
- Placez les tours sur les colonnes ouvertes ou semi-ouvertes.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Partie italienne après 5.d4 : les pièces légères sont développées, et les Blancs bâtissent un centre de pions avec c3 et d4.

## Parer le coup du berger {coup du berger}

Beaucoup de débutants tombent dans le coup du berger, où la dame et le fou visent ensemble f7. La défense est simple dès qu’on voit la menace : après 1.e4 e5 2.Fc4 Cc6 3.Dh5, 3…g6 bouche la diagonale vers f7 et attaque en même temps la dame. Ce serait une erreur de jouer 3…Cf6?? à cause de 4.Dxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | Après 3…g6, la dame doit bouger ; après 4.Df3, 4…Cf6 couvre f7.

## Comment trouver un coup {méthode de réflexion; coups candidats}

Avant chaque coup, un rapide coup d’œil selon une routine fixe est payant :

- Que veut mon adversaire avec son dernier coup ? Qu’attaque-t-il, que peut-il prendre, où peut-il donner échec ?
- Quels échecs, quelles prises et quelles menaces ai-je moi-même ?
- Quels sont les deux ou trois coups vraiment envisageables ? Comparez ces *coups candidats* au lieu de vous éprendre du premier venu.
- Avant de jouer : mon coup laisse-t-il quelque chose sans protection, ou permet-il à l’adversaire un échec, une fourchette, une prise ?

## Compter attaquants et défenseurs {attaquants et défenseurs}

Avant de prendre, ou avant de laisser une pièce là où elle est, comptez : combien de fois la case est-elle attaquée, et combien de fois est-elle défendue ? Si une pièce est attaquée plus souvent qu’elle n’est défendue, on peut le plus souvent la gagner ; si elle est défendue autant de fois qu’elle est attaquée, la prise ne mène qu’à une série d’échanges.

Compter ne suffit pourtant pas, car les valeurs comptent aussi. Une tour défendue deux fois est quand même perdue si un pion l’attaque. Et dans une série de prises sur une même case, la pièce la moins chère passe en premier : celui qui commence avec la dame la perd souvent contre une pièce moins chère.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | Après 5.d4, le pion e5 est attaqué deux fois, par le pion et le cavalier, et défendu une seule fois ; de plus, le pion d4 attaque le fou. Les Noirs règlent les deux problèmes par 5…exd4.

## Les erreurs typiques des débutants {erreurs de débutant; pièce en prise}

- Laisser des pièces *en prise* : une pièce attaquée qui n’est pas protégée est perdue.
- Attaquer trop tôt avec la dame et oublier le développement.
- Laisser son roi au centre quand les lignes s’ouvrent.
- Ne penser qu’à ses propres plans et négliger les menaces de l’adversaire.
- Faire pat avec une grosse avance matérielle : vérifiez que le roi adverse a encore un coup.
- Jouer trop vite alors qu’il reste assez de temps à la pendule.

## Quand échanger {échanges}

Un échange n’est jamais neutre, même quand les deux camps donnent autant l’un que l’autre. Quelques règles empiriques aident à décider :

- Celui qui a du matériel en plus échange volontiers des pièces : avec moins de pièces sur l’échiquier, l’avantage pèse plus lourd.
- Celui qui est attaqué échange les pièces attaquantes ; celui qui attaque évite les échanges.
- N’échangez pas une bonne pièce contre une mauvaise pièce adverse, par exemple un cavalier actif contre un fou enfermé derrière ses propres pions.
- Échangez de façon à être mieux placé ensuite, pas seulement pour simplifier la position.

Avant chaque prise, il vaut la peine de compter : combien de fois la case est-elle attaquée, combien de fois défendue, et que vaut chaque pièce concernée ?

## Gérer son temps {gestion du temps; zeitnot}

Avec une pendule, le temps de réflexion fait partie de la partie au même titre que les pièces. Qui réfléchit longuement à des coups connus dans l’ouverture se retrouve plus tard en *zeitnot* et doit jouer vite dans la phase la plus difficile ; c’est là que se produisent la plupart des erreurs. Prenez votre temps aux moments importants : quand l’adversaire menace quelque chose de nouveau, quand un échange change la position ou quand vous choisissez un plan. Les coups simples, comme reprendre après un échange, se jouent rapidement.

Une partie perdue au temps est tout aussi perdue qu’une partie où l’on est maté. Regardez donc régulièrement la pendule, et habituez-vous à garder votre calme dans les moments serrés en jouant des parties avec incrément.

## Les premières finales {mats élémentaires}

Beaucoup de parties se décident en finale, et quelques connaissances y rapportent déjà de nombreux demi-points et points entiers. Apprenez d’abord les mats élémentaires : le mat avec la dame et le mat avec la tour. Qui les maîtrise ne laisse plus jamais échapper une victoire quand l’adversaire n’a plus que son roi. Viennent ensuite roi et pion contre roi, avec l’opposition et la règle du carré.

L’*Abécédaire des finales* explique toutes ces positions. Sous de nombreux diagrammes, vous pouvez jouer la position contre l’ordinateur jusqu’à la maîtriser les yeux fermés.

## Les proverbes d’échecs {proverbes d’échecs}

Beaucoup de règles empiriques nous sont parvenues sous forme de dictons. Comme toutes les règles aux échecs, elles ont des exceptions, mais elles ont raison bien plus souvent qu’elles n’ont tort.

| Dicton | Ce qu’il veut dire |
| Cavalier au bord, cavalier mal placé. | Au bord, un cavalier contrôle au plus moitié moins de cases qu’au centre. |
| Quand vous voyez un bon coup, cherchez-en un meilleur. | Ne jouez pas tout de suite la première bonne idée ; comparez-la avec d’autres. |
| Les tours se placent derrière les pions passés. | De derrière, une tour pousse son propre pion ou retient celui de l’adversaire. |
| La menace est plus forte que l’exécution. | Une menace ligote l’adversaire ; exécutée, ce n’est souvent qu’un échange. |
| Chaque coup de pion crée une faiblesse. | Les pions ne reculent jamais ; les cases qu’ils laissent derrière eux restent faibles. |
| Les pions sont l’âme des échecs. | La structure de pions décide où les pièces doivent aller. |

Le dicton du meilleur coup est attribué à Emanuel Lasker, celui de la menace à Aron Nimzowitsch ou à Savielly Tartakower, la règle des tours à Siegbert Tarrasch, et l’âme des échecs à Philidor, qui l’écrivit en français.

## Comment progresser {entraînement}

On progresse le plus vite en résolvant régulièrement des exercices de tactique, car la plupart des parties entre amateurs se décident sur une erreur tactique. Tout aussi important : rejouer ses propres parties. Où ai-je laissé passer quelque chose, où un meilleur plan était-il possible ? L’analyse de Marble Chess vous montre les moments les plus importants, et l’*Entraînement* contient des positions tirées de vos propres parties.

Jouez des parties longues plutôt que seulement du blitz, apprenez les mats élémentaires et les finales les plus importantes, et rejouez les parties de maîtres de *Parties immortelles*. On apprend énormément en essayant de deviner, avant chaque coup, ce que le maître a joué.
`,
};
