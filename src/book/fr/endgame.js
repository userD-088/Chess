export default {
  title: 'Abécédaire des finales',
  subtitle: 'Mats élémentaires · Pions · Tours',
  short: 'Finales',
  preface: `
# Préface

La finale montre ce que vaut un avantage. Cet abécédaire explique les positions et les règles que tout joueur d’échecs devrait connaître : comment mater avec la dame ou la tour, quand un pion peut aller seul à dame, en quoi consiste l’opposition, et comment gagner ou tenir les finales de tours. Viennent ensuite les finales de pièces mineures, la dame contre la tour, les forteresses dans lesquelles le camp le plus faible se sauve, et des études célèbres, les œuvres d’art de la finale.

Sous certains diagrammes, vous trouverez *Jouer la position contre l’ordinateur*. La position est alors placée sur l’échiquier, et vous la jouez contre le plus fort des adversaires de l’ordinateur, qui se défend avec ténacité et attaque avec précision. Ces parties d’entraînement ne comptent pas dans vos statistiques.
`,
  text: `
# Le roi dans la finale {finale}

Une fois les dames et la plupart des pièces échangées, la finale commence. D’autres lois s’appliquent alors qu’au milieu de partie :

- Le roi devient une pièce de combat. Amenez-le au centre et vers les pions.
- Les pions passés doivent avancer : un pion qu’aucun pion adverse ne peut plus arrêter vaut souvent autant qu’une pièce.
- Celui qui a plus de matériel échange les pièces, pas les pions ; celui qui en a moins échange les pions.
- Le pat est le dernier recours du camp le plus faible. Celui qui gagne surveille les cases de fuite du roi adverse.
- Ne vous pressez pas : dans la finale, peu de choses vous échappent. Celui qui a l’avantage améliore d’abord son roi et ses pièces avant de chercher la décision.

Une idée revient sans cesse dans la finale : le *zugzwang*. On appelle ainsi une position dans laquelle le camp au trait préférerait ne pas jouer du tout, parce que chaque coup aggrave sa position. Au milieu de partie, le zugzwang est rare ; dans les finales avec peu de pièces, il décide de parties entières.

# Les mats élémentaires {mats élémentaires}

Roi et dame ou roi et tour matent toujours un roi seul, mais seulement au bord de l’échiquier. Tout l’art consiste à l’y repousser.

## Le mat avec la dame {mat avec la dame}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Les Blancs jouent et matent en dix coups au plus.

La dame enferme le roi : elle se place à un saut de cavalier de lui et le suit, de sorte que sa cage rétrécit à chaque coup. Une fois qu’il est au bord, votre propre roi s’approche jusqu’à ce que la dame puisse mater, protégée par le roi ou sur la rangée du bord.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Mat au bord.
@s k7/8/1Q6/8/8/8/8/K7 | | | Attention : si les Noirs ont le trait, c’est pat.

Quand il ne reste au roi qu’une ou deux cases, le pat menace. Laissez-lui toujours un coup jusqu’à ce que votre propre roi soit arrivé.

## Le mat avec la tour {mat avec la tour}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Les Blancs jouent : la tour coupe, le roi pousse.

La tour seule peut seulement couper le roi, pas le repousser ; c’est votre propre roi qui s’en charge. Il se place face au roi adverse, une case entre eux, et la tour donne échec : le roi doit reculer d’une rangée. S’il n’a justement pas de coup, la tour fait un coup d’attente. Au bord, l’échec sur la rangée du bord est mat. En jouant exactement, il faut au plus 16 coups.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Mat avec la tour : la tour contrôle la huitième rangée, le roi les cases de fuite.

## Les deux fous {paire de fous; deux cavaliers}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Mat avec les deux fous.

Deux fous matent eux aussi avec l’aide du roi : côte à côte, ils forment un mur que le roi adverse ne peut pas franchir, et à chaque coup ils repoussent ce mur un peu plus loin. Le mat ne réussit que dans un coin et demande au plus 19 coups en jouant exactement.

Deux cavaliers seuls, en revanche, ne peuvent pas forcer le mat : le roi qui se défend s’échappe toujours, ou il est pat. Curieusement, cela change quand le défenseur a encore un pion, car il a alors des coups et ne peut plus être pat. Le compositeur d’études russe Alexeï Troïtski a examiné au début du XXe siècle jusqu’où ce pion peut avoir avancé ; sa limite s’appelle la *ligne de Troïtski*.

## Fou et cavalier {fou et cavalier; manœuvre en W}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Les Blancs jouent et gagnent, mais seulement dans un coin de cases blanches. Cela peut prendre jusqu’à 33 coups.

Le plus difficile des mats élémentaires : roi, fou et cavalier ne matent que dans un coin de la couleur que contrôle le fou. On repousse d’abord le roi au bord. S’il s’enfuit dans le mauvais coin, il faut le chasser le long du bord jusqu’au bon. Il existe pour cela une suite dans laquelle le cavalier dessine un W sur l’échiquier : la *manœuvre en W*.

Qui a gagné une fois cette finale contre un bon défenseur comprend comment le roi, le fou et le cavalier doivent coopérer. Elle est rare en tournoi, et pourtant même des grands maîtres l’ont gâchée. La règle des cinquante coups est ici une véritable adversaire.

! play

# Les finales de pions {finale de pions}

Quand il ne reste que les rois et des pions, un seul temps décide souvent. Les finales de pions se calculent plus précisément que toute autre phase de la partie, et qui les maîtrise sait, à chaque simplification, si elle gagne. Un pion de plus suffit ici presque toujours.

## La règle du carré {règle du carré; pion passé}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Les Blancs jouent : le roi est hors du carré, le pion va à dame.

Un roi peut-il encore rattraper un pion passé ? Imaginez un carré dont un côté va du pion à sa case de promotion. Si le roi peut entrer dans ce carré en jouant son coup, il rattrape le pion ; sinon, le pion passe. Si c’est le camp du pion qui a le trait, le roi doit déjà se trouver à l’intérieur. Un pion sur sa case de départ compte, à cause du double pas, comme s’il était une case plus loin.

Dans le diagramme, le carré va de a4 à e8. Si les Noirs avaient le trait, le roi y entrerait par Re5 ; avec les Blancs au trait, il est trop tard.

! play

## L’opposition {opposition; case clé; opposition à distance}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Les Blancs jouent et gagnent par Rd6 ou Rf6.

Quand les rois se font face sur une colonne avec une case entre eux, celui qui n’a *pas* le trait a l’*opposition* : l’autre doit s’écarter et céder le passage.

Avec roi et pion contre roi, le camp dont le roi passe devant le pion gagne. Les cases décisives, les *cases clés*, se trouvent deux rangées devant le pion ; une fois le pion sur la cinquième ou la sixième rangée, les cases juste devant lui comptent aussi. Si le roi atteint l’une d’elles, la partie est gagnée. Dans le diagramme, il en occupe déjà une : après 1.Rd6 Rd8 2.e6 Re8 3.e7 Rf7 4.Rd7, le pion va à dame.

! play

Quand les rois se trouvent sur une colonne avec trois ou cinq cases entre eux, on parle d’*opposition à distance*. Elle aussi appartient au camp qui n’a pas le trait, et celui qui la détient peut la transformer à chaque pas en opposition rapprochée. Il existe aussi l’opposition en diagonale. Toutes ces formes ont un point commun : la distance est impaire, et c’est à l’autre camp de jouer.

## Zugzwang et triangulation {zugzwang; triangulation; zugzwang réciproque}

Dans certaines positions, celui qui a le trait perd, quel que soit le camp : c’est un *zugzwang réciproque*. Celui qui a le choix cherche alors à passer le trait à l’adversaire. Un pion qui peut encore avancer d’une case est pour cela un précieux *temps de réserve*.

S’il n’y a plus de coups de pions, la *triangulation* aide souvent : votre roi parcourt un triangle en trois coups et revient sur la même case, tandis que le roi adverse, dont les cases sont plus limitées, n’a besoin que de deux coups pour le même retour ou ne peut pas s’écarter du tout. Après le triangle, la même position est revenue, mais avec l’adversaire au trait.

## Le pion passé éloigné {pion passé éloigné}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | Les Blancs ont un pion passé éloigné et gagnent.

Un pion passé loin des autres pions est en général décisif dans une finale de pions. Le roi adverse doit l’arrêter et s’éloigne ainsi de ses propres pions. Pendant ce temps, le roi du camp le plus fort marche vers l’autre aile et y fait le ménage. Souvent, on sacrifie même le pion passé éloigné rien que pour attirer le roi adverse au loin.

Dans le diagramme, les Blancs avancent le pion a. Le roi noir le rattrape, mais se retrouve alors dans le coin, tandis que le roi blanc prend les pions g7 et h7 et va lui-même à dame avec un pion.

! play

## La percée {percée}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Les Blancs jouent et percent : 1.b6!

Trois pions contre trois sur des colonnes voisines, et les deux rois au loin : le camp dont les pions ont déjà atteint la cinquième rangée gagne par une *percée*. Après 1.b6! les Noirs prennent avec l’un des deux pions. Sur 1…axb6 suit 2.c6! bxc6 3.a6, sur 1…cxb6 suit 2.a6! bxa6 3.c6, et dans les deux cas un pion blanc atteint la case de promotion avant que le roi noir n’arrive.

! play

## Le pion-tour {pion-tour}

@ k7/8/K7/P7/8/8/8/8 | | | Nulle : le roi noir ne quitte pas le coin.

Avec un pion sur la colonne a ou h, ces règles n’aident plus : si le roi défenseur atteint le coin devant le pion, on ne peut plus l’en chasser sans le mettre pat. La finale est nulle. Il suffit même que le roi défenseur contrôle les cases devant le pion, par exemple en c7 ou c8 contre un pion en a5.

## Le pion passé protégé {pion passé protégé}

Un pion passé défendu par un pion de son camp s’appelle un *pion passé protégé*. Dans une finale de pions, il vaut de l’or : le roi adverse ne peut pas le prendre, car la case est défendue, et pourtant il ne doit jamais s’en éloigner, sinon le pion file à dame. Le roi y est attaché comme par une chaîne.

Votre propre roi, lui, a les mains libres. Il se rend sur l’autre aile et y prend les pions pendant que le roi adverse ne peut que regarder. C’est pourquoi un pion passé protégé vaut souvent plus qu’un pion de plus ailleurs. Celui qui l’a contre lui doit attaquer le pion qui le protège ou se créer un pion passé avant que le roi adverse n’atteigne ses pions.

## Le coup d’épaule {coup d’épaule}

Dans une course, les rois peuvent se barrer mutuellement le chemin. Un roi qui se place sur la route du roi adverse, de sorte que celui-ci doive faire un détour, l’écarte d’un *coup d’épaule*. Comme un détour coûte des coups, le coup d’épaule décide souvent des finales de pions : le roi défenseur arrive un coup trop tard.

La même idée fonctionne dans les finales de tours, où la tour repousse le roi adverse du mauvais côté par un échec, et dans les courses entre deux pions passés. Le chemin d’un roi à travers l’échiquier est d’ailleurs souvent étonnamment souple : l’étude de Réti qui suit montre comment un roi peut poursuivre deux buts à la fois sur une diagonale sans perdre de temps.

## L’étude de Réti {étude de Réti; étude}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Les Blancs jouent et font nulle, bien qu’ils ne puissent pas rattraper le pion noir.

En 1921, Richard Réti publia une étude qui ressemble à un tour de magie. Le roi blanc se trouve loin hors du carré du pion h5, et le roi noir garde le pion blanc. Mais le roi marche en diagonale, et sur la diagonale il poursuit deux buts à la fois : 1.Rg7! h4 2.Rf6 Rb6 3.Re5! Désormais, soit il rattrape le pion h, soit il soutient son propre pion : 3…h3 4.Rd6 h2 5.c7 h1D 6.c8D avec nulle, et sur 3…Rxc6 suit 4.Rf4, et le roi est dans le carré.

La leçon de l’étude : un roi sur la diagonale avance tout aussi vite qu’en ligne droite, et en chemin il peut créer des menaces dans deux directions. Ici, vous jouez les Blancs et devez trouver la nulle.

! play

## Petit quiz

Quatre finales de pions dans lesquelles un seul coup atteint le but.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Les Blancs jouent et gagnent.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Les Blancs jouent et gagnent.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Les Blancs jouent et gagnent.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Les Blancs jouent et font nulle.

# Les finales de pièces mineures {finale de pièces mineures}

Dans les finales avec des fous et des cavaliers, c’est la structure de pions qui compte le plus : elle décide quelle pièce est forte et laquelle est faible. Le roi y est encore plus important que dans les finales de tours, car les pièces mineures seules ne peuvent guère arrêter un roi actif.

## Fou contre cavalier {fou contre cavalier}

Avec des pions sur les deux ailes, le fou est en général supérieur au cavalier : il passe d’une aile à l’autre en un coup, alors que le cavalier a besoin pour cela de trois ou quatre coups. Un pion passé sur le bord est particulièrement désagréable pour le cavalier, car il n’y trouve que peu de cases d’où l’arrêter.

Si tous les pions sont sur une aile ou si la position est fermée, le cavalier devient égal ou même plus fort, surtout contre un mauvais fou dont les propres pions sont fixés sur sa couleur. Celui qui a le fou place donc ses pions sur l’autre couleur, et celui qui a le cavalier cherche à fixer les pions adverses sur la couleur du fou.

## Fous de couleurs opposées {fous de couleurs opposées}

Si chaque camp n’a plus qu’un fou et qu’ils circulent sur des couleurs différentes, la finale est souvent nulle, même avec deux pions de moins. Le défenseur place son roi et son fou sur les cases devant les pions que contrôle son fou, et aucune pièce adverse ne passe. Le camp le plus fort n’a de chances de gain qu’avec deux pions passés très éloignés l’un de l’autre : un seul fou ne peut alors pas arrêter les deux, et le roi ne peut pas être partout à la fois.

## Fous de même couleur {fous de même couleur}

Quand les deux fous circulent sur la même couleur, ils se disputent les mêmes cases, et un pion de plus gagne bien plus souvent qu’avec des fous de couleurs opposées. Un fou attaque les pions adverses placés sur sa couleur ; on met donc ses propres pions sur l’autre couleur, hors de portée du fou adverse.

Avec fou et pion contre fou, le défenseur annule le plus souvent si son roi se tient devant le pion, sur une case que le fou adverse ne peut pas attaquer : de là, on ne peut pas le chasser. Si le roi n’est pas devant le pion, l’attaquant cherche à chasser le fou adverse de la diagonale sur laquelle il arrête le pion, souvent en interposant son propre fou.

## Les finales de cavaliers {finale de cavaliers}

Mikhaïl Botvinnik disait que les finales de cavaliers sont en réalité des finales de pions. Il voulait dire par là que, comme dans les finales de pions, la position du roi, le temps et les pions passés décident, et qu’un pion de plus gagne le plus souvent. Un cavalier a besoin de beaucoup de coups pour changer d’aile, et contre un pion passé très avancé, il est souvent impuissant. En revanche, les cavaliers permettent des fourchettes surprenantes qu’aucune autre combinaison de pièces n’offre.

## Cavalier contre pions {cavalier contre pion}

Un cavalier arrête un pion passé isolé s’il atteint à temps une case devant lui ; une fois installé devant le pion, il est difficile à déloger. C’est contre le pion-tour qu’il a le plus de mal : au bord, il dispose de peu de cases, et un pion en septième rangée soutenu par son roi ne peut souvent plus être arrêté.

Contre deux pions passés liés, un cavalier seul est le plus souvent impuissant, et contre deux pions passés très éloignés l’un de l’autre, plus encore. Le roi doit alors venir à l’aide. Inversement, contre un cavalier, créez des pions passés sur les deux ailes ou au bord, là où le cavalier est le plus lent. Il lui faut de nombreux coups pour passer d’une aile à l’autre, et en finale ce sont justement ces coups qui lui manquent.

# Les finales de tours {finale de tours}

Les finales de tours sont les plus fréquentes de toutes ; environ une partie sur deux qui atteint la finale aboutit à l’une d’elles. Une boutade attribuée à Savielly Tartakower dit que toutes les finales de tours sont nulles. Ce n’est pas tout à fait vrai, mais un pion de plus ne suffit souvent pas ici. Il y a deux positions que vous devez connaître : l’une pour gagner, l’autre pour tenir.

## La position de Lucena {position de Lucena; construire un pont}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Les Blancs jouent et gagnent en construisant un pont.

Le roi blanc se trouve devant son pion sur la septième rangée, sa tour coupe le roi noir, et la tour noire retient le roi blanc par des échecs. Les Blancs gagnent en *construisant un pont* : 1.Td1+ Re7 2.Td4! La tour va sur la quatrième rangée. Le roi sort alors, et contre les échecs de côté, la tour s’interpose : 2…Ta1 3.Rc7 Tc1+ 4.Rb6 Tb1+ 5.Rc6 Tc1+ 6.Rb5 Tb1+ 7.Tb4.

! play

## La position de Philidor {position de Philidor}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Les Noirs jouent et font nulle.

Le roi défenseur se tient devant le pion, sa tour sur la troisième rangée vue de son côté. De là, elle tient le roi blanc à l’écart : tant que le pion n’avance pas, la tour attend sur cette rangée. Si le pion passe sur la sixième rangée, la tour retourne aussitôt tout au fond et donne échec sur échec, car le roi blanc ne trouve plus d’abri devant elle. Ici, vous jouez les Noirs.

! play

## Le roi coupé {roi coupé}

Si le roi défenseur ne peut pas se placer devant le pion, tout dépend de la distance à laquelle il est coupé. Si la tour adverse se trouve sur une colonne entre lui et le pion, un roi coupé d’une colonne arrive le plus souvent encore à temps. S’il est coupé de deux colonnes ou plus, un pion déjà sur la quatrième rangée gagne en règle générale : le roi blanc l’escorte vers l’avant, et à la fin la position de Lucena apparaît.

La coupure le long d’une rangée est tout aussi importante. Si le roi défenseur se trouve sur la cinquième rangée et le pion encore sur la deuxième, une tour sur la quatrième rangée peut longtemps tenir le roi à l’écart du pion.

## Le petit côté et le grand côté {petit côté; grand côté}

Un pion divise l’échiquier en un petit côté et un grand côté. Un pion sur la colonne e, par exemple, a trois colonnes de place vers la colonne h et quatre vers la colonne a. Le roi défenseur a sa place du petit côté, la tour du défenseur du grand côté : ce n’est que de loin qu’elle peut donner des échecs de côté sans que le roi adverse l’attaque. En règle empirique, au moins trois colonnes devraient séparer la tour du pion.

## Les tours derrière les pions passés {règle de Tarrasch}

Une tour derrière un pion passé gagne en force à chaque pas du pion, une tour devant lui en perd de plus en plus. Cela vaut pour vos propres pions passés comme pour ceux de l’adversaire ; d’après le pédagogue Siegbert Tarrasch, on l’appelle la *règle de Tarrasch*. De plus, une tour active qui attaque et donne des échecs vaut souvent un pion dans la finale. Une tour passive qui ne fait que défendre un pion, en revanche, perd souvent toute la partie.

## La tour en septième rangée {septième rangée}

Une tour qui pénètre en septième rangée est l’une des armes les plus fortes de la finale. Là se trouvent les pions adverses qui n’ont pas encore bougé, et elle les attaque de côté, où ils ne peuvent que se défendre les uns les autres. En même temps, elle enferme le roi adverse sur la dernière rangée. Deux tours en septième rangée sont souvent décisives : elles raflent les pions l’un après l’autre, forcent un échec perpétuel ou matent le roi enfermé.

C’est pourquoi il vaut souvent la peine de donner un pion pour que la tour atteigne la septième rangée. Le défenseur, de son côté, cherche à tenir la septième rangée avec sa tour ou son roi avant que l’adversaire n’y arrive.

## Tour contre pion {tour contre pion}

Une tour bat presque toujours un pion seul si son propre roi arrive à temps. Cela devient délicat quand le pion est déjà très avancé et que son roi l’escorte, alors que votre propre roi est loin. Chaque temps compte alors. Une astuce utile est le coup d’épaule : la tour donne échec et force le roi adverse à s’écarter, loin de la case vers laquelle se dirige votre propre roi.

## Un pion de plus {pion de plus}

Avec quatre pions contre trois sur la même aile, une finale de tours est le plus souvent nulle si le défenseur joue avec précision. Trois contre deux sur une aile se tiennent souvent aussi. Les chances sont bien meilleures si le pion de plus est un pion passé sur l’autre aile. Il immobilise alors la tour adverse, et votre propre roi pénètre dans la position.

Si le pion passé est sur le bord et votre propre tour devant lui, disons le pion en a6 et la tour en a8, l’adversaire se défend avec sa tour de côté, sur la sixième rangée derrière le pion. Cette défense porte le nom du compositeur d’études tchèque Josef Vančura, qui l’a décrite en 1924.

## Deux pions passés liés contre une tour {pions passés liés}

Deux pions passés liés tiennent tête à une tour s’ils sont assez avancés et si le roi adverse est loin. Une règle empirique : deux pions passés liés en sixième rangée battent une tour à eux seuls, car dès que l’un d’eux met le pied en septième rangée, la tour ne peut plus l’arrêter qu’en se sacrifiant.

Plus en arrière, c’est le plus souvent la tour qui gagne : elle attaque les pions par derrière ou par le côté et les oblige à avancer un par un jusqu’à ce que son roi vienne à l’aide. Avec son roi devant les pions, le défenseur tient souvent même contre des pions en cinquième rangée. Comme si souvent en finale, c’est la position des rois qui décide.

# Dame et tour contre moins {dame contre pion; dame contre tour}

Certaines finales avec un gros avantage matériel sont plus difficiles qu’elles n’en ont l’air.

## Dame contre pion {dame contre pion}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Contre le pion d, la dame gagne.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Contre le pion c sur la septième rangée, ce n’est que nulle.

Si un pion escorté par son roi se trouve sur l’avant-dernière rangée, la dame gagne contre un pion central ou un pion-cavalier : par des échecs et des clouages, elle force le roi à se placer devant le pion, et chaque fois votre propre roi gagne un coup pour se rapprocher. Contre un pion-fou ou un pion-tour, cela ne marche pas, car le roi défenseur va dans le coin, où la prise du pion le met pat. Si votre propre roi est assez proche, on gagne là aussi.

## Dame contre tour {dame contre tour}

La dame gagne contre la tour, mais c’est l’une des tâches les plus difficiles de la finale. La tour reste près de son roi, et la dame doit les séparer par des échecs et des attaques doubles. Philidor a montré dès 1777 la position à laquelle tout mène : le roi défenseur au bord, la tour devant lui, et la dame force la tour, par un coup d’attente, à se séparer de son roi.

## La tour contre une pièce mineure {tour contre fou; tour contre cavalier}

Une tour contre un fou ou un cavalier seul, c’est en général nulle. Contre le fou, le roi se réfugie dans le coin dont le fou ne contrôle pas la couleur : dans l’autre coin, le mat menace. Contre le cavalier, le roi reste si possible au centre, et le cavalier se tient près de lui ; au bord ou dans le coin, le cavalier est facilement pris.

# Les finales de dames {finale de dames}

Quand il ne reste que les dames et quelques pions, deux choses comptent avant tout : les pions passés et la sécurité des rois. La dame est si mobile qu’elle peut intervenir presque partout ; un seul pion passé très avancé suffit à paralyser la dame adverse. Plus important qu’un pion de plus est souvent de savoir quel pion passé est le plus avancé et quel roi est le mieux abrité.

## L’échec perpétuel {échec perpétuel}

L’arme la plus forte du défenseur dans une finale de dames est l’*échec perpétuel* : la dame donne échec sur échec, et le roi adverse ne trouve aucun abri. S’il ne peut pas échapper aux échecs, la partie est nulle, car tôt ou tard la position se répète. Celui qui a l’avantage s’occupe donc d’abord de son roi. Quelques pions derrière lesquels il peut s’abriter valent plus, dans une finale de dames, qu’un pion de plus sur l’échiquier.

## Dame et pion contre dame {échec croisé}

Avec dame et pion contre dame, c’est la position du roi défenseur qui décide. S’il se tient devant le pion, la partie est le plus souvent nulle. S’il est loin, le camp le plus fort a de bonnes chances de gain, mais le chemin est long : à chaque pas du pion, le roi doit échapper aux échecs. L’*échec croisé* l’y aide : on pare un échec en interposant sa dame, qui donne elle-même échec. La dame adverse doit alors s’échanger ou cesser de donner échec.

Fait surprenant, le roi cherche souvent refuge non pas près de son pion, mais près du roi adverse. Là, la dame adverse ne peut presque plus donner échec sans permettre un échec croisé.

# Petites forteresses {forteresse}

Parfois, le camp le plus faible tient la nulle malgré moins de matériel, parce que l’adversaire ne peut plus pénétrer dans sa position. On appelle cela une *forteresse*.

## Le fou de la mauvaise couleur {fou de la mauvaise couleur}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | Le fou ne contrôle pas la case de promotion h8 : nulle.

Avec fou et pion-tour, on ne gagne que si le fou contrôle la case de promotion. S’il est de l’autre couleur, le roi adverse se retranche dans le coin, et c’est nulle, même avec plusieurs pions sur la même colonne de tour.

## Pas assez pour mater {matériel insuffisant}

Roi et cavalier ou roi et fou ne peuvent pas donner mat, et deux cavaliers ne peuvent pas non plus forcer le mat. Celui qui échange vers une telle finale sauve la nulle. Si aucun des deux camps ne peut plus mater, Marble Chess termine la partie de lui-même.

# Les études {étude}

Une *étude* est une position composée dans laquelle un camp gagne ou fait nulle par une voie surprenante et unique. Les études sont la forme d’art de la finale : elles montrent des idées à l’état pur, et qui les résout entraîne son calcul mieux qu’avec tout autre exercice.

## La position de Saavedra {position de Saavedra; sous-promotion}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Les Blancs jouent et gagnent.

La plus célèbre étude de l’histoire des échecs naquit à Glasgow en 1895. Georges Barbier avait publié la position comme nulle, mais le prêtre espagnol Fernando Saavedra trouva le gain : 1.c7 Td6+ 2.Rb5 Td5+ 3.Rb4 Td4+ 4.Rb3 Td3+ 5.Rc2. Le pion semble maintenant aller à dame, mais 5…Td4! tend un piège : après 6.c8D? Tc4+! 7.Dxc4, les Noirs sont pat.

Les Blancs promeuvent donc en tour : 6.c8T!! Désormais 7.Ta8 mat menace, les Noirs doivent jouer 6…Ta4, et après 7.Rb3! le mat en c1 et la prise de la tour menacent tous les deux. Une telle *sous-promotion* en une pièce plus faible est rare dans les parties ; dans les études, c’est un motif de prédilection.

! play
`,
};
