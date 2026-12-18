export default {
  title: 'Les règles des échecs',
  subtitle: 'Un guide de poche',
  short: 'Règles',
  preface: `
# Préface

Ce petit livre résume en quelques pages les règles des échecs telles que les a fixées la FIDE, la Fédération internationale des échecs. Il est fait pour être consulté rapidement ; *Les bases des échecs* les explique en détail, avec de nombreux exemples.
`,
  text: `
# Le jeu {règles des échecs}

## L’échiquier et les pièces {position initiale}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | La position initiale.

On joue aux échecs sur un échiquier de 64 cases claires et foncées, placé de sorte que chaque joueur ait une case claire dans le coin à sa droite. Chaque joueur dispose de 16 pièces : un roi, une dame, deux tours, deux fous, deux cavaliers et huit pions. Au départ, la dame se place sur une case de sa couleur.

## Le trait {coup}

Les Blancs jouent en premier, puis les joueurs jouent à tour de rôle. Chaque coup déplace exactement une pièce ; seul le roque en déplace deux. Le joueur qui a le trait doit jouer, même si tous ses coups lui nuisent.

## Le but {but du jeu}

Le but est de mater le roi adverse : il est attaqué et n’a aucune issue. Une partie se termine aussi lorsqu’un joueur abandonne, lorsqu’un joueur dépasse son temps, ou par la nulle.

# La marche des pièces {marche des pièces}

| Pièce | Déplacement |
| Roi | d’une case dans n’importe quelle direction |
| Dame | d’autant de cases qu’elle veut, en ligne droite ou en diagonale |
| Tour | d’autant de cases qu’elle veut, en ligne droite |
| Fou | d’autant de cases qu’il veut, en diagonale |
| Cavalier | de deux cases tout droit et d’une sur le côté |
| Pion | d’une case vers l’avant, de deux lors de son premier coup |

Seul le cavalier peut sauter par-dessus d’autres pièces ; toutes les autres ont besoin d’un chemin libre. Une pièce prend en se plaçant sur la case d’une pièce adverse, qui quitte l’échiquier. Le pion prend autrement qu’il ne se déplace : d’une case en diagonale vers l’avant. On ne peut prendre ni ses propres pièces, ni le roi adverse : on le met mat.

# Les coups spéciaux

## Le roque {roque}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | Le roi se déplace de deux cases, la tour saute par-dessus.

Une fois par partie, le roi et une tour se déplacent ensemble : le roi va de deux cases vers la tour, et la tour se place sur la case que le roi a franchie. Ce n’est permis que si

- ni le roi ni cette tour n’ont encore bougé,
- rien ne se trouve entre eux,
- le roi n’est pas en échec et ne traverse ni n’atteint une case attaquée.

## La prise en passant {prise en passant}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Les Noirs viennent de jouer d7-d5 ; les Blancs prennent exd6 en passant.

Lorsqu’un pion avance de deux cases depuis sa case de départ et arrive juste à côté d’un pion adverse, celui-ci peut le prendre au coup suivant comme s’il n’avait avancé que d’une case. Le pion qui prend arrive sur la case sautée, et le pion pris disparaît de l’échiquier. Qui ne saisit pas l’occasion aussitôt la perd.

## La promotion {promotion}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | Avec b7-b8, le pion devient dame, tour, fou ou cavalier.

Lorsqu’un pion atteint la dernière rangée, il devient dans le même coup une dame, une tour, un fou ou un cavalier de sa couleur, au choix du joueur. Il peut donc y avoir plusieurs dames sur l’échiquier en même temps. On choisit presque toujours la dame ; choisir une pièce plus faible s’appelle la *sous-promotion*.

# Échec et mat

## L’échec {échec}

Un roi attaqué est en échec. Il faut parer l’échec aussitôt : en déplaçant le roi, en prenant la pièce qui attaque ou en interposant une pièce. Aucun coup ne peut laisser ou mettre son propre roi en échec.

## Le mat {échec et mat}

@s f2f3 e7e5 g2g4 d8h4 | | | Le mat du lion : 1.f3 e5 2.g4 Dh4#.

Si l’échec ne peut pas être paré, le roi est mat. La partie est terminée, et le joueur qui a donné le mat gagne.

# La nulle {nulle; pat; répétition; règle des cinquante coups}

La partie est nulle lorsque

- le joueur qui a le trait n’a aucun coup légal mais n’est pas en échec (*pat*),
- les deux joueurs se mettent d’accord sur la nulle,
- la même position apparaît pour la troisième fois avec le même joueur au trait et les mêmes coups possibles, et qu’un joueur réclame la nulle ; à la cinquième fois, la partie s’arrête d’elle-même,
- pendant cinquante coups aucun camp n’a joué de pion ni rien pris, et qu’un joueur réclame la nulle ; après 75 coups de ce genre, la partie s’arrête d’elle-même,
- aucun camp ne peut plus mater, même si l’adversaire joue les coups les plus maladroits (une *position morte*), par exemple roi contre roi, roi et fou contre roi, ou roi et cavalier contre roi.

Dans Marble Chess, la partie s’arrête d’elle-même dès la troisième répétition et après cinquante coups.

@s k7/8/1Q6/8/8/8/8/7K | | | Les Noirs, au trait, sont pat.

# La pendule {pendule; perte au temps}

Avec une pendule, chaque joueur dispose d’un temps de réflexion fixe. Après avoir joué, on appuie sur la pendule, et c’est le temps de l’adversaire qui s’écoule. Celui qui dépasse son temps le premier perd, à moins que l’adversaire ne puisse plus mater d’aucune façon : la partie est alors nulle. Avec un *incrément*, quelques secondes s’ajoutent après chaque coup. Il a été inventé par Bobby Fischer : il évite qu’un joueur perde une position gagnée uniquement parce que son temps s’épuise.

| Cadence | Temps de réflexion par joueur |
| Classique | une heure ou plus, dans les grands tournois souvent 90 minutes pour 40 coups, puis 30 minutes, plus 30 secondes par coup |
| Rapide | plus de 10 et moins de 60 minutes |
| Blitz | 10 minutes ou moins |
| Bullet | moins de trois minutes, très joué en ligne |

# Devant l’échiquier {pièce touchée}

- Si vous touchez délibérément l’une de vos pièces, vous devez la jouer ; si vous touchez une pièce adverse, vous devez la prendre si c’est possible. Pour remettre une pièce en place sur sa case, annoncez-le d’abord : *j’adoube*.
- Un coup illégal est repris. En tournoi, l’adversaire reçoit deux minutes de plus la première fois, et un second coup illégal fait perdre la partie ; Marble Chess n’accepte que des coups légaux.
- On propose la nulle après avoir joué son coup et avant d’appuyer sur la pendule.
- Dans les parties à cadence lente, chaque joueur note tous les coups sur une feuille de partie.
- Les téléphones portables et autres appareils électroniques sont interdits dans la salle de jeu ; un joueur surpris avec un tel appareil perd en général la partie.
- Ne dérangez pas votre adversaire, n’utilisez aucune aide extérieure, et serrez-lui la main avant et après la partie.

# Chess960 {Chess960}

Dans le Chess960, appelé aussi échecs aléatoires de Fischer, les pièces de la première rangée sont tirées au sort avant chaque partie ; les pions sont placés comme d’habitude. Deux conditions s’appliquent : les fous se trouvent sur des cases de couleurs différentes, et le roi se trouve quelque part entre les deux tours. Les pièces noires sont le reflet des blanches. On obtient ainsi 960 positions de départ possibles, dont la position habituelle.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | L’une des 960 positions de départ.

Toutes les règles restent les mêmes ; seul le roque est généralisé : après le petit roque, le roi et la tour se trouvent sur g1 et f1 comme aux échecs ordinaires, après le grand roque sur c1 et d1. Toutes les cases entre le roi et la tour ainsi que leurs cases d’arrivée doivent être libres, hormis le roi et la tour eux-mêmes, et le roi ne doit ni être en échec ni traverser une case attaquée.
`,
};
