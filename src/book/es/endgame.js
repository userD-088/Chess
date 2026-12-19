export default {
  title: 'Manual de finales',
  subtitle: 'Mates básicos · Peones · Torres',
  short: 'Finales',
  preface: `
# Prefacio

El final muestra cuánto vale una ventaja. Este manual explica las posiciones y reglas que todo ajedrecista debería conocer: cómo dar mate con la dama o con la torre, cuándo un peón puede coronar por sí solo, en qué consiste la oposición y cómo ganar o defender los finales de torres. Después vienen los finales de piezas menores, la dama contra la torre, las fortalezas en las que el bando débil se salva y estudios famosos, las obras de arte del final.

Debajo de algunos diagramas encontrarás *Jugar la posición contra el ordenador*. La posición se coloca en el tablero y la juegas contra el rival más fuerte del ordenador, que se defiende con tenacidad y ataca con precisión. Estas partidas de práctica no cuentan en tus estadísticas.
`,
  text: `
# El rey en el final {final}

Una vez cambiadas las damas y la mayoría de las piezas, empieza el final. Ahora rigen otras leyes que en el medio juego:

- El rey se convierte en una pieza de combate. Llévalo al centro y hacia los peones.
- Los peones pasados deben avanzar: un peón que ningún peón rival puede ya detener vale a menudo tanto como una pieza.
- Quien tiene más material cambia piezas, no peones; quien tiene menos cambia peones.
- El ahogado es el último recurso del bando débil. Quien va ganando vigila las casillas de escape del rey rival.
- No te apresures: en el final se escapan pocas cosas. Quien tiene ventaja mejora primero el rey y las piezas antes de buscar la decisión.

Una idea vuelve una y otra vez en el final: el *zugzwang*. Así se llama una posición en la que el bando al que le toca jugar preferiría no mover en absoluto, porque cualquier jugada empeora su posición. En el medio juego el zugzwang es raro; en los finales con pocas piezas decide partidas enteras.

# Los mates básicos {mates básicos}

Rey y dama o rey y torre dan siempre mate a un rey solo, pero solo en el borde del tablero. El arte consiste en llevarlo hasta allí.

## El mate de dama {mate de dama}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Juegan las blancas y dan mate en diez jugadas como máximo.

La dama encierra al rey: se coloca a un salto de caballo de él y lo sigue, de modo que su jaula se reduce con cada jugada. En cuanto está en el borde, tu propio rey se acerca hasta que la dama puede dar mate, protegida por el rey o en la fila del borde.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Mate en el borde.
@s k7/8/1Q6/8/8/8/8/K7 | | | Cuidado: si juegan las negras, es ahogado.

Cuando al rey solo le quedan una o dos casillas, amenaza el ahogado. Déjale siempre una jugada hasta que haya llegado tu propio rey.

## El mate de torre {mate de torre}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Juegan las blancas: la torre corta, el rey empuja.

La torre sola solo puede cortar al rey, no hacerlo retroceder; eso lo hace tu propio rey. Se coloca frente al rey rival con una casilla de por medio, y la torre da jaque: el rey tiene que retroceder una fila. Si justo entonces no tiene jugada, la torre hace una jugada de espera. En el borde, el jaque en la fila del borde es mate. Con juego exacto hacen falta como máximo 16 jugadas.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Mate de torre: la torre controla la octava fila, el rey las casillas de escape.

## Los dos alfiles {pareja de alfiles; dos caballos}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Mate con los dos alfiles.

También dos alfiles dan mate junto con el rey: uno al lado del otro forman un muro que el rey rival no puede cruzar, y con cada jugada empujan ese muro un poco más. El mate solo se consigue en una esquina y requiere como máximo 19 jugadas con juego exacto.

Dos caballos solos, en cambio, no pueden forzar el mate: el rey que se defiende siempre escapa, o queda ahogado. Curiosamente esto cambia cuando el defensor aún tiene un peón, porque entonces tiene jugadas y ya no puede quedar ahogado. El compositor de estudios ruso Alexéi Troitski examinó a principios del siglo XX hasta dónde puede haber avanzado ese peón; su límite se llama *línea de Troitski*.

## Alfil y caballo {alfil y caballo; maniobra en W}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Juegan las blancas y ganan, pero solo en una esquina de casillas blancas. Puede llevar hasta 33 jugadas.

El más difícil de los mates básicos: rey, alfil y caballo solo dan mate en una esquina del color que controla el alfil. Primero se empuja al rey hacia el borde. Si huye a la esquina equivocada, hay que llevarlo a lo largo del borde hasta la correcta. Para ello existe una secuencia en la que el caballo dibuja una W sobre el tablero: la *maniobra en W*.

Quien ha ganado alguna vez este final contra un buen defensor entiende cómo deben colaborar rey, alfil y caballo. Rara vez se da en la práctica de torneo y, sin embargo, hasta grandes maestros lo han echado a perder. La regla de los cincuenta movimientos es aquí un auténtico rival.

! play

# Los finales de peones {final de peones}

Cuando solo quedan los reyes y peones, a menudo decide un único tiempo. Los finales de peones se pueden calcular con más precisión que cualquier otra fase de la partida, y quien los domina sabe en cada simplificación si gana. Aquí casi siempre basta un peón de más.

## La regla del cuadrado {regla del cuadrado; peón pasado}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Juegan las blancas: el rey está fuera del cuadrado, el peón corona.

¿Puede un rey alcanzar todavía a un peón pasado? Imagina un cuadrado uno de cuyos lados va del peón a su casilla de coronación. Si el rey puede entrar en ese cuadrado con su jugada, alcanza al peón; si no, el peón corona. Si le toca jugar al bando del peón, el rey ya tiene que estar dentro. Un peón en su casilla inicial cuenta, por el doble paso, como si estuviera una casilla más adelante.

En el diagrama el cuadrado va de a4 a e8. Si jugaran las negras, el rey entraría con Re5; si juegan las blancas, ya es tarde.

! play

## La oposición {oposición; casilla clave; oposición a distancia}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Juegan las blancas y ganan con Rd6 o Rf6.

Cuando los reyes están frente a frente en una columna con una casilla entre ellos, el que *no* tiene que jugar tiene la *oposición*: el otro debe apartarse y ceder el paso.

Con rey y peón contra rey gana el bando cuyo rey se coloca delante del peón. Las casillas decisivas, las *casillas clave*, están dos filas por delante del peón; cuando el peón está en la quinta o la sexta fila, también cuentan las casillas que tiene justo delante. Si el rey alcanza una de ellas, la partida está ganada. En el diagrama ya está en una: tras 1.Rd6 Rd8 2.e6 Re8 3.e7 Rf7 4.Rd7 el peón corona.

! play

Cuando los reyes están en una columna con tres o cinco casillas entre ellos, se habla de *oposición a distancia*. También ella pertenece al bando al que no le toca jugar, y quien la tiene puede convertirla en oposición cercana con cada paso. También existe la oposición diagonal. Todas las formas tienen algo en común: la distancia es impar y le toca jugar al otro bando.

## Zugzwang y triangulación {zugzwang; triangulación; zugzwang mutuo}

En algunas posiciones pierde quien tiene que jugar, sea cual sea el bando: un *zugzwang mutuo*. Quien tiene la elección intenta entonces pasarle el turno al rival. Un peón que todavía puede avanzar una casilla es para ello un valioso *tiempo de reserva*.

Si ya no quedan jugadas de peón, a menudo ayuda la *triangulación*: tu rey recorre un triángulo en tres jugadas y vuelve a la misma casilla, mientras que el rey rival, con casillas más limitadas, necesita solo dos jugadas para el mismo regreso o no puede apartarse en absoluto. Tras el triángulo se ha repetido la misma posición, pero ahora le toca jugar al rival.

## El peón pasado alejado {peón pasado alejado}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | Las blancas tienen un peón pasado alejado y ganan.

Un peón pasado alejado de los demás peones suele ser decisivo en un final de peones. El rey rival tiene que detenerlo y con ello se aleja de sus propios peones. Mientras tanto, el rey del bando fuerte marcha al otro flanco y hace limpieza allí. A menudo incluso se sacrifica el peón pasado alejado solo para atraer lejos al rey rival.

En el diagrama las blancas avanzan el peón a. El rey negro lo alcanza, pero queda en la esquina, mientras el rey blanco toma los peones de g7 y h7 y corona él mismo un peón.

! play

## La ruptura {ruptura}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Juegan las blancas y rompen: 1.b6!

Tres peones contra tres en columnas vecinas y ambos reyes lejos: gana el bando cuyos peones ya han llegado a la quinta fila, con una *ruptura*. Tras 1.b6! las negras capturan con uno de los dos peones. A 1…axb6 sigue 2.c6! bxc6 3.a6, a 1…cxb6 sigue 2.a6! bxa6 3.c6, y en ambos casos un peón blanco llega a la casilla de coronación antes de que llegue el rey negro.

! play

## El peón de torre {peón de torre}

@ k7/8/K7/P7/8/8/8/8 | | | Tablas: el rey negro no sale de la esquina.

Con un peón en la columna a o h estas reglas ya no sirven: si el rey defensor llega a la esquina delante del peón, no se le puede expulsar sin ahogarlo. El final es tablas. Basta incluso con que el rey defensor controle las casillas delante del peón, por ejemplo en c7 o c8 contra un peón en a5.

## El peón pasado protegido {peón pasado protegido}

Un peón pasado defendido por un peón propio se llama *peón pasado protegido*. En un final de peones vale su peso en oro: el rey rival no puede capturarlo, porque la casilla está defendida, y aun así nunca puede alejarse mucho de él, o el peón corre a coronar. Queda atado a él como por una cadena.

Tu propio rey, en cambio, tiene las manos libres. Va al otro flanco y captura allí los peones mientras el rey rival solo puede mirar. Por eso un peón pasado protegido vale a menudo más que un peón de más en otro lugar. Quien lo tiene en contra debe atacar el peón que lo protege o crear un peón pasado propio antes de que el rey rival llegue a sus peones.

## El codazo {codazo}

En una carrera, los reyes pueden cerrarse el paso el uno al otro. Un rey que se cruza en el camino del rey enemigo, de modo que este tiene que dar un rodeo, lo aparta con un *codazo*. Como un rodeo cuesta jugadas, el codazo decide a menudo los finales de peones: el rey defensor llega una jugada tarde.

La misma idea funciona en los finales de torres, donde la torre empuja al rey enemigo hacia el lado equivocado con un jaque, y en las carreras entre dos peones pasados. Además, el camino de un rey por el tablero es a menudo sorprendentemente flexible: el estudio de Réti que sigue muestra cómo un rey puede perseguir dos objetivos a la vez por una diagonal sin perder tiempo.

## El estudio de Réti {estudio de Réti; estudio}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Juegan las blancas y hacen tablas, aunque no pueden alcanzar el peón negro.

En 1921 Richard Réti publicó un estudio que parece un truco de magia. El rey blanco está muy lejos del cuadrado del peón de h5, y el rey negro vigila el peón blanco. Pero el rey va en diagonal, y en diagonal persigue dos objetivos a la vez: 1.Rg7! h4 2.Rf6 Rb6 3.Re5! Ahora o bien alcanza el peón h, o bien apoya su propio peón: 3…h3 4.Rd6 h2 5.c7 h1D 6.c8D con tablas, y a 3…Rxc6 sigue 4.Rf4, y el rey está dentro del cuadrado.

La lección del estudio: un rey en diagonal avanza igual de rápido que en línea recta, y por el camino puede crear amenazas en dos direcciones. Aquí juegas con las blancas y tienes que encontrar las tablas.

! play

## Pequeño test

Cuatro finales de peones en los que exactamente una jugada alcanza el objetivo.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Juegan las blancas y ganan.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Juegan las blancas y ganan.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Juegan las blancas y ganan.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Juegan las blancas y hacen tablas.

# Los finales de piezas menores {final de piezas menores}

En los finales con alfiles y caballos lo que más importa es la estructura de peones: decide qué pieza es fuerte y cuál es débil. El rey es aquí todavía más importante que en los finales de torres, porque las piezas menores solas apenas pueden detener a un rey activo.

## Alfil contra caballo {alfil contra caballo}

Con peones en ambos flancos el alfil suele ser superior al caballo: pasa de un flanco al otro en una jugada, mientras que el caballo necesita para ello tres o cuatro. Un peón pasado en el borde es especialmente desagradable para el caballo, porque allí tiene pocas casillas desde las que detenerlo.

Si todos los peones están en un flanco o la posición está cerrada, el caballo pasa a ser igual o incluso más fuerte, sobre todo contra un alfil malo cuyos propios peones están fijados en su color. Por eso quien tiene el alfil coloca sus peones en el otro color, y quien tiene el caballo intenta fijar los peones rivales en el color del alfil.

## Alfiles de distinto color {alfiles de distinto color}

Si a cada bando solo le queda un alfil y corren por colores distintos, el final suele ser tablas incluso con dos peones menos. El defensor coloca el rey y el alfil en las casillas delante de los peones que controla su alfil, y ninguna pieza rival pasa. El bando fuerte tiene posibilidades de ganar sobre todo con dos peones pasados muy separados: entonces un solo alfil no puede detener a ambos y el rey no puede estar en todas partes a la vez.

## Alfiles del mismo color {alfiles del mismo color}

Cuando los dos alfiles corren por el mismo color, luchan por las mismas casillas, y un peón de más gana mucho más a menudo que con alfiles de distinto color. Un alfil ataca los peones rivales que están en su color; por eso pones tus peones en el otro color, donde el alfil rival no llega.

Con alfil y un peón contra alfil, el defensor suele hacer tablas si su rey está delante del peón en una casilla que el alfil rival no puede atacar: desde allí no hay forma de expulsarlo. Si el rey no está delante del peón, el atacante intenta desalojar al alfil rival de la diagonal desde la que detiene el peón, a menudo interponiendo su propio alfil.

## Los finales de caballos {final de caballos}

Mijaíl Botvinnik dijo que los finales de caballos son en realidad finales de peones. Lo que quería decir: como en los finales de peones, deciden la posición del rey, el tiempo y los peones pasados, y un peón de más suele ganar. Un caballo necesita muchas jugadas para cambiar de flanco, y contra un peón pasado muy avanzado a menudo está indefenso. A cambio, los caballos permiten horquillas sorprendentes que ninguna otra combinación de piezas ofrece.

## Caballo contra peones {caballo contra peón}

Un caballo detiene a un peón pasado solitario si llega a tiempo a una casilla delante de él; una vez plantado delante del peón, es difícil de desalojar. Donde más sufre es contra un peón de torre: en el borde tiene pocas casillas, y un peón en séptima fila apoyado por su rey a menudo ya no se puede detener.

Contra dos peones pasados unidos, un caballo solo suele ser impotente, y contra dos muy separados, aún más. Aquí el rey tiene que ayudar. Y al revés: contra un caballo, crea peones pasados en los dos flancos o en el borde, donde el caballo es más lento. Necesita muchas jugadas para ir de un flanco al otro, y en el final son justo esas jugadas las que le faltan.

# Los finales de torres {final de torres}

Los finales de torres son los más frecuentes de todos; aproximadamente una de cada dos partidas que llegan al final acaba en uno de ellos. Una ocurrencia atribuida a Savielly Tartakower dice que todos los finales de torres son tablas. No es exactamente así, pero aquí un peón de más a menudo no basta. Hay dos posiciones que debes conocer: una para ganar y otra para defender.

## La posición de Lucena {posición de Lucena; construir el puente}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Juegan las blancas y ganan construyendo el puente.

El rey blanco está delante de su peón en la séptima fila, su torre corta al rey negro y la torre negra retiene al rey blanco con jaques. Las blancas ganan *construyendo el puente*: 1.Td1+ Re7 2.Td4! La torre va a la cuarta fila. Ahora el rey sale, y contra los jaques laterales se interpone la torre: 2…Ta1 3.Rc7 Tc1+ 4.Rb6 Tb1+ 5.Rc6 Tc1+ 6.Rb5 Tb1+ 7.Tb4.

! play

## La posición de Philidor {posición de Philidor}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Juegan las negras y hacen tablas.

El rey defensor está delante del peón, su torre en la tercera fila vista desde él. Allí mantiene alejado al rey blanco: mientras el peón no avance, la torre espera en esa fila. Si el peón pasa a la sexta fila, la torre se va enseguida al fondo y da jaque tras jaque, porque ahora el rey blanco no encuentra refugio delante de ella. Aquí juegas con las negras.

! play

## El rey cortado {rey cortado}

Si el rey defensor no puede colocarse delante del peón, todo depende de a qué distancia está cortado. Si la torre rival está en una columna entre él y el peón, un rey cortado por una columna suele llegar todavía a tiempo. Si está cortado por dos columnas o más, un peón que ya está en la cuarta fila por regla general gana: el rey blanco lo escolta hacia delante, y al final surge la posición de Lucena.

El corte a lo largo de una fila es igual de importante. Si el rey defensor está en la quinta fila y el peón todavía en la segunda, una torre en la cuarta fila puede mantener al rey alejado del peón durante mucho tiempo.

## El lado corto y el lado largo {lado corto; lado largo}

Un peón divide el tablero en un lado corto y un lado largo. Un peón en la columna e, por ejemplo, tiene tres columnas de espacio hacia la columna h y cuatro hacia la columna a. El rey defensor debe estar en el lado corto, la torre defensora en el lado largo: solo desde gran distancia puede dar jaques laterales sin que el rey rival la ataque. Como regla práctica, entre la torre y el peón debería haber al menos tres columnas.

## Las torres, detrás de los peones pasados {regla de Tarrasch}

Una torre detrás de un peón pasado gana fuerza con cada paso del peón; una torre delante de él, cada vez menos. Esto vale tanto para tus propios peones pasados como para los del rival; por el maestro Siegbert Tarrasch se la llama *regla de Tarrasch*. Además, una torre activa que ataca y da jaques vale a menudo un peón en el final. En cambio, una torre pasiva que solo defiende un peón suele perder la partida entera.

## La torre en séptima fila {séptima fila}

Una torre que irrumpe en la séptima fila es una de las armas más fuertes del final. Allí están los peones rivales que aún no se han movido, y los ataca de lado, donde solo pueden defenderse unos a otros. Al mismo tiempo, encierra al rey rival en la última fila. Dos torres en séptima fila suelen ser decisivas: capturan los peones uno tras otro, fuerzan un jaque perpetuo o dan mate al rey encerrado.

Por eso a menudo vale la pena entregar un peón si a cambio la torre llega a la séptima fila. El defensor, por su parte, intenta asegurar la séptima fila con su torre o su rey antes de que llegue el rival.

## Torre contra peón {torre contra peón}

Una torre gana casi siempre a un peón solo si su propio rey llega a tiempo. Se complica cuando el peón ya ha avanzado mucho y su rey lo escolta mientras el propio rey está lejos. Entonces cuenta cada tiempo. Un truco útil es el empujón con el hombro: la torre da jaque y obliga al rey rival a apartarse, lejos de la casilla a la que se dirige el propio rey.

## Un peón de más {peón de más}

Con cuatro peones contra tres en el mismo flanco, un final de torres suele ser tablas si el defensor juega con precisión. Tres contra dos en un flanco también se defienden a menudo. Las posibilidades son mucho mejores si el peón de más es un peón pasado en el otro flanco. Entonces ata a la torre rival, y el propio rey penetra en la posición.

Si el peón pasado está en el borde y la propia torre delante de él, por ejemplo el peón en a6 y la torre en a8, el rival se defiende con su torre desde el lado, en la sexta fila por detrás del peón. Esta defensa lleva el nombre del compositor de estudios checo Josef Vančura, que la describió en 1924.

## Dos peones pasados unidos contra una torre {peones pasados unidos}

Dos peones pasados unidos pueden con una torre si están lo bastante avanzados y el rey enemigo está lejos. Una regla práctica: dos peones pasados unidos en sexta fila vencen a una torre por sí solos, porque en cuanto uno de ellos pisa la séptima fila, la torre solo puede detenerlo entregándose.

Más atrás suele ganar la torre: ataca los peones por detrás o por el lado y los obliga a avanzar de uno en uno hasta que llega su rey a ayudar. Con su rey delante de los peones, el defensor a menudo aguanta incluso contra peones en quinta fila. Como tantas veces en el final, decide la posición de los reyes.

# Dama y torre contra menos {dama contra peón; dama contra torre}

Algunos finales con una gran ventaja material son más difíciles de lo que parecen.

## Dama contra peón {dama contra peón}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Contra el peón d gana la dama.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Contra el peón c en la séptima fila solo son tablas.

Si un peón escoltado por su rey está en la penúltima fila, la dama gana contra un peón central o de caballo: con jaques y clavadas obliga al rey a ponerse delante del peón, y cada vez el propio rey gana una jugada para acercarse. Contra un peón de alfil o de torre esto no funciona, porque el rey defensor se va a la esquina, donde capturar el peón lo deja ahogado. Si el propio rey está lo bastante cerca, también se gana ahí.

## Dama contra torre {dama contra torre}

La dama gana contra la torre, pero es una de las tareas más difíciles del final. La torre se queda cerca de su rey, y la dama tiene que separarlos con jaques y ataques dobles. Philidor mostró ya en 1777 la posición a la que todo conduce: el rey defensor en el borde, la torre delante de él, y la dama obliga a la torre, con una jugada de espera, a separarse de su rey.

## La torre contra una pieza menor {torre contra alfil; torre contra caballo}

Una torre contra un alfil o un caballo solos suele ser tablas. Contra el alfil, el rey huye a la esquina cuyo color no controla el alfil: en la otra esquina amenaza el mate. Contra el caballo, el rey se queda en el centro si es posible, y el caballo se mantiene cerca de él; en el borde o en la esquina el caballo se atrapa con facilidad.

# Los finales de damas {final de damas}

Cuando solo quedan las damas y unos cuantos peones, importan sobre todo dos cosas: los peones pasados y la seguridad de los reyes. La dama es tan móvil que puede intervenir casi en cualquier parte; un solo peón pasado muy avanzado ya ata a la dama rival. Más importante que un peón de más suele ser qué peón pasado está más adelantado y qué rey está mejor resguardado.

## El jaque perpetuo {jaque perpetuo}

El arma más fuerte del defensor en un final de damas es el *jaque perpetuo*: la dama da jaque tras jaque, y el rey rival no encuentra refugio. Si no puede escapar de los jaques, la partida es tablas, porque tarde o temprano la posición se repite. Por eso quien tiene ventaja se ocupa primero de su rey. Unos cuantos peones propios tras los que resguardarse valen más en un final de damas que un peón de más en el tablero.

## Dama y peón contra dama {jaque cruzado}

Con dama y peón contra dama, decide la posición del rey defensor. Si está delante del peón, la partida suele ser tablas. Si está lejos, el bando fuerte tiene buenas posibilidades de ganar, pero el camino es largo: con cada paso del peón, el rey debe escapar de los jaques. Aquí ayuda el *jaque cruzado*: un jaque se tapa interponiendo la propia dama, que da jaque a su vez. Entonces la dama rival tiene que cambiarse o dejar de dar jaques.

Sorprendentemente, el rey a menudo no busca refugio junto a su propio peón, sino cerca del rey rival. Allí la dama rival apenas puede dar jaque sin permitir un jaque cruzado.

# Pequeñas fortalezas {fortaleza}

A veces el bando débil logra las tablas a pesar de tener menos material, porque el rival ya no puede penetrar en su posición. Esto se llama una *fortaleza*.

## El alfil del color equivocado {alfil del color equivocado}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | El alfil no controla la casilla de coronación h8: tablas.

Con alfil y peón de torre solo se gana si el alfil controla la casilla de coronación. Si es del otro color, el rey rival se atrinchera en la esquina y son tablas, incluso con varios peones en la misma columna de torre.

## No basta para dar mate {material insuficiente}

Rey y caballo o rey y alfil no pueden dar mate, y dos caballos tampoco pueden forzarlo. Quien cambia hacia un final así salva las tablas. Si ninguno de los dos bandos puede ya dar mate, Marble Chess termina la partida por sí solo.

# Los estudios {estudio}

Un *estudio* es una posición compuesta en la que un bando gana o hace tablas por un camino sorprendente y único. Los estudios son la forma artística del final: muestran ideas en estado puro, y quien los resuelve entrena el cálculo mejor que con cualquier otro ejercicio.

## La posición de Saavedra {posición de Saavedra; subpromoción}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Juegan las blancas y ganan.

El estudio más famoso de la historia del ajedrez nació en Glasgow en 1895. Georges Barbier había publicado la posición como tablas, pero el sacerdote español Fernando Saavedra encontró la victoria: 1.c7 Td6+ 2.Rb5 Td5+ 3.Rb4 Td4+ 4.Rb3 Td3+ 5.Rc2. Ahora el peón parece coronar, pero 5…Td4! tiende una trampa: tras 6.c8D? Tc4+! 7.Dxc4 las negras están ahogadas.

Así que las blancas coronan torre: 6.c8T!! Ahora amenaza 7.Ta8 mate, las negras tienen que jugar 6…Ta4, y tras 7.Rb3! amenazan a la vez el mate en c1 y la captura de la torre. Una *subpromoción* así a una pieza más débil rara vez se da en las partidas; en los estudios es un motivo predilecto.

! play
`,
};
