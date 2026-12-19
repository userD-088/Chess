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

## La triple répétition {triple répétition}

Une position n’est considérée comme répétée que si elle est identique en tout point : les mêmes pièces sur les mêmes cases, le même joueur au trait et les mêmes coups possibles, donc aussi les mêmes droits de roque et le même droit de prendre en passant. Les répétitions n’ont pas besoin de se suivre ; il suffit que la position apparaisse trois fois au cours de la partie.

La nulle ne vient pas toute seule : le joueur au trait la réclame auprès de l’arbitre, soit parce que la position vient d’apparaître pour la troisième fois, soit parce que son prochain coup va la produire. Dans le second cas, il note le coup sans le jouer, puis présente sa réclamation. Si la réclamation est infondée, la partie continue et l’adversaire reçoit deux minutes supplémentaires. Depuis 2014, la partie s’arrête d’elle-même à la cinquième répétition, même si personne ne la réclame.

La répétition est une arme de défense. Celui qui perd cherche un échec perpétuel ou une position dans laquelle l’adversaire ne peut pas éviter de répéter les coups ; celui qui gagne doit trouver un moyen de progresser.

## La règle des cinquante coups {règle des cinquante coups; règle des soixante-quinze coups}

Cinquante coups, ce sont cinquante coups de chaque camp : cent demi-coups pendant lesquels aucun pion n’a bougé et rien n’a été pris. Chaque coup de pion et chaque prise remettent le compte à zéro. Comme pour la répétition, c’est le joueur au trait qui réclame la nulle ; depuis 2014, la partie s’arrête d’elle-même après 75 coups de ce genre, sauf si le dernier coup a donné mat.

La règle est ancienne : on la trouve déjà au XVIe siècle. Elle est faite pour les finales qu’on ne peut pas gagner mais qu’on pourrait jouer indéfiniment. Quand les ordinateurs ont commencé, dans les années 1980, à résoudre complètement des finales, ils ont trouvé des positions gagnantes qui demandent plus de cinquante coups, comme roi, tour et fou contre roi et tour. Pour certaines de ces finales, la FIDE a admis cent coups pendant un temps, mais en 1992 elle est revenue à cinquante pour toutes : dans une vraie partie, personne ne joue de toute façon de telles finales sans faute. Les tables de finales actuelles connaissent des gains qui durent plus de cinq cents coups sans prise ni coup de pion.

## Les positions mortes {position morte; matériel insuffisant}

Une position est *morte* lorsqu’aucun camp ne peut plus mater, même avec la pire aide possible de l’adversaire. La partie est alors nulle sur-le-champ, sans réclamation. Avec roi contre roi, roi et fou contre roi, roi et cavalier contre roi, et roi et fou contre roi et fou quand les deux fous circulent sur des cases de même couleur, aucun mat n’est possible.

Il en va autrement avec deux cavaliers contre un roi seul : on ne peut forcer aucun mat, mais si le défenseur commet une bévue, il peut arriver. La position n’est donc pas morte, et la partie continue jusqu’à ce qu’elle soit nulle par répétition ou par la règle des cinquante coups.

La différence compte quand le temps s’épuise. Celui qui dépasse son temps perd, à moins que l’adversaire ne puisse mater par aucune suite de coups légaux. Roi et cavalier contre roi seul, c’est donc nulle même au temps, mais pas roi et cavalier contre roi et pion : tant que le pion est sur l’échiquier, un mat est concevable, par exemple quand le propre pion du défenseur prive son roi d’une case de fuite.

| Matériel | La partie peut-elle finir par un mat ? |
| Roi contre roi | non |
| Roi et fou contre roi | non |
| Roi et cavalier contre roi | non |
| Roi et deux cavaliers contre roi | oui, mais pas de force |
| Roi et cavalier contre roi et pion | oui, mais presque jamais de force |
| Roi et tour contre roi | oui, de force |

# La pendule {pendule; perte au temps}

Avec une pendule, chaque joueur dispose d’un temps de réflexion fixe. Après avoir joué, on appuie sur la pendule, et c’est le temps de l’adversaire qui s’écoule. Celui qui dépasse son temps le premier perd, à moins que l’adversaire ne puisse plus mater d’aucune façon : la partie est alors nulle. Avec un *incrément*, quelques secondes s’ajoutent après chaque coup. Il a été inventé par Bobby Fischer : il évite qu’un joueur perde une position gagnée uniquement parce que son temps s’épuise.

| Cadence | Temps de réflexion par joueur |
| Classique | une heure ou plus, dans les grands tournois souvent 90 minutes pour 40 coups, puis 30 minutes, plus 30 secondes par coup |
| Rapide | plus de 10 et moins de 60 minutes |
| Blitz | 10 minutes ou moins |
| Bullet | moins de trois minutes, très joué en ligne |

## Incrément et délai {incrément; délai}

Avec un *incrément*, la pendule ajoute un nombre fixe de secondes après chaque coup ; avec 90 minutes plus 30 secondes par coup, un joueur dispose toujours d’au moins une demi-minute pour chaque coup, même s’il ne lui reste presque plus de temps. Avec le *délai* imaginé par David Bronstein, la pendule rend après chaque coup le temps utilisé, mais au plus les secondes convenues : on ne gagne jamais de temps, mais les coups rapides n’en coûtent pas. Un délai simple agit de la même façon, sauf que la pendule attend les secondes convenues avant de se mettre en marche.

Les incréments ne sont devenus possibles qu’avec les pendules électroniques de la fin des années 1980. Les pendules mécaniques d’avant avaient un petit *drapeau* rouge que l’aiguille des minutes soulevait et qui tombait à l’heure pleine. Aujourd’hui encore, on dit que le drapeau d’un joueur est tombé quand son temps est écoulé.

## Armageddon {Armageddon}

Quand un match ou un tournoi doit absolument avoir un vainqueur et qu’aucun départage n’a permis d’en trouver un, une partie *Armageddon* décide : les Blancs reçoivent plus de temps que les Noirs, par exemple cinq minutes contre quatre, mais la nulle suffit aux Noirs pour gagner. Les couleurs sont souvent tirées au sort ; parfois, les joueurs enchérissent sur le peu de temps qu’ils accepteraient pour que la nulle leur suffise.

L’Armageddon est devenu célèbre grâce au tournoi Norway Chess : à partir de 2019, chaque partie classique nulle y était aussitôt suivie d’une partie Armageddon, afin que chaque ronde ait un vainqueur.

# Devant l’échiquier {pièce touchée}

- Si vous touchez délibérément l’une de vos pièces, vous devez la jouer ; si vous touchez une pièce adverse, vous devez la prendre si c’est possible. Pour remettre une pièce en place sur sa case, annoncez-le d’abord : *j’adoube*.
- Un coup illégal est repris. En tournoi, l’adversaire reçoit deux minutes de plus la première fois, et un second coup illégal fait perdre la partie ; Marble Chess n’accepte que des coups légaux.
- On propose la nulle après avoir joué son coup et avant d’appuyer sur la pendule.
- Dans les parties à cadence lente, chaque joueur note tous les coups sur une feuille de partie.
- Les téléphones portables et autres appareils électroniques sont interdits dans la salle de jeu ; un joueur surpris avec un tel appareil perd en général la partie.
- Ne dérangez pas votre adversaire, n’utilisez aucune aide extérieure, et serrez-lui la main avant et après la partie.

## L’arbitre {arbitre}

En tournoi, l’*arbitre* veille au respect des règles. Il tranche les réclamations de nulle par répétition ou par la règle des cinquante coups, sanctionne les coups illégaux, surveille les pendules quand le temps presse et règle les litiges. Dans les parties rapides, il n’intervient souvent que lorsqu’un joueur fait une réclamation, et il ne donne jamais de conseils sur la partie.

Si quelque chose ne va pas devant l’échiquier, arrêtez la pendule et appelez l’arbitre au lieu de vous disputer avec votre adversaire. Contre sa décision, on peut le plus souvent faire appel devant un comité d’appel. Les arbitres sont formés et examinés ; le titre le plus élevé est celui d’arbitre international, décerné par la FIDE.

# Chess960 {Chess960}

Dans le Chess960, appelé aussi échecs aléatoires de Fischer, les pièces de la première rangée sont tirées au sort avant chaque partie ; les pions sont placés comme d’habitude. Deux conditions s’appliquent : les fous se trouvent sur des cases de couleurs différentes, et le roi se trouve quelque part entre les deux tours. Les pièces noires sont le reflet des blanches. On obtient ainsi 960 positions de départ possibles, dont la position habituelle.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | L’une des 960 positions de départ.

Toutes les règles restent les mêmes ; seul le roque est généralisé : après le petit roque, le roi et la tour se trouvent sur g1 et f1 comme aux échecs ordinaires, après le grand roque sur c1 et d1. Toutes les cases entre le roi et la tour ainsi que leurs cases d’arrivée doivent être libres, hormis le roi et la tour eux-mêmes, et le roi ne doit ni être en échec ni traverser une case attaquée.

# D’autres façons de jouer {variantes}

Le Chess960 n’est qu’une variante parmi beaucoup d’autres. On en a inventé des centaines ; quelques-unes sont jouées par beaucoup de monde, surtout en ligne, et certaines aiguisent des qualités utiles aussi aux échecs ordinaires.

## Crazyhouse et bughouse {crazyhouse; bughouse}

Au *crazyhouse*, une pièce prise change de camp : au lieu de jouer un coup, un joueur peut poser une pièce qu’il a prise sur n’importe quelle case vide, comme une pièce à lui, mais pas un pion sur la première ou la dernière rangée. La partie devient folle, car il n’y a jamais un moment de calme ; au shogi japonais, la même idée existe depuis des siècles.

Le *bughouse* est un crazyhouse à quatre : deux équipes de deux jouent sur deux échiquiers côte à côte, les partenaires avec des couleurs opposées. Ce que l’un prend revient à l’autre, qui peut le poser sur son échiquier. Les partenaires se parlent pendant la partie et réclament les pièces dont ils ont besoin.

## Trois échecs et roi de la colline {trois échecs; roi de la colline}

Aux *trois échecs*, on gagne aussi en donnant échec pour la troisième fois. Au *roi de la colline*, on gagne aussi en amenant son roi sur l’une des quatre cases centrales d4, e4, d5 et e5. Ces deux variantes exercent l’œil pour le roi : aux trois échecs, chaque échec compte, et au roi de la colline, les rois marchent hardiment en avant, ce qui aux échecs ordinaires est le plus souvent un suicide.

## Qui perd gagne {qui perd gagne}

Au *qui perd gagne*, appelé aussi antichess, tout est inversé : la prise est obligatoire, le roi est une pièce ordinaire, sans échec, et celui qui perd toutes ses pièces ou ne peut plus jouer gagne. Un joueur qui a plusieurs prises peut choisir entre elles. De bons joueurs ont étudié la variante à fond ; en 2016, une preuve par ordinateur a montré que les Blancs gagnent après 1.e3.

# Les tournois {tournoi}

Qui joue en club ou en tournoi rencontre des règles qui vont au-delà du jeu sur l’échiquier : comment on apparie les joueurs, comment on compte les points, ce que signifie un classement Elo et comment on obtient un titre.

## Les formules de tournoi {tournoi toutes rondes; système suisse; élimination directe}

Dans un *tournoi toutes rondes*, chacun rencontre tous les autres ; en double ronde, deux fois, une fois avec les Blancs et une fois avec les Noirs. Le tournoi des candidats, dont le vainqueur défie le champion du monde, se joue ainsi. Avec beaucoup de participants, cela prend trop de temps. On joue alors au *système suisse*, appliqué pour la première fois à Zurich en 1895 : le nombre de rondes est fixé à l’avance, et à chaque ronde se rencontrent des joueurs ayant le même nombre de points. Les meilleurs s’affrontent ainsi rapidement, sans que chacun doive jouer contre tous.

Dans un tournoi à *élimination directe*, celui qui perd un match est éliminé ; un match compte souvent deux parties, suivies en cas d’égalité de parties rapides et de blitz. La Coupe du monde de la FIDE se joue ainsi.

| Ronde | Échiquier 1 | Échiquier 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

Le tableau montre un tournoi toutes rondes à quatre joueurs ; le joueur nommé en premier a les Blancs.

## Points et départages {départage; Buchholz; Sonneborn-Berger}

Une victoire rapporte un point, une nulle un demi-point, une défaite rien. Si plusieurs joueurs terminent avec le même nombre de points, le *départage* décide. Pour le *Buchholz*, on additionne les points de tous ses adversaires : celui qui a affronté des adversaires plus forts passe devant. Pour le *Sonneborn-Berger*, on compte en entier les points des adversaires battus et pour moitié ceux des adversaires avec qui l’on a fait nulle. D’autres départages sont la confrontation directe et le nombre de victoires. Quand un titre est en jeu, on joue souvent un barrage à cadence plus rapide.

## Les compétitions par équipes {match par équipes; Olympiade d’échecs}

Dans un match par équipes, deux équipes s’affrontent sur plusieurs échiquiers, le plus souvent quatre à huit. Les joueurs sont placés par ordre de force, le plus fort au premier échiquier, et les couleurs alternent d’un échiquier à l’autre. Chaque partie rapporte des points de partie, et l’équipe qui en marque le plus gagne le match et reçoit les points de match. Dans beaucoup de pays, il existe des championnats où les clubs s’affrontent pendant toute une saison.

La plus grande compétition par équipes est l’*Olympiade d’échecs*, organisée depuis 1927, le plus souvent tous les deux ans. Des équipes de presque tous les pays du monde y jouent sur quatre échiquiers, dans un tournoi open et un tournoi féminin.

## Le classement Elo {classement Elo; classement}

Le classement Elo estime la force de jeu. L’écart entre deux classements indique combien de points l’on peut espérer en moyenne contre l’autre. Qui fait mieux que prévu monte, sinon son classement baisse. L’ampleur du mouvement dépend du coefficient de développement : les nouveaux joueurs gagnent et perdent des points plus vite que les joueurs expérimentés, afin que leur classement corresponde bientôt à leur force.

| Écart | Score attendu du plus fort |
| 0 | 50 % |
| 100 | 64 % |
| 200 | 76 % |
| 300 | 85 % |
| 400 | 91 % |

Un bon joueur de club a environ 1800 à 2000, les grands maîtres ont le plus souvent plus de 2500, et l’élite mondiale dépasse 2750. Marble Chess estime lui aussi votre force selon ce principe ; le passeport du joueur, dans les statistiques, en montre l’évolution.

## Les titres {grand maître; maître international; maître FIDE}

La FIDE décerne des titres à vie. Elle a créé les titres de *grand maître* et de *maître international* en 1950. Pour ces deux titres, il faut un classement minimal et plusieurs *normes*, c’est-à-dire des résultats particulièrement forts dans des tournois réunissant des joueurs titrés de différents pays, sur au moins 27 parties au total. Les titres de maître FIDE et de candidat maître s’obtiennent avec le seul classement. Il existe aussi des titres féminins ; tous les autres titres sont également ouverts aux femmes.

| Titre | Abréviation | Classement |
| Grand maître | GM | 2500 |
| Maître international | IM | 2400 |
| Maître FIDE | FM | 2300 |
| Candidat maître | CM | 2200 |
| Grand maître féminin | WGM | 2300 |
| Maître international féminin | WIM | 2200 |
| Maître FIDE féminin | WFM | 2100 |
| Candidat maître féminin | WCM | 2000 |
`,
};
