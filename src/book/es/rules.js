export default {
  title: 'Las reglas del ajedrez',
  subtitle: 'Una guía de bolsillo',
  short: 'Reglas',
  preface: `
# Prefacio

Este librito resume en pocas páginas las reglas del ajedrez tal como las establece la FIDE, la Federación Internacional de Ajedrez. Está pensado para consultas rápidas; *Los fundamentos del ajedrez* las explica a fondo, con muchos ejemplos.
`,
  text: `
# El juego {reglas del ajedrez}

## Tablero y piezas {posición inicial}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | La posición inicial.

El ajedrez se juega en un tablero de 64 casillas claras y oscuras, colocado de modo que cada jugador tenga una casilla clara en la esquina de su derecha. Cada jugador tiene 16 piezas: un rey, una dama, dos torres, dos alfiles, dos caballos y ocho peones. Al principio la dama se coloca en una casilla de su propio color.

## Por turnos {jugada}

Las blancas mueven primero; después los jugadores se turnan. Cada jugada mueve exactamente una pieza; solo el enroque mueve dos. El jugador al que le toca debe mover, aunque todas sus jugadas le perjudiquen.

## El objetivo {objetivo del juego}

El objetivo es dar jaque mate al rey contrario: está atacado y no tiene escapatoria. La partida también termina cuando un jugador abandona, cuando se le acaba el tiempo o en tablas.

# Cómo se mueven las piezas {movimiento de las piezas}

| Pieza | Movimiento |
| Rey | una casilla en cualquier dirección |
| Dama | cualquier distancia en línea recta o en diagonal |
| Torre | cualquier distancia en línea recta |
| Alfil | cualquier distancia en diagonal |
| Caballo | dos casillas en línea recta y una hacia el lado |
| Peón | una casilla hacia delante, dos en su primer movimiento |

Solo el caballo puede saltar por encima de otras piezas; todas las demás necesitan el camino libre. Una pieza captura ocupando la casilla de una pieza enemiga, que sale del tablero. El peón captura de otra forma de como se mueve: una casilla en diagonal hacia delante. No se pueden capturar las propias piezas ni el rey enemigo: a él se le da mate.

# Jugadas especiales

## El enroque {enroque}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | El rey se mueve dos casillas y la torre salta por encima de él.

Una vez por partida el rey y una torre se mueven juntos: el rey avanza dos casillas hacia la torre, y la torre pasa a la casilla que el rey ha cruzado. Solo está permitido si

- ni el rey ni esa torre se han movido todavía,
- no hay nada entre ellos,
- el rey no está en jaque y no cruza ni ocupa una casilla atacada.

## La captura al paso {captura al paso}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Las negras acaban de jugar d7-d5; las blancas capturan exd6 al paso.

Cuando un peón avanza dos casillas desde su casilla inicial y queda justo al lado de un peón enemigo, ese peón puede capturarlo en la jugada siguiente como si solo hubiera avanzado una casilla. El peón que captura ocupa la casilla saltada, y el peón capturado desaparece del tablero. Quien no aprovecha la ocasión enseguida la pierde.

## La coronación {coronación}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | Con b7-b8 el peón se convierte en dama, torre, alfil o caballo.

Cuando un peón llega a la última fila, en la misma jugada se convierte en una dama, una torre, un alfil o un caballo de su color, a elección del jugador. Por eso puede haber varias damas a la vez sobre el tablero. Casi siempre se elige la dama; elegir una pieza más débil se llama *subpromoción*.

# Jaque y mate

## El jaque {jaque}

Un rey atacado está en jaque. El jaque debe responderse de inmediato: moviendo el rey, capturando a la pieza atacante o interponiendo una pieza. Ninguna jugada puede dejar o poner en jaque al propio rey.

## El jaque mate {jaque mate}

@s f2f3 e7e5 g2g4 d8h4 | | | El mate del loco: 1.f3 e5 2.g4 Dh4#.

Si el jaque no tiene respuesta, el rey ha recibido jaque mate. La partida ha terminado y gana el jugador que dio el mate.

# Tablas {tablas; ahogado; repetición; regla de los cincuenta movimientos}

La partida es tablas cuando

- el jugador al que le toca no tiene ninguna jugada legal pero no está en jaque (*ahogado*),
- ambos jugadores acuerdan las tablas,
- la misma posición se produce por tercera vez con el mismo jugador al turno y las mismas jugadas posibles, y un jugador reclama las tablas; a la quinta vez la partida termina por sí sola,
- durante cincuenta jugadas ningún bando ha movido un peón ni capturado nada, y un jugador reclama las tablas; tras 75 jugadas así la partida termina por sí sola,
- ningún bando puede ya dar mate, ni siquiera con las jugadas más torpes del rival (una *posición muerta*), por ejemplo rey contra rey, rey y alfil contra rey, o rey y caballo contra rey.

En Marble Chess la partida termina por sí sola ya a la tercera repetición y tras cincuenta jugadas.

@s k7/8/1Q6/8/8/8/8/7K | | | Las negras, con el turno, están ahogadas.

# El reloj {reloj de ajedrez; pérdida por tiempo}

Con reloj, cada jugador dispone de un tiempo de reflexión fijo. Tras mover, el jugador pulsa el reloj y empieza a correr el tiempo del rival. Quien agota su tiempo primero pierde, salvo que el rival ya no pueda dar mate de ninguna manera: entonces la partida es tablas. Con *incremento* se suman unos segundos tras cada jugada. Lo inventó Bobby Fischer: evita que un jugador pierda una posición ganada solo porque se le acaba el tiempo.

| Modalidad | Tiempo de reflexión por jugador |
| Clásica | una hora o más; en los grandes torneos, a menudo 90 minutos para 40 jugadas, luego 30 minutos, más 30 segundos por jugada |
| Rápida | más de 10 y menos de 60 minutos |
| Blitz | 10 minutos o menos |
| Bala | menos de tres minutos, muy popular en internet |

# Ante el tablero {pieza tocada}

- Si tocas a propósito una de tus piezas, tienes que moverla; si tocas una pieza enemiga, tienes que capturarla si puedes. Para centrar una pieza en su casilla, avísalo antes: *compongo* (o *j’adoube*).
- Una jugada ilegal se deshace. En un torneo, la primera vez el rival recibe dos minutos más, y una segunda jugada ilegal pierde la partida; Marble Chess solo admite jugadas legales.
- Las tablas se ofrecen después de hacer la jugada y antes de pulsar el reloj.
- En las partidas con mucho tiempo, cada jugador anota todas las jugadas en una planilla.
- Los móviles y demás aparatos electrónicos están prohibidos en la sala de juego; a quien se le encuentra uno encima suele perder la partida.
- No molestes a tu rival, no uses ayuda externa y dale la mano antes y después de la partida.

# Chess960 {Chess960}

En el Chess960, también llamado ajedrez aleatorio de Fischer, las piezas de la primera fila se sortean antes de cada partida; los peones se colocan como siempre. Hay dos condiciones: los alfiles quedan en casillas de distinto color, y el rey queda en algún lugar entre las dos torres. Las piezas negras son el reflejo de las blancas. Así resultan 960 posiciones iniciales posibles, entre ellas la habitual.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Una de las 960 posiciones iniciales.

Todas las reglas siguen igual; solo el enroque se generaliza: tras el enroque corto, el rey y la torre quedan en g1 y f1 como en el ajedrez normal; tras el largo, en c1 y d1. Todas las casillas entre el rey y la torre y sus casillas de destino deben estar vacías, aparte del propio rey y la propia torre, y el rey no puede estar en jaque ni cruzar una casilla atacada.

# Torneos {torneo}

Quien juega en un club o en torneos se encuentra con reglas que van más allá del juego sobre el tablero: cómo se emparejan los jugadores, cómo se cuentan los puntos, qué significa la puntuación Elo y cómo se consigue un título.

## Sistemas de torneo {liguilla; sistema suizo; eliminación directa}

En una *liguilla* todos juegan contra todos; a doble vuelta, dos veces, una con blancas y otra con negras. Así se juega también el Torneo de Candidatos, cuyo ganador desafía al campeón del mundo. Con muchos participantes, esto lleva demasiado tiempo. Entonces se juega por *sistema suizo*, empleado por primera vez en Zúrich en 1895: hay un número fijo de rondas, y en cada ronda se enfrentan jugadores con la misma puntuación. Así los mejores se encuentran pronto sin que todos tengan que jugar contra todos.

En la *eliminación directa*, quien pierde un match queda fuera; a menudo son dos partidas, seguidas en caso de empate de partidas rápidas y blitz. Así se disputa la Copa del Mundo de la FIDE.

| Ronda | Tablero 1 | Tablero 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

La tabla muestra una liguilla de cuatro jugadores; el que se nombra primero lleva las blancas.

## Puntos y desempates {desempate; Buchholz; Sonneborn-Berger}

Una victoria vale un punto, unas tablas medio punto y una derrota nada. Si al final varios jugadores tienen los mismos puntos, decide el *desempate*. En el *Buchholz* se suman los puntos de todos los rivales: quien se enfrentó a rivales más fuertes queda por delante. En el *Sonneborn-Berger* se cuentan enteros los puntos de los rivales a los que se ganó y a medias los de aquellos con los que se hizo tablas. Otros desempates son el resultado particular y el número de victorias. Cuando hay un título en juego, a menudo se juega un desempate a ritmo más rápido.

## Competiciones por equipos {encuentro por equipos; Olimpiada de Ajedrez}

En un encuentro por equipos, dos equipos se enfrentan en varios tableros, normalmente de cuatro a ocho. Los jugadores se sientan por orden de fuerza, el más fuerte en el primer tablero, y los colores se alternan de un tablero a otro. Cada partida da puntos de tablero, y el equipo que suma más puntos de tablero gana el encuentro y recibe los puntos de encuentro. En muchos países hay ligas en las que los clubes se enfrentan durante toda una temporada.

La mayor competición por equipos es la *Olimpiada de Ajedrez*, que se celebra desde 1927, casi siempre cada dos años. Allí juegan, en cuatro tableros, equipos de casi todos los países del mundo, en una sección abierta y una femenina.

## La puntuación Elo {puntuación Elo; rating}

La puntuación Elo estima la fuerza de juego. De la diferencia entre dos puntuaciones se deduce cuántos puntos se pueden esperar de media contra el otro. Quien rinde mejor de lo esperado sube; si no, la puntuación baja. Cuánto se mueve depende del coeficiente de desarrollo: los jugadores nuevos ganan y pierden puntos más deprisa que los experimentados, para que su puntuación pronto refleje su fuerza.

| Diferencia | Resultado esperado del más fuerte |
| 0 | 50 % |
| 100 | 64 % |
| 200 | 76 % |
| 300 | 85 % |
| 400 | 91 % |

Un buen jugador de club tiene entre 1800 y 2000, los grandes maestros suelen superar los 2500, y la élite mundial está por encima de 2750. Marble Chess también estima tu fuerza según este principio; el pasaporte del jugador, en las estadísticas, muestra su evolución.

## Los títulos {gran maestro; maestro internacional; maestro FIDE}

La FIDE concede títulos vitalicios. Los de *gran maestro* y *maestro internacional* los creó en 1950. Para estos dos títulos se necesita una puntuación mínima y además varias *normas*, es decir, resultados especialmente buenos en torneos con jugadores titulados de distintos países, en total al menos 27 partidas. Los títulos de maestro FIDE y candidato a maestro se obtienen solo con la puntuación. Además hay títulos femeninos; todos los demás títulos también están abiertos a las mujeres.

| Título | Abreviatura | Puntuación |
| Gran maestro | GM | 2500 |
| Maestro internacional | IM | 2400 |
| Maestro FIDE | FM | 2300 |
| Candidato a maestro | CM | 2200 |
| Gran maestra | WGM | 2300 |
| Maestra internacional | WIM | 2200 |
| Maestra FIDE | WFM | 2100 |
| Candidata a maestra | WCM | 2000 |
`,
};
