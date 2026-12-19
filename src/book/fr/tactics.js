export default {
  title: 'Tactique et stratégie',
  subtitle: 'Motifs · Combinaisons · Plans',
  short: 'Tactique',
  preface: `
# Préface

La tactique est l’art de saisir les occasions, la stratégie celui de les faire naître. La première partie de ce livre présente les motifs tactiques, de la fourchette au sacrifice, la seconde les principes de la stratégie : le centre, la sécurité du roi, la structure de pions, les pièces et le plan. Les exemples vont des motifs simples jusqu’à des positions comme les maîtres doivent en résoudre devant l’échiquier, et beaucoup viennent de parties célèbres. Comment transformer un avantage en victoire dans la finale, c’est le sujet de l’*Abécédaire des finales*.
`,
  text: `
# Tactique {tactique}

La plupart des parties sont décidées par la tactique : de courtes séquences forcées qui gagnent du matériel ou donnent le mat. Il faut connaître les motifs suivants et les guetter après chaque coup de l’adversaire. Derrière presque chaque combinaison se cache l’un d’eux, souvent plusieurs à la fois.

## La valeur des pièces {valeur des pièces; qualité}

Pour compter le matériel, on donne aux pièces une valeur en pions :

| Pièce | Valeur | Remarque |
| Pion | 1 | gagne en valeur à chaque pas |
| Cavalier | 3 | fort dans les positions fermées |
| Fou | 3 | un peu plus fort dans les positions ouvertes |
| Tour | 5 | a besoin de colonnes ouvertes |
| Dame | 9 | vaut à peu près deux tours |

Celui qui donne un fou ou un cavalier pour une tour gagne la *qualité*. La paire de fous vaut environ un demi-pion de plus que deux pièces mineures dépareillées. Les valeurs ne sont qu’un repère : un cavalier sur une case forte peut faire plus qu’une tour enfermée, et un pion sur la septième rangée vaut souvent autant qu’une pièce. Ce qui compte, c’est ce que les pièces peuvent faire dans la position.

## Comment trouver la tactique {coups candidats; pièce non défendue}

La tactique naît des faiblesses : une pièce sans protection, un roi enfermé, un défenseur surchargé. Dans chaque position, regardez d’abord les coups *forcés*, car ils laissent à l’adversaire le moins de réponses :

- **Échecs** : chaque échec mérite un regard, même le plus improbable.
- **Prises** : qu’est-ce qui est en prise ? Qu’est-ce qui est défendu une fois mais attaqué deux fois ?
- **Menaces** : quels coups attaquent quelque chose ou menacent de mat ?

Le grand maître anglais John Nunn en a tiré une règle empirique : *les pièces non défendues tombent.* Les pièces sans protection sont la cible de presque toutes les fourchettes, enfilades et attaques à la découverte. Gardez vos propres pièces protégées et, parmi celles de l’adversaire, repérez celle qui n’est qu’en apparence en sécurité.

Un regard sur votre propre position compte tout autant. Avant de jouer, demandez-vous : que menace mon adversaire après mon coup ? Bien des parties ne sont pas perdues sur une combinaison brillante, mais sur une prise oubliée. Ce dernier regard s’appelle la *vérification de sécurité*.

## La fourchette {fourchette; attaque double}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | Le cavalier en c7 attaque à la fois le roi et la tour. Après le coup du roi, la tour tombe.

Une pièce attaque deux pièces adverses en même temps ; une seule peut être sauvée. La fourchette de cavalier est particulièrement redoutée, car le cavalier attaque des pièces qui ne peuvent pas l’attaquer en retour. Mais les pions, les dames et les rois font aussi des fourchettes. C’est la dame qui trouve le plus souvent des attaques doubles, souvent un échec qui frappe en même temps une pièce non défendue.

Une fourchette de cavalier sur le roi et la dame s’appelle une *fourchette royale*, sur le roi, la dame et la tour une *fourchette familiale*. Pour trouver des fourchettes, cherchez les cases d’où un cavalier frappe deux pièces de valeur, puis demandez-vous comment y parvenir, au besoin par un sacrifice qui attire une pièce sur la bonne case.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | Le truc de la fourchette : après 4…Cxe4 5.Cxe4 d5, le pion fait fourchette sur le fou et le cavalier, et les Noirs regagnent la pièce.

Le *truc de la fourchette* est un motif typique de l’ouverture : on semble donner une pièce et on la regagne par une fourchette de pion, en gagnant souvent le centre au passage.

## Le clouage {clouage}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | Le fou en b5 cloue le cavalier c6 sur le roi.

Une pièce ne peut pas bouger sans découvrir une pièce de plus grande valeur placée derrière elle. Si c’est le roi qui se trouve derrière, le clouage est *absolu* : la pièce clouée n’a pas du tout le droit de bouger. Si ce n’est que la dame ou une tour, il est *relatif* : bouger est permis, mais coûte du matériel.

On exploite un clouage en attaquant encore la pièce clouée, de préférence avec un pion, car elle ne peut pas s’écarter. Le camp cloué cherche de son côté à rompre le clouage : il interpose une pièce, retire le roi ou la dame de la ligne, ou chasse la pièce qui cloue avec un pion.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | Le mat de Légal : 5.Cxe5! Fxd1? 6.Fxf7+ Re7 7.Cd5#.

Qu’un clouage relatif n’est pas absolu, le *mat de Légal* le montre ; il porte le nom du maître français Legall de Kermeur, qui l’aurait joué vers 1750 au café de la Régence à Paris. Après 1.e4 e5 2.Cf3 d6 3.Fc4 Fg4 4.Cc3 g6? les Blancs retirent tout simplement le cavalier cloué : 5.Cxe5! Si les Noirs prennent la dame, les trois pièces mineures blanches font mat. 5…dxe5 est meilleur, mais après 6.Dxg4 les Blancs ont gagné un pion.

## L’enfilade {enfilade; rayons X}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Après Fb2+, le roi doit quitter la diagonale, et le fou prend la dame en h8.

C’est le pendant du clouage : la pièce de plus grande valeur se trouve devant, doit s’écarter, et la pièce derrière elle est perdue. Les enfilades naissent surtout sur les longues colonnes et diagonales, souvent avec un échec au roi.

Proche parente, l’action aux *rayons X* : une pièce agit à travers une autre. Si deux tours blanches se suivent sur une colonne, celle de derrière défend une case que celle de devant attaque, même si celle de devant y est prise.

## Attaque à la découverte et échec double {attaque à la découverte; échec à la découverte; échec double; moulin}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Cf6+ est un échec double : le cavalier et la tour donnent échec en même temps, le roi doit bouger.

Si une pièce s’en va et ouvre la ligne d’une autre pièce de son camp, il naît une *attaque à la découverte* : deux menaces en un seul coup. Si la pièce démasquée attaque le roi, c’est un *échec à la découverte*. La pièce qui bouge peut alors faire presque n’importe quoi, même prendre la dame ou se sacrifier, car l’adversaire doit d’abord parer l’échec. Si les deux pièces donnent échec, c’est un *échec double* : seul un coup de roi sauve, ni la prise ni l’interposition ne suffisent.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | Le moulin : 1.Txf7+ Rg8 2.Tg7+ Rh8 3.Txb7+ et ainsi de suite.

Sa forme la plus forte est le *moulin* : une tour va et vient entre deux cases en donnant tour à tour échec direct et échec à la découverte, et ramasse pièce après pièce. L’exemple le plus célèbre fut joué par Carlos Torre à Moscou en 1925 contre l’ancien champion du monde Emanuel Lasker : après un sacrifice de dame, sa tour nettoya la moitié de la septième rangée rien qu’avec des échecs.

## Déviation et attraction {déviation; attraction; surcharge}

La *déviation* éloigne un défenseur de sa tâche, par exemple par un sacrifice qu’il doit accepter. L’*attraction* force une pièce adverse sur une case défavorable, souvent le roi dans un filet de mat. Si une pièce doit remplir deux tâches à la fois, elle est en *surcharge* et ne peut le plus souvent en remplir qu’une.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | Les Blancs jouent : la dame noire doit garder e8. Après 19.Dc4! Dd7 20.Dc7! Db5 21.a4! Dxa4 22.Te4! Db5 23.Dxb7! les Noirs abandonnèrent.

L’exemple le plus célèbre de surcharge est la partie Adams contre Torre, La Nouvelle-Orléans 1920, dont l’authenticité est toutefois mise en doute. La dame noire et la tour c8 doivent toutes deux garder la tour e8, sinon les Blancs matent sur la dernière rangée par Txe8+ et Txe8. Les Blancs offrent leur dame quatre fois de suite : chaque fois, elle ne peut pas être prise, car la pièce qui la prendrait quitterait la dernière rangée. À la fin, la dame noire ne peut plus garder e8.

> Un sacrifice qu’on ne peut pas accepter est souvent plus fort qu’un sacrifice qu’on doit accepter : il agit comme une menace tant qu’il reste sur l’échiquier.

## Le coup intermédiaire {zwischenzug; coup intermédiaire; piège de l’éléphant}

Au lieu de jouer tout de suite la réponse attendue, une reprise par exemple, on intercale d’abord un coup plus fort : le plus souvent un échec ou une menace à laquelle l’adversaire doit répondre. On l’appelle aussi par son nom allemand, *Zwischenzug*. Qui cherche les *coups intermédiaires* trouve souvent des ressources que l’adversaire a négligées.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | Le piège de l’éléphant : les Noirs ne reprennent pas tout de suite, mais jouent d’abord 7…Fb4+!

Un exemple d’école est le *piège de l’éléphant* dans le gambit de la dame : 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Fg5 Cbd7 5.cxd5 exd5 6.Cxd5? Les Blancs croient le cavalier f6 cloué. Mais après 6…Cxd5! 7.Fxd8 les Noirs ne reprennent pas la dame ; ils donnent d’abord échec par 7…Fb4+! Après 8.Dd2 Fxd2+ 9.Rxd2 Rxd8, les Noirs ont une pièce de plus.

## Dégagement et interception {dégagement; interception; desperado}

Lors d’un *dégagement*, une pièce s’en va, souvent avec échec ou en se sacrifiant, pour libérer une case ou une ligne au profit d’une autre pièce de son camp. Typique : un cavalier qui se sacrifie en h6 pour que la dame puisse entrer en g7, ou un pion qui se précipite en avant pour ouvrir une diagonale au fou.

L’*interception* en est le pendant : on place une pièce entre deux pièces adverses qui se protègent l’une l’autre, ou entre un défenseur et la case qu’il doit garder. Souvent, un coup de pion qui bouche une diagonale suffit.

Le *desperado*, enfin, est une pièce de toute façon perdue qui se vend le plus cher possible : elle prend tout ce qu’elle peut avant d’être prise elle-même.

## Le coup tranquille {coup tranquille}

Toutes les combinaisons ne se composent pas d’échecs et de prises. Parfois, au milieu d’une combinaison, vient un coup anodin qui ne prend rien et ne donne pas échec, mais crée une menace contre laquelle il n’y a plus de défense. Ces *coups tranquilles* sont les plus difficiles à trouver, car en calculant on regarde d’abord les coups forcés, et l’adversaire les oublie tout aussi facilement.

Typique est un coup qui enlève au roi adverse sa dernière case de fuite, coupe une pièce ou amène une pièce de plus dans l’attaque. Quand une combinaison fonctionne presque, posez-vous la question : existe-t-il un coup calme après lequel l’adversaire ne peut plus rien faire ? Les coups tranquilles décident aussi des finales, par exemple les coups d’attente qui mettent l’adversaire en zugzwang.

## Les pièces enfermées {pièce enfermée}

Une pièce qui n’a plus de case sûre est *enfermée*, et elle est souvent perdue alors même qu’elle n’est pas encore attaquée. Les victimes les plus célèbres sont les fous qui prennent un pion au bord : après Fxa7, le coup …b6 coupe au fou le chemin du retour, et le roi ou une tour vient le chercher. Les cavaliers au bord et les dames qui partent chasser les pions au fond du camp adverse courent le même danger.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | Le fou a7 est enfermé : le roi contrôle b8, et en b6 le fou serait pris. Par …Rb7, les Noirs vont le chercher.

Avant de prendre un pion au fond du camp adverse, demandez-vous donc comment votre pièce reviendra. Inversement, il vaut la peine de chercher des coups qui retirent à une pièce adverse ses dernières cases.

## Motifs de mat typiques {motif de mat; mat du couloir; mat à l’étouffée; mat arabe; mat d’Anastasia; mat de Boden; mat de l’épaulette}

Certains motifs de mat reviennent si souvent qu’un bon joueur les reconnaît d’un coup d’œil. Ils sont le but de nombreuses combinaisons : qui connaît l’image cherche le chemin qui y mène.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Mat du couloir
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Mat à l’étouffée

- *Mat du couloir* : le roi est enfermé derrière ses propres pions, et une tour ou la dame mate sur la dernière rangée. Une case de fuite, comme h3 ou h6 au bon moment, l’empêche.
- *Mat à l’étouffée* : un cavalier mate un roi entouré de ses propres pièces.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Mat arabe
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Mat d’Anastasia

- *Mat arabe* : la tour et le cavalier coopèrent ; le cavalier protège la tour et la case de fuite. Il est déjà décrit dans des manuscrits arabes du Moyen Âge.
- *Mat d’Anastasia* : un cavalier en e7 prend au roi les cases g6 et g8, et une tour mate sur la colonne h. Le nom vient d’un roman de Wilhelm Heinse paru en 1803.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Mat de Boden
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Mat de l’épaulette

- *Mat de Boden* : deux fous sur des diagonales qui se croisent matent un roi qui a fait le grand roque. Il doit son nom à Samuel Boden, qui le joua en 1853.
- *Mat de l’épaulette* : les propres tours du roi se tiennent à sa gauche et à sa droite comme des épaulettes et lui prennent ses cases de fuite.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Mat avec l’appui d’un pion
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | Après le sacrifice du fou, Dh7# est menacé.

- *Mat avec l’appui d’un pion* : un pion en f6 protège la dame en g7. Qui a un pion en f6 ou en f3 devant le roi adverse doit toujours penser à cette image.
- *Le sacrifice classique du fou* : les Blancs prennent en h7 avec le fou (Fxh7+ Rxh7), sautent en g5 avec échec et amènent la dame en h5. On l’appelle aussi le *cadeau grec* ; il ne marche que si le cavalier f6 manque, si aucun défenseur ne contrôle sûrement g5 et si la dame arrive vite en h5.

## Le sacrifice {sacrifice; combinaison; partie de l’Opéra}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | La partie de l’Opéra s’acheva par 16.Db8+ Cxb8 17.Td8#.

Une *combinaison* enchaîne plusieurs motifs, souvent avec un *sacrifice* : on abandonne du matériel à dessein pour en regagner davantage ou pour mater. L’exemple le plus célèbre fut joué par Paul Morphy en 1858, dans une loge de l’Opéra de Paris, contre le duc Charles de Brunswick et le comte Isouard : après un sacrifice de dame, il mata avec sa dernière tour.

On distingue deux sortes de sacrifices. Un sacrifice *calculable* mène par une suite claire au mat ou à un gain de matériel ; c’est au fond un échange à retardement. Un sacrifice *réel*, en revanche, donne du matériel pour des avantages qu’on ne peut pas calculer jusqu’au bout : une avance de développement, un roi exposé, l’initiative. L’attaquant autrichien Rudolf Spielmann, qui écrivit tout un livre sur le sacrifice, aurait fait remarquer qu’il voyait les combinaisons d’Alekhine tout aussi bien ; seulement, il n’obtenait jamais les positions où elles étaient possibles.

## Le sauvetage de dernière minute {échec perpétuel; piège de pat}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | Les Blancs au trait se sauvent : 1.Dg8+! Rxg8, et les Blancs sont pat.

Même celui qui est mal placé dispose de ressources tactiques. La plus importante est l’*échec perpétuel* : si le roi adverse ne peut pas échapper aux échecs, la partie est nulle. Tout aussi salvateur est un *piège de pat*. Si une seule de vos pièces peut encore bouger, vous sacrifiez justement cette pièce de façon que l’adversaire soit obligé de la prendre. Ensuite, vous n’avez plus aucun coup et vous êtes pat.

Sur le diagramme, les Noirs ont une tour de plus et devraient gagner. Mais le roi blanc ne peut pas bouger, et le pion h2 est bloqué. Après 1.Dg8+! les Noirs doivent prendre la dame, et les Blancs sont pat. Celui qui a l’avantage vérifie donc avant chaque coup s’il permet à l’adversaire un pat ou un échec perpétuel. Ici, vous jouez les Blancs.

! play

## Le calcul {calcul; coups candidats}

Qui veut jouer une combinaison doit la calculer de tête, sans toucher les pièces. Le grand maître soviétique Alexandre Kotov a décrit pour cela une méthode qu’on enseigne encore aujourd’hui :

- Cherchez d’abord tous les *coups candidats*, ceux qui entrent en ligne de compte, et retenez-les.
- Calculez ensuite chaque branche une fois et à fond, au lieu de sauter d’une variante à l’autre.
- Au bout de chaque variante, évaluez la position obtenue et comparez les résultats.
- Calculez les coups forcés plus loin que les coups tranquilles : après un échec, l’adversaire a peu de choix ; après un coup tranquille, il en a beaucoup.

Il faut pouvoir se représenter la position au bout d’une variante comme si elle était sur l’échiquier. Cette capacité grandit avec l’entraînement : par les exercices, en rejouant des parties de tête et en résolvant des études. C’est aussi une bonne habitude, quand on a trouvé un coup gagnant, d’en chercher encore un meilleur. Un mot attribué à Emanuel Lasker le dit ainsi : quand vous voyez un bon coup, cherchez-en un meilleur.

## Petit quiz

Huit positions dans lesquelles un motif de ce chapitre décide. L’exercice ne dit pas lequel.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | Les Blancs gagnent du matériel.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | Les Blancs gagnent du matériel.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | Les Blancs gagnent du matériel.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | Les Blancs font mat en deux coups.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | Les Blancs gagnent du matériel.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | Les Blancs font mat en quatre coups.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | Les Noirs jouent et gagnent une pièce.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | Les Blancs jouent. La dame noire a trop à faire.

# Stratégie {stratégie}

Stratégie veut dire : avoir un plan. Une boutade attribuée à Savielly Tartakower le dit ainsi : la tactique, c’est savoir quoi faire quand il y a quelque chose à faire ; la stratégie, c’est savoir quoi faire quand il n’y a rien à faire.

## Les éléments de la position {évaluation; Steinitz}

Wilhelm Steinitz, le premier champion du monde, fut le premier à décomposer systématiquement une position en ses éléments. Qui a le trait et ne voit pas de tactique les passe en revue un à un :

- **Matériel** : qui en a le plus, et que vaut-il dans cette position ?
- **Sécurité du roi** : quel roi est le plus exposé, qui peut attaquer ?
- **Structure de pions** : où sont les faiblesses, les pions passés, les colonnes ouvertes ?
- **Activité des pièces** : quelles pièces sont bien placées, lesquelles mal, qui contrôle les cases importantes ?
- **Espace et centre** : qui a le plus de liberté de mouvement ?
- **Développement** : qui a le plus de pièces en jeu, qui n’a pas encore roqué ?

De ces éléments, Steinitz tira des lois qui valent toujours. Un avantage naît le plus souvent de nombreux petits avantages accumulés un à un. Seul le camp qui a un avantage a le droit d’attaquer, et il le doit, sinon l’avantage se perd. Le camp désavantagé se défend et attend sa chance. Le *déséquilibre* d’une position, comme fou contre cavalier ou espace contre structure solide, donne aux deux camps leur plan.

## Le centre {centre; avantage d’espace; hypermodernisme}

Qui contrôle le centre a plus d’espace et amène plus vite ses pièces sur les deux ailes. Au centre, les pièces sont plus mobiles : un cavalier en e5 atteint huit cases, en a1 seulement deux. Plus d’espace signifie aussi que l’adversaire se regroupe moins facilement.

L’école classique autour de Siegbert Tarrasch exigeait d’occuper le centre avec des pions. Les *hypermodernes* des années 1920, surtout Aron Nimzowitsch et Richard Réti, montrèrent qu’on peut aussi le contrôler à distance, avec des fous en fianchetto et des cavaliers, pour attaquer plus tard un grand centre de pions. Les deux conceptions font aujourd’hui partie du bagage de tout maître.

Selon les pions du centre, on distingue :

- Le *centre ouvert* : les pions centraux ont été échangés. Le développement et le jeu des pièces comptent ; fous et tours deviennent forts.
- Le *centre fermé* : les pions sont bloqués. Le jeu se déplace sur les ailes, les cavaliers gagnent en valeur et les plans mûrissent lentement.
- Le *centre mobile* : un camp peut avancer ses pions centraux et repousser l’adversaire ; l’autre doit les attaquer avant qu’ils ne se mettent en marche.
- Le *centre en tension* : les pions se font face sans s’échanger. Qui relâche la tension au bon moment s’empare souvent de l’initiative.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | Un centre fermé issu de la défense est-indienne : les Blancs attaquent à l’aile dame, les Noirs à l’aile roi.

## Espace et développement {développement; initiative; temps}

Un *temps* est un coup. Qui perd des temps dans l’ouverture, par exemple en jouant plusieurs fois la même pièce, prend du retard de développement, et cela se paie surtout dans les positions ouvertes. Une avance de développement n’est toutefois qu’un avantage passager : il faut l’utiliser avant que l’adversaire ne la rattrape, le plus souvent en ouvrant la position.

Qui a l’*initiative* crée des menaces auxquelles l’adversaire doit répondre ; il dicte le cours des événements. L’initiative vaut souvent plus qu’un pion. Un avantage d’espace donne de la place à vos pièces et gêne celles de l’adversaire. Qui a peu d’espace doit échanger des pièces, car chaque échange rend le reste plus mobile. Qui a beaucoup d’espace évite les échanges.

## La sécurité du roi {sécurité du roi; assaut de pions}

Dans l’ouverture et le milieu de partie, un roi au centre de l’échiquier est en danger. Après le roque, ses pions le protègent. Ne les avancez pas sans raison, car chaque coup de pion crée des trous où les pièces adverses peuvent pénétrer. Ce n’est que dans la finale, une fois les dames échangées, que le roi devient une pièce forte et active.

Si les camps ont roqué sur des ailes opposées, c’est souvent le temps qui décide : celui qui lance le premier ses pions contre le roi adverse ouvre des lignes pour ses tours et sa dame. Un tel *assaut de pions* ne coûte rien à l’attaquant, car les pions qui montent à l’assaut ne protègent pas son propre roi. Si les deux camps ont roqué du même côté, un assaut de pions est risqué, car il découvre son propre roi.

Une vieille règle dit : attaquez sur l’aile vers laquelle pointe votre chaîne de pions. Une chaîne blanche d4 et e5 pointe vers l’aile roi, et c’est là que se trouvent les chances des Blancs. L’adversaire cherche du contre-jeu de l’autre côté.

## Les roques opposés {roques opposés}

Quand les rois ont roqué de côtés différents, l’un petit et l’autre grand, la partie devient le plus souvent tranchante. Chaque camp peut lancer ses pions contre le roi adverse sans dégarnir le sien. Une course commence : celui qui ouvre le premier des lignes contre le roi ennemi gagne souvent la partie.

Dans de telles positions, chaque temps compte plus qu’un pion. On sacrifie du matériel sans hésiter pour ouvrir une colonne, et on ne se défend que le strict nécessaire, car chaque coup de défense freine sa propre attaque. Un exemple célèbre est l’attaque yougoslave contre la variante du dragon, dans le *Lexique des ouvertures* : les Blancs roquent grand et lancent les pions h et g à l’assaut, tandis que les Noirs attaquent à l’aile dame.

## Positions ouvertes et fermées {position ouverte; position fermée}

La façon de jouer une position dépend avant tout des pions centraux. Quand ils ont été échangés, la position est *ouverte* : les lignes sont libres, fous et tours donnent toute leur mesure, et une avance de développement compte double, car on peut attaquer rapidement le roi adverse. Ici, chaque temps compte, et la tactique décide.

Quand les pions centraux sont bloqués les uns contre les autres, la position est *fermée*. Les cavaliers valent alors souvent mieux que les fous, le jeu est plus lent, et les deux camps manœuvrent derrière leurs pions. Les chaînes de pions indiquent le plan : on joue sur l’aile vers laquelle pointent ses pions, comme les Blancs à l’aile roi avec des pions en d4 et e5, et on prépare une rupture de pions qui ouvre des lignes là où ses propres pièces sont mieux placées.

Entre les deux se trouvent les positions avec des colonnes *semi-ouvertes*, des colonnes sur lesquelles seul l’adversaire a encore un pion, comme la colonne c pour les Noirs dans la défense sicilienne.

## La structure de pions {structure de pions; pions doublés; pion isolé; pion arriéré; pion passé; pions pendants; chaîne de pions}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | Les Blancs ont un pion passé en a5, des pions doublés en c2 et c3 et un pion isolé en e4.

« Les pions sont l’âme des échecs », écrivait François-André Danican Philidor en 1749. Comme les pions ne peuvent pas reculer, chaque structure de pions dure longtemps et façonne les plans des deux camps.

- Les *pions doublés* se trouvent l’un derrière l’autre sur la même colonne et ne peuvent pas se protéger mutuellement. En contrepartie, ils ouvrent souvent une colonne pour une tour.
- Un *pion isolé* n’a pas de pions de son camp sur les colonnes voisines ; il doit être protégé par des pièces, et la case devant lui devient une base pour l’adversaire.
- Un *pion arriéré* est resté en arrière de ses voisins et ne peut pas avancer sans danger ; la case devant lui devient souvent l’avant-poste de l’adversaire.
- Les *pions pendants* sont deux pions côte à côte, disons en c4 et d4, sans voisins. Ils sont mobiles et contrôlent beaucoup de cases, mais quand l’un avance, des trous apparaissent.
- Un *pion passé* n’a devant lui aucun pion adverse, ni sur sa colonne ni sur les colonnes voisines. Les pions passés doivent avancer !

## Le pion-dame isolé {pion-dame isolé; blocus}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | Les Blancs ont un pion-dame isolé. Ils attaquent ; les Noirs bloquent la case d5.

L’une des structures les plus importantes de la stratégie échiquéenne naît de nombreuses ouvertures, comme le gambit de la dame, la défense Caro-Kann ou la française. Le pion blanc d4 n’a pas de voisins. Cela a deux faces.

Pour les Blancs : le pion contrôle les cases e5 et c5, où s’installent leurs cavaliers. Les colonnes semi-ouvertes c et e appartiennent à leurs tours. Les Blancs ont plus d’espace et le plus souvent des chances d’attaque à l’aile roi. Souvent, ils relâchent la tension par la percée d4-d5, qui ouvre la position au bon moment.

Pour les Noirs : aucun pion blanc ne pourra jamais attaquer la case d5, devant le pion. Les Noirs y placent une pièce, de préférence un cavalier, qui *bloque* le pion. À chaque échange de pièces, la force d’attaque des Blancs s’amenuise, et dans la finale le pion isolé n’est plus qu’une faiblesse. Nimzowitsch l’a résumé ainsi : d’abord restreindre, puis bloquer, puis détruire.

## Chaînes de pions et attaque de minorité {chaîne de pions; attaque de minorité; majorité de pions}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | Française : les Noirs attaquent d4, la base de la chaîne blanche.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | La structure de Carlsbad : les Blancs projettent b4 et b5.

Une *chaîne de pions* est formée de pions placés en diagonale les uns derrière les autres et qui se protègent mutuellement, comme d4 et e5. Nimzowitsch enseignait qu’il faut attaquer une chaîne à sa *base*, le pion le plus en arrière, car si la base tombe, toute la chaîne perd son appui. C’est pourquoi, dans la défense française, les Noirs attaquent le pion d4 par …c5, et non le pion e5.

Il y a *majorité de pions* quand un camp a plus de pions que l’autre sur une aile. Une majorité saine peut forcer un pion passé, et une majorité à l’aile dame est particulièrement précieuse dans la finale, car son pion passé naît loin des rois.

Étonnamment, on attaque parfois avec la *minorité*. Dans l’*attaque de minorité* de la structure de Carlsbad, les Blancs avancent leurs deux pions a et b contre les trois pions a, b et c des Noirs. Après b4-b5 et l’échange en c6, il reste aux Noirs un pion faible en c6 ou en d5, que les pièces blanches assiègent ensuite.

## Les pions passés {pion passé; blocus; pion passé éloigné}

Un pion passé est d’autant plus fort qu’il est avancé. Un pion passé *protégé* est défendu par un pion de son camp ; des pions passés *liés* se protègent mutuellement et sont difficiles à arrêter ensemble. Un pion passé *éloigné* se trouve loin de l’action et attire le roi adverse pendant que votre propre roi fait le ménage sur l’autre aile.

Contre un pion passé, le *blocus* aide : une pièce se place devant lui et l’arrête. Le meilleur bloqueur est le cavalier, car il ne perd rien de sa force devant le pion et rebondit de là. Une dame ou une tour comme bloqueur, en revanche, est un gâchis.

## Les cases faibles {case faible; trou; complexe de cases}

Une *case faible* est une case qui ne peut plus être protégée par un pion de son camp. Si elle se trouve dans votre propre moitié, on l’appelle aussi un *trou* : une pièce adverse peut s’y installer pour de bon. Les trous naissent des coups de pions, et comme les pions ne reculent pas, ils restent pour toujours.

S’il manque un fou, toutes les cases de sa couleur deviennent souvent faibles : on parle d’un *complexe de cases* faibles. Qui échange par exemple son fou de cases noires après …g6 doit vivre avec des trous en f6 et h6, où pénètrent une dame ou un cavalier adverses.

## Bons et mauvais fous {mauvais fou; paire de fous; fous de couleurs opposées}

Un fou dont les propres pions sont fixés sur sa couleur est *mauvais* : il mord sur du granit. Placez donc vos pions plutôt sur la couleur que votre fou ne contrôle pas. Les deux fous ensemble, la *paire de fous*, sont souvent plus forts que fou et cavalier dans les positions ouvertes, car ensemble ils contrôlent des cases des deux couleurs.

Les *fous de couleurs opposées* ont deux visages. Au milieu de partie, ils favorisent l’attaquant, car son fou attaque des cases que le fou adverse ne pourra jamais défendre. En finale, en revanche, ils mènent souvent à la nulle, même avec deux pions de moins, car le défenseur fait des cases d’une couleur une forteresse.

## Fou contre cavalier {fou contre cavalier}

Qui du fou ou du cavalier est le plus fort, cela dépend de la position. Le fou aime les positions ouvertes avec des pions sur les deux ailes, car il traverse l’échiquier en un coup. Le cavalier aime les positions fermées et les points d’appui solides ; il peut attaquer des cases des deux couleurs et saute par-dessus les chaînes de pions.

Un bon cavalier sur un avant-poste contre un mauvais fou coincé derrière ses propres pions, c’est l’image classique d’un avantage stratégique. À l’inverse, un fou contre un cavalier dans une finale avec des pions sur les deux ailes est souvent nettement supérieur.

## Cavaliers et avant-postes {avant-poste}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | Le cavalier en d5 se tient sur un avant-poste : le pion e4 le protège, et aucun pion noir ne peut le chasser.

Les cavaliers ont besoin de points d’appui solides. Un *avant-poste* est une case dans le camp adverse qu’un pion de votre camp protège et qu’aucun pion adverse ne peut plus attaquer. Pour un cavalier, c’est la place idéale. Il vaut souvent la peine d’investir de nombreux coups pour y amener un cavalier, et d’échanger auparavant une pièce adverse qui pourrait contrôler la même case.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | Tiré de la variante Svechnikov : le cavalier en d5 et le pion arriéré d6 marquent la partie.

## Tours et colonnes ouvertes {colonne ouverte; colonne semi-ouverte; septième rangée}

Les tours ont besoin de colonnes ouvertes, de colonnes sans pions. Une colonne *semi-ouverte* n’a que des pions adverses ; la tour y attaque un pion. Depuis une colonne ouverte, les tours pénètrent souvent sur la septième rangée, où elles attaquent des pions et enferment le roi adverse sur la dernière rangée. Deux tours sur la septième, les *cochons*, comme on dit dans le jargon des échecs, décident souvent la partie.

S’il n’y a pas de colonne ouverte, on en crée une, le plus souvent par un levier de pions. Et si une colonne ouverte appartient aux deux camps, elle revient à celui qui y double le premier ses tours ou contrôle les cases d’entrée.

## La prophylaxie {prophylaxie}

Nimzowitsch l’appelait *prophylaxie* : empêcher les plans de l’adversaire avant qu’il puisse les exécuter. Le champion du monde Tigran Petrossian en fit tout un style, et Anatoli Karpov en fut lui aussi un maître. La question de base est : que ferait mon adversaire si c’était à lui de jouer maintenant ? Souvent, le meilleur coup est celui qui contrecarre ce plan au lieu de poursuivre le sien.

Un petit exemple est la case de fuite h3, qui prévient un mat du couloir et interdit en même temps la case g4 aux pièces adverses. Un grand exemple est un cavalier qui fait un long détour pour occuper une case par laquelle l’adversaire percerait sinon.

## La pièce la plus mal placée {pièce la plus mal placée}

Quand ni attaque ni combinaison ne sont en vue, une question simple aide : laquelle de mes pièces est la plus mal placée ? Un fou derrière ses propres pions, un cavalier au bord, une tour qui ne participe pas encore au jeu. On amène cette pièce sur une meilleure case, et souvent le plan des coups suivants en découle.

Posez-vous la même question pour l’adversaire : laquelle de ses pièces est faible, et comment l’empêcher de s’améliorer ? Beaucoup de grands maîtres gagnent leurs parties non par des sacrifices spectaculaires, mais en améliorant leurs pièces coup après coup, jusqu’à ce que l’adversaire n’ait plus de bon coup.

## Les échanges et le plan {échanges; plan; principe des deux faiblesses}

Qui a plus de matériel doit échanger des pièces, mais pas des pions : plus l’échiquier se vide, plus l’avantage pèse. Qui est désavantagé évite les échanges et cherche les complications. Échangez vos mauvaises pièces contre les bonnes de l’adversaire, et échangez les pièces qui défendent ses faiblesses. Gardez celles qui attaquent.

Chaque coup doit servir un plan : créer une faiblesse et l’attaquer, ouvrir une colonne, améliorer vos propres pièces. La question « Quelle est ma plus mauvaise pièce ? » mène souvent au meilleur coup. Un plan naît de la position : où sont les faiblesses ? De quelles cases ai-je besoin ? Où mes pièces ont-elles leur place ?

Une seule faiblesse peut souvent être défendue. Le *principe des deux faiblesses* dit : qui crée une seconde faiblesse sur l’autre aile surcharge la défense, car les pièces adverses ne peuvent pas être à deux endroits à la fois. Il s’y rattache un principe rendu célèbre par l’entraîneur Mikhaïl Chérechevski dans son livre sur la stratégie des finales : ne vous pressez pas ! Qui a l’avantage améliore tranquillement sa position avant de porter le coup décisif et ne laisse à l’adversaire aucune chance de contre-jeu.

> Un mot attribué à Nimzowitsch dit : la menace est plus forte que son exécution. Une menace lie l’adversaire ; une menace exécutée le libère.

## Le sacrifice de qualité {sacrifice de qualité}

Donner une tour pour un fou ou un cavalier s’appelle un *sacrifice de qualité*. Sur le plan tactique, on le joue pour ouvrir une attaque ou dénuder le roi. Mais il existe aussi le sacrifice de qualité positionnel : on donne la qualité parce que la pièce mineure sera ensuite plus forte que la tour, par exemple un cavalier sur un avant-poste inattaquable, ou parce que la structure de pions adverse est détruite.

Tigran Petrossian fut un maître de cet art. Au tournoi des candidats de Zurich 1953, contre Samuel Reshevsky, il offrit la qualité par 25…Te6 pour amener son cavalier en d5 et bloquer les pions centraux blancs. Depuis, ce coup est un modèle de sacrifice qui n’apporte pas une attaque, mais une meilleure position.

## Du milieu de partie à la finale {simplification}

Beaucoup de parties se décident dans la transition vers la finale. Avant d’échanger, représentez-vous la finale qui en résulte : le roi est-il actif ? Y a-t-il un pion passé éloigné ? Le fou est-il bon ou mauvais ? Un pion de plus gagne presque toujours une finale de pions, souvent pas une finale de tours, et rarement une finale avec des fous de couleurs opposées.

Qui a un avantage simplifie vers une finale qu’il connaît à coup sûr. C’est pourquoi l’étude des finales paie même pour les joueurs qui préfèrent attaquer : qui sait quelles finales sont gagnées sait aussi quels échanges viser au milieu de partie. Plus de détails dans l’*Abécédaire des finales*.
`,
};
