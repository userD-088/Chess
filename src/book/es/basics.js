export default {
  title: 'Los fundamentos del ajedrez',
  subtitle: 'Tablero · Piezas · Reglas · Notación',
  short: 'Fundamentos',
  preface: `
# Prefacio

Este libro explica el ajedrez desde el principio: el tablero y las piezas, las jugadas especiales, el jaque, el mate y las tablas, la notación y cómo comportarse ante el tablero en un torneo. Para consultar rápido una regla, toma el librito de reglas que está al lado; para aprender más, toma *Táctica y estrategia*.

Para pasar página, haz clic en la página derecha o izquierda, o usa las teclas de flecha. La rueda del ratón acerca el libro y lo vuelve a alejar. Un clic en una entrada del índice o del índice analítico abre su página; Inicio lleva al índice y Fin al índice analítico. La cinta roja guarda tu página.
`,
  text: `
# El juego

El ajedrez es un juego para dos jugadores que mueven por turnos. La suerte no interviene: gana quien planifica mejor y calcula con más precisión. Precisamente por eso fascina a la gente desde hace mucho más de mil años.

## Tablero y casillas {tablero; casilla; columna; fila; diagonal}

Se juega en un tablero de 64 casillas, claras y oscuras alternativamente. Se coloca de modo que cada jugador tenga una casilla clara en la esquina más cercana a su derecha. De ahí la regla «blanca a la derecha».

Las líneas verticales se llaman *columnas* y se designan con las letras de la a a la h; las horizontales se llaman *filas* y se numeran del 1 al 8, contando desde el lado de las blancas. Así cada casilla tiene su propio nombre: e4 está en la columna e y en la cuarta fila. Las líneas oblicuas de casillas del mismo color se llaman *diagonales*.

## La posición inicial {posición inicial}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | La posición inicial. Abajo a la derecha hay una casilla clara.

Al principio las piezas blancas están en la primera fila, con los ocho peones blancos delante, en la segunda. Las negras se colocan como en un espejo en la octava y la séptima fila. De fuera hacia dentro van la torre, el caballo y el alfil, con la dama y el rey en el centro. La dama se coloca en su color: la dama blanca en la casilla clara d1 y la negra en la casilla oscura d8.

## El objetivo {objetivo del juego; captura}

Las blancas mueven primero y después los jugadores se turnan, haciendo una sola jugada cada vez. Ninguna pieza puede ir a una casilla ocupada por una pieza de su bando. Si va a una casilla ocupada por una pieza enemiga, esa pieza queda *capturada* y sale del tablero.

El objetivo es dar jaque mate al rey enemigo: atacarlo de forma que ya no pueda escapar del ataque de ningún modo. El rey nunca llega a ser capturado, porque la partida termina antes. Una partida también puede decidirse por abandono o por falta de tiempo, o terminar sin vencedor, en *tablas*.

# Las piezas {movimiento de las piezas}

Cada pieza tiene su propia forma de moverse. Salvo el caballo, ninguna pieza puede saltar por encima de otras: su camino termina delante de una pieza de su bando o sobre una pieza enemiga, a la que captura.

## El rey {rey}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | El rey en d4 alcanza ocho casillas.

El rey se mueve una casilla en cualquier dirección. Pero nunca puede ir a una casilla atacada por una pieza enemiga, porque no puede ponerse en jaque a sí mismo. Por eso los dos reyes nunca pueden estar uno al lado del otro. Una vez por partida puede enrocar junto con una torre; el capítulo siguiente explica cómo.

## La dama {dama}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | La dama en d4 controla 27 casillas.

La dama es la pieza más fuerte. Se mueve en línea recta (en horizontal, en vertical o en diagonal) todas las casillas que quiera, siempre que el camino esté libre. Precisamente porque puede tanto, no debe salir demasiado pronto: si no, las piezas menores la persiguen y ganan tiempo.

## La torre {torre}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | La torre en d4 alcanza 14 casillas.

La torre se mueve en horizontal o en vertical todas las casillas que quiera. Muestra toda su fuerza en las columnas abiertas y en la séptima fila; en el final suele ser la pieza más importante.

## El alfil {alfil}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | El alfil en d4 alcanza 13 casillas, todas del mismo color.

El alfil se mueve en diagonal todas las casillas que quiera. Por eso siempre se queda en el color en el que empieza: cada jugador tiene un alfil de casillas claras y otro de casillas oscuras.

## El caballo {caballo}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | El caballo en d4 alcanza ocho casillas.

El caballo se mueve en forma de L: dos casillas en línea recta y una hacia el lado. Es la única pieza que salta por encima de otras, y en cada jugada cambia el color de su casilla. En el borde pierde gran parte de su fuerza; por eso se dice que un caballo en el borde es un caballo pobre.

## El peón {peón}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | El peón de d2 puede avanzar una o dos casillas; el de e5 puede ir a e6 o capturar en d6 o en f6.

El peón avanza una casilla en línea recta, nunca hacia atrás. Desde su casilla inicial puede avanzar también dos casillas de una vez. Pero captura de otra forma de como se mueve: en diagonal hacia delante, en una de las dos casillas vecinas. Si hay una pieza justo delante de él, queda bloqueado.

Qué ocurre cuando un peón llega a la última fila, y cómo captura al paso, lo explica el capítulo siguiente.

## El valor de las piezas {valor de las piezas; material; calidad}

Para los cambios se calcula, aproximadamente, en peones:

| Pieza | Valor |
| Peón | 1 |
| Caballo | 3 |
| Alfil | 3 |
| Torre | 5 |
| Dama | 9 |
| Rey | incalculable |

Ganar una torre por un alfil o un caballo se llama ganar *la calidad*. Las cifras solo son una orientación: una pieza activa puede valer mucho más que una encerrada.

## Las piezas en equipo {batería; coordinación}

Una pieza sola rara vez consigue mucho; las piezas se vuelven fuertes juntas. Cuando la dama y un alfil están uno detrás del otro en una diagonal, o dos torres en una columna, se habla de una *batería*: la pieza de atrás refuerza a la de delante, y juntas atacan dos veces la misma casilla. Así, la dama y el alfil apuntan juntos a h7, o dos torres dobladas penetran por una columna abierta.

También en la defensa cuenta la coordinación: las piezas que se protegen entre sí son difíciles de atacar, mientras que una pieza sin protección es un blanco fácil. De ahí la regla práctica: toda pieza debe estar protegida o tener una tarea.

# Jugadas especiales

Tres reglas completan el movimiento de las piezas: el enroque, la captura al paso y la coronación.

## El enroque {enroque; enroque corto; enroque largo}

Una vez por partida, el rey y una torre pueden moverse juntos: el rey avanza dos casillas hacia la torre, y la torre salta a la casilla que el rey acaba de cruzar. Tras el *enroque corto* (0-0), el rey blanco queda en g1 y la torre en f1; tras el *enroque largo* (0-0-0), el rey queda en c1 y la torre en d1. Lo mismo vale para las negras en la octava fila.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Después del enroque corto.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Después del enroque largo.

El enroque solo está permitido si

- ni el rey ni la torre en cuestión se han movido todavía,
- todas las casillas entre el rey y la torre están vacías,
- el rey no está en jaque,
- el rey no cruza ni ocupa una casilla atacada por una pieza enemiga.

La torre, en cambio, sí puede estar atacada, y en el enroque largo también puede cruzar una casilla atacada. En Marble Chess se enroca moviendo el rey dos casillas o directamente sobre la torre.

> En el Chess960 el rey y las torres empiezan en otras casillas. Pero después de enrocar quedan exactamente como en el ajedrez clásico: el rey en g1 y la torre en f1, o el rey en c1 y la torre en d1.

## La captura al paso {captura al paso}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Las negras acaban de jugar d7-d5. Las blancas pueden jugar exd6 a.p. y retirar del tablero el peón de d5.

Si un peón avanza dos casillas desde su casilla inicial y queda justo al lado de un peón enemigo, ese peón puede capturarlo como si solo hubiera avanzado una casilla. Solo se permite en la jugada inmediatamente siguiente; después, el derecho caduca. En la notación se añade a menudo «a.p.» (al paso), o «e.p.», del francés *en passant*.

## La coronación {coronación; subpromoción}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | El peón va a e8 y se convierte en dama: e8=D.

Cuando un peón llega a la última fila, en la misma jugada se transforma en una dama, una torre, un alfil o un caballo de su color. El jugador elige libremente, sean cuales sean las piezas que queden en el tablero. Normalmente se elige una dama. Una *subpromoción* a caballo o a torre puede ser necesaria para evitar el ahogado o para ganar enseguida con jaque. En Marble Chess las cuatro piezas para elegir flotan sobre el peón.

# Jaque, mate y tablas

## El jaque {jaque}

Cuando una pieza ataca al rey enemigo, ese rey está *en jaque*. El jaque debe responderse de inmediato, de una de tres maneras:

- el rey va a una casilla segura,
- se captura la pieza que da jaque,
- se interpone una pieza (esto no sirve contra caballos y peones).

No está permitida una jugada que deje o ponga en jaque al propio rey.

## El jaque mate {jaque mate; mate del loco}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | El mate del loco: la dama de h4 da mate al rey blanco.

Si un jaque no puede responderse de ninguna de esas maneras, el rey recibe *jaque mate* y la partida está perdida. El mate más corto posible es el mate del loco, tras solo dos jugadas: 1.f3 e5 2.g4 Dh4#.

## El ahogado {ahogado}

@ k7/8/1Q6/8/8/8/8/7K | | | Les toca a las negras, no están en jaque y no pueden mover: ahogado.

Si el jugador al que le toca no tiene ninguna jugada legal pero no está en jaque, el rey está *ahogado*. La partida termina en tablas de inmediato, aunque el rival tuviera una gran ventaja. Así que cuidado, sobre todo en el final con mucho material.

## Las tablas {tablas; triple repetición; regla de los cincuenta movimientos; material insuficiente}

Una partida termina en tablas cuando

- ambos jugadores acuerdan las tablas,
- el jugador al que le toca está ahogado,
- la misma posición se produce por tercera vez con el mismo jugador al turno (triple repetición),
- ningún bando ha movido un peón ni capturado nada en sus últimas cincuenta jugadas (regla de los cincuenta movimientos),
- ningún bando puede ya dar mate, como con rey contra rey, o rey y alfil o caballo contra rey (material insuficiente).

En los torneos, la repetición o la regla de los cincuenta movimientos hay que reclamarlas al árbitro; Marble Chess detecta estos casos por sí mismo y termina la partida.

## Sin tiempo {pérdida por tiempo; tiempo de reflexión}

Cuando se juega con reloj, pierde quien agota primero su tiempo. Hay una excepción: si el rival ya no puede dar mate con ninguna serie de jugadas con las piezas que le quedan, la partida es tablas.

## Un pequeño test

Dos posiciones para resolver tú mismo. «Resolver» coloca el problema en el tablero; después aparece también en tu entrenamiento.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | Las blancas dan mate en una.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | Las blancas dan mate. ¡Cuidado con el ahogado!

# La notación {notación}

La notación permite anotar las partidas, reproducirlas y transmitirlas. Hoy se usa en todas partes la *notación algebraica*.

## Piezas y casillas {notación algebraica}

Una jugada se describe por la pieza y la casilla a la que va, por ejemplo Cf3: un caballo va a f3. Las piezas se abrevian con mayúsculas; las jugadas de peón no llevan letra, así que «e4» significa que un peón va a e4.

| Pieza | Español | Inglés |
| Rey | R | K |
| Dama | D | Q |
| Torre | T | R |
| Alfil | A | B |
| Caballo | C | N |

## Los signos {signos de notación}

- **x** captura, como en Axf7. Un peón que captura indica su columna: exd5
- **+** da jaque, como en Dh5+
- **#** da mate, como en Dxf7#
- **0-0** y **0-0-0** son el enroque corto y el largo
- **e8=D** corona en dama
- **a.p.** significa al paso

Si dos piezas del mismo tipo pueden ir a la misma casilla, se añade la columna o la fila de salida: Cbd2 significa que el caballo de la columna b va a d2; T1e2, que la torre de la primera fila va a e2.

## Los signos de evaluación {signos de evaluación}

Los comentaristas valoran las jugadas con signos de puntuación:

| Signo | Significado |
| ! | buena jugada |
| !! | jugada brillante |
| ? | error |
| ?? | error grave |
| !? | jugada interesante |
| ?! | jugada dudosa |

El análisis de Marble Chess marca las imprecisiones con ?!, los errores con ? y los errores graves con ??.

## Leer una partida {planilla; mate del pastor}

Las jugadas se numeran por parejas, primero la de las blancas y luego la de las negras. Un ejemplo famoso es el mate del pastor, en el que han caído muchos principiantes:

1.e4 e5 2.Ac4 Cc6 3.Dh5 Cf6?? 4.Dxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | Tras 4.Dxf7# el rey no puede tomar la dama, porque la protege el alfil de c4.

Ante el tablero, ambos jugadores anotan la partida en una *planilla*, igual que la pluma de Marble Chess escribe cada jugada en la hoja que está junto al tablero.

## PGN y FEN {PGN; FEN}

En el ordenador las partidas suelen guardarse en *PGN* (Portable Game Notation): primero unas líneas de cabecera como \`[White "Morphy"]\` y \`[Result "1-0"]\`, y después las jugadas. Una posición suelta se describe con la *FEN* (Forsyth-Edwards Notation) en una sola línea, por ejemplo la posición inicial:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

En el archivo de Marble Chess puedes importar partidas en PGN y copiar cualquier partida como PGN; en el editor de posiciones introduces una FEN.

# Ante el tablero

Quien juega en un club o en un torneo se encuentra con algunas reglas y costumbres que van más allá del movimiento de las piezas.

## Pieza tocada {pieza tocada; j’adoube}

Si te toca mover y tocas a propósito una de tus piezas, tienes que moverla; si tocas una pieza enemiga, tienes que capturarla si puedes. Una pieza que has soltado se queda donde está. Si solo quieres centrar una pieza, dilo antes: «compongo», o en francés, *j’adoube*.

## El reloj de ajedrez {reloj de ajedrez; incremento; blitz; partida rápida}

En los torneos cada jugador tiene su propio tiempo de reflexión. Tras tu jugada pulsas el reloj con la misma mano, y así empieza a correr el tiempo de tu rival. Con *incremento*, por ejemplo «15+10», se suman segundos extra tras cada jugada. Las partidas se dividen en bala (menos de tres minutos), blitz (hasta diez minutos), rápidas (menos de una hora) y clásicas, que pueden durar varias horas.

## Juego limpio {etiqueta; oferta de tablas; abandono}

- Antes y después de la partida, los jugadores se dan la mano.
- Durante la partida no se habla con el rival ni se le molesta.
- Están prohibidas las ayudas como libros, apuntes u ordenadores.
- Las tablas se ofrecen después de hacer la jugada y antes de pulsar el reloj.
- Para abandonar, se dice o se tumba el propio rey.
- Una jugada ilegal se deshace; en los torneos cuesta tiempo, y la segunda pierde la partida.

# Aprender a jugar bien

Quien conoce las reglas sabe jugar al ajedrez; jugar bien es otra cosa. Este capítulo te da algunas indicaciones que ayudan desde el primer día.

## Las tres fases de la partida {fases de la partida}

Una partida tiene tres etapas que se funden entre sí. En la *apertura* ambos bandos ponen en juego sus piezas, ponen a salvo el rey y luchan por el centro. En el *medio juego* la mayoría de las piezas siguen en el tablero; aquí deciden los planes, los ataques y las combinaciones. En el *final* quedan pocas piezas, el rey se convierte en una pieza de combate y los peones corren hacia la coronación. *Léxico de aperturas*, *Táctica y estrategia* y *Manual de finales* dedican cada uno un libro a una de estas etapas.

## Principios de apertura {principios de apertura; desarrollo}

- Ocupa o controla el centro con peones, por ejemplo con e4 o d4.
- Desarrolla los caballos y los alfiles, normalmente primero los caballos.
- Si es posible, no muevas dos veces la misma pieza en la apertura.
- No saques la dama demasiado pronto, o las piezas menores la perseguirán y perderás tiempo.
- Enroca pronto, para que tu rey esté a salvo y las torres queden conectadas.
- Coloca las torres en columnas abiertas o semiabiertas.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Partida italiana tras 5.d4: las piezas menores están desarrolladas y las blancas levantan un centro de peones con c3 y d4.

## Cómo evitar el mate del pastor {mate del pastor}

Muchos principiantes caen en el mate del pastor, en el que la dama y el alfil apuntan juntos a f7. La defensa es sencilla en cuanto se ve la amenaza: tras 1.e4 e5 2.Ac4 Cc6 3.Dh5, 3…g6 tapa la diagonal hacia f7 y al mismo tiempo ataca a la dama. Sería un error 3…Cf6?? por 4.Dxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | Tras 3…g6 la dama debe moverse; tras 4.Df3, 4…Cf6 cubre f7.

## Cómo encontrar una jugada {método de pensamiento; jugadas candidatas}

Antes de cada jugada compensa un vistazo rápido según una rutina fija:

- ¿Qué quiere mi rival con su última jugada? ¿Qué ataca, qué puede capturar, dónde puede dar jaque?
- ¿Qué jaques, capturas y amenazas tengo yo?
- ¿Qué dos o tres jugadas son opciones serias? Compara estas *jugadas candidatas* en lugar de enamorarte de la primera.
- Antes de mover: ¿deja mi jugada algo sin protección, o permite a mi rival un jaque, una horquilla, una captura?

## Contar atacantes y defensores {atacantes y defensores}

Antes de capturar, o antes de dejar una pieza donde está, cuenta: ¿cuántas veces está atacada la casilla y cuántas veces está defendida? Si una pieza está atacada más veces de las que está defendida, normalmente se puede ganar; si está defendida tantas veces como está atacada, capturar solo lleva a una serie de cambios.

Pero contar no basta, porque también cuentan los valores. Una torre defendida dos veces está perdida igualmente si la ataca un peón. Y en una serie de capturas en una casilla, la pieza más barata va primero: quien empieza con la dama a menudo la pierde contra una pieza más barata.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | Tras 5.d4 el peón de e5 está atacado dos veces, por el peón y el caballo, y defendido solo una; además, el peón de d4 ataca al alfil. Las negras resuelven ambos problemas con 5…exd4.

## Errores típicos de principiante {errores de principiante; pieza colgada}

- Dejar piezas *colgadas*: una pieza atacada que no está protegida se pierde.
- Atacar demasiado pronto con la dama y olvidar el desarrollo.
- Dejar el propio rey en el centro cuando se abren las líneas.
- Pensar solo en los propios planes y pasar por alto las amenazas del rival.
- Ahogar con una gran ventaja material: asegúrate de que el rey enemigo todavía tenga una jugada.
- Jugar demasiado rápido aunque quede tiempo de sobra en el reloj.

## Cuándo cambiar {cambios}

Un cambio nunca es neutral, aunque los dos bandos entreguen lo mismo. Algunas reglas prácticas ayudan a decidir:

- Quien tiene más material cambia piezas con gusto: con menos piezas en el tablero, la ventaja pesa más.
- Quien es atacado cambia las piezas atacantes; quien ataca evita los cambios.
- No cambies una pieza buena por una mala del rival, como un caballo activo por un alfil encerrado detrás de sus propios peones.
- Cambia de modo que después estés mejor, no solo para simplificar la posición.

Antes de cada captura vale la pena contar: ¿cuántas veces está atacada la casilla, cuántas defendida, y cuánto vale cada pieza implicada?

## Administrar el tiempo {gestión del tiempo; apuro de tiempo}

Con reloj, el tiempo de reflexión forma parte de la partida tanto como las piezas. Quien piensa mucho en la apertura sobre jugadas conocidas cae más tarde en *apuro de tiempo* y tiene que jugar deprisa en la fase más difícil; es entonces cuando se cometen la mayoría de los errores. Tómate tu tiempo en los momentos importantes: cuando el rival amenaza algo nuevo, cuando un cambio transforma la posición o cuando eliges un plan. Las jugadas sencillas, como recapturar tras un cambio, se hacen con rapidez.

Una partida perdida por tiempo está tan perdida como una en la que te dan mate. Por eso mira el reloj con regularidad, y acostúmbrate a mantener la calma en los momentos apurados jugando partidas con incremento.

## Los primeros finales {mates básicos}

Muchas partidas se deciden en el final, y unos pocos conocimientos ya aportan allí muchos medios puntos y puntos enteros. Aprende primero los mates básicos: el mate de dama y el mate de torre. Quien los domina con seguridad ya no regala ninguna victoria cuando al rival solo le queda el rey. Después vienen rey y peón contra rey, con la oposición y la regla del cuadrado.

El *Manual de finales* explica todas estas posiciones. Bajo muchos diagramas puedes jugar la posición contra el ordenador hasta dominarla con los ojos cerrados.

## Refranes del ajedrez {refranes de ajedrez}

Muchas reglas prácticas han llegado hasta nosotros como refranes. Como todas las reglas del ajedrez, tienen excepciones, pero aciertan muchas más veces de las que fallan.

| Refrán | Qué significa |
| Caballo en el borde, caballo débil. | En el borde un caballo controla como mucho la mitad de casillas que en el centro. |
| Si ves una buena jugada, busca una mejor. | No juegues enseguida la primera buena idea; compárala con otras. |
| Las torres van detrás de los peones pasados. | Desde atrás, una torre empuja a su propio peón o frena al del rival. |
| La amenaza es más fuerte que su ejecución. | Una amenaza ata al rival; ejecutada, a menudo solo es un cambio. |
| Cada jugada de peón crea una debilidad. | Los peones nunca retroceden; las casillas que dejan atrás siguen débiles. |
| Los peones son el alma del ajedrez. | La estructura de peones decide dónde deben ir las piezas. |

El refrán de la mejor jugada se atribuye a Emanuel Lasker, el de la amenaza a Aron Nimzowitsch o a Savielly Tartakower, la regla de las torres a Siegbert Tarrasch y el alma del ajedrez a Philidor.

## Cómo mejorar {entrenamiento}

Se mejora más deprisa resolviendo con regularidad ejercicios de táctica, porque la mayoría de las partidas entre aficionados se deciden por un error táctico. Igual de importante es repasar las propias partidas: ¿dónde pasé algo por alto, dónde habría sido posible un plan mejor? El análisis de Marble Chess te muestra los momentos más importantes, y el *Entrenamiento* contiene posiciones de tus propias partidas.

Juega partidas largas en lugar de solo blitz, aprende los mates básicos y los finales más importantes, y reproduce las partidas de maestros de *Partidas inmortales*. Se aprende muchísimo intentando adivinar antes de cada jugada lo que jugó el maestro.
`,
};
