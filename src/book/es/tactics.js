export default {
  title: 'Táctica y estrategia',
  subtitle: 'Motivos · Combinaciones · Planes',
  short: 'Táctica',
  preface: `
# Prefacio

La táctica es el arte de aprovechar las ocasiones; la estrategia, el de crearlas. La primera parte de este libro muestra los motivos tácticos, desde la horquilla hasta el sacrificio; la segunda, los principios de la estrategia: el centro, la seguridad del rey, la estructura de peones, las piezas y el plan. Los ejemplos van desde motivos sencillos hasta posiciones como las que los maestros tienen que resolver ante el tablero, y muchos proceden de partidas famosas. Cómo convertir una ventaja en victoria en el final es el tema del *Manual de finales*.
`,
  text: `
# Táctica {táctica}

La mayoría de las partidas se deciden por la táctica: secuencias cortas y forzadas que ganan material o dan mate. Debes conocer los motivos siguientes y estar atento a ellos después de cada jugada de tu rival. Detrás de casi cada combinación se esconde uno de ellos, a menudo varios a la vez.

## El valor de las piezas {valor de las piezas; calidad}

Para contar el material, a las piezas se les asigna un valor en peones:

| Pieza | Valor | Observación |
| Peón | 1 | gana valor con cada paso |
| Caballo | 3 | fuerte en posiciones cerradas |
| Alfil | 3 | algo más fuerte en posiciones abiertas |
| Torre | 5 | necesita columnas abiertas |
| Dama | 9 | vale más o menos dos torres |

Quien obtiene una torre a cambio de un alfil o un caballo gana la *calidad*. La pareja de alfiles vale aproximadamente medio peón más que dos piezas menores sueltas. Los valores son solo una guía: un caballo en una casilla fuerte puede hacer más que una torre encerrada, y un peón en séptima fila vale a menudo tanto como una pieza. Lo que cuenta es lo que las piezas pueden hacer en la posición.

## Cómo encontrar la táctica {jugadas candidatas; pieza indefensa}

La táctica nace de las debilidades: una pieza sin protección, un rey encerrado, un defensor sobrecargado. En cada posición, mira primero las jugadas *forzadas*, porque dejan al rival el menor número de respuestas:

- **Jaques**: todo jaque merece una mirada, incluso el más improbable.
- **Capturas**: ¿qué está colgado? ¿Qué está defendido una vez pero atacado dos?
- **Amenazas**: ¿qué jugadas atacan algo o amenazan mate?

El gran maestro inglés John Nunn acuñó una regla práctica: *las piezas indefensas se pierden.* Las piezas sin protección son el blanco de casi todas las horquillas, enfiladas y ataques a la descubierta. Mantén protegidas tus propias piezas y, entre las de tu rival, fíjate en cuál solo parece estar a salvo.

Mirar tu propia posición importa igual. Antes de jugar, pregúntate: ¿qué amenaza mi rival después de mi jugada? Muchas partidas no se pierden por una combinación brillante, sino por una captura pasada por alto. Esta última mirada se llama *control de seguridad*.

## La horquilla {horquilla; ataque doble}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | El caballo de c7 ataca a la vez al rey y a la torre. Cuando el rey se mueve, cae la torre.

Una pieza ataca dos piezas rivales al mismo tiempo; solo una puede salvarse. La horquilla de caballo es especialmente temida, porque el caballo ataca piezas que no pueden devolverle el ataque. Pero también hacen horquillas los peones, las damas y los reyes. La dama es la que encuentra ataques dobles con más frecuencia, a menudo un jaque que golpea a la vez una pieza indefensa.

Una horquilla de caballo al rey y la dama se llama *horquilla real*; al rey, la dama y la torre, *horquilla familiar*. Para encontrar horquillas, busca las casillas desde las que un caballo golpea dos piezas valiosas y luego pregúntate cómo llegar allí, si hace falta con un sacrificio que atraiga una pieza a la casilla adecuada.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | El truco de la horquilla: tras 4…Cxe4 5.Cxe4 d5 el peón ataca alfil y caballo, y las negras recuperan la pieza.

El *truco de la horquilla* es un motivo típico de la apertura: parece que entregas una pieza y la recuperas con una horquilla de peón, a menudo ganando además el centro.

## La clavada {clavada}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | El alfil de b5 clava el caballo de c6 contra el rey.

Una pieza no puede moverse sin dejar expuesta una pieza más valiosa situada detrás. Si detrás está el rey, la clavada es *absoluta*: la pieza clavada no puede moverse en absoluto. Si detrás solo están la dama o una torre, es *relativa*: moverse está permitido, pero cuesta material.

Una clavada se aprovecha atacando otra vez la pieza clavada, mejor aún con un peón, porque la pieza clavada no puede apartarse. El bando clavado, por su parte, intenta romper la clavada: interpone una pieza, saca de la línea al rey o a la dama, o expulsa con un peón a la pieza que clava.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | El mate de Legal: 5.Cxe5! Axd1? 6.Axf7+ Re7 7.Cd5#.

Que una clavada relativa no es absoluta lo muestra el *mate de Legal*, llamado así por el maestro francés Legall de Kermeur, que lo habría jugado hacia 1750 en el Café de la Régence de París. Tras 1.e4 e5 2.Cf3 d6 3.Ac4 Ag4 4.Cc3 g6? las blancas simplemente retiran el caballo clavado: 5.Cxe5! Si las negras toman la dama, las tres piezas menores blancas dan mate. Es mejor 5…dxe5, pero tras 6.Dxg4 las blancas han ganado un peón.

## La enfilada {enfilada; rayos X}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Tras Ab2+ el rey tiene que abandonar la diagonal, y el alfil captura la dama en h8.

Es la contrapartida de la clavada: la pieza más valiosa está delante, tiene que apartarse, y la pieza de detrás se pierde. Las enfiladas surgen sobre todo en columnas y diagonales largas, a menudo con un jaque al rey.

Emparentados con ella están los *rayos X*: una pieza actúa a través de otra. Si dos torres blancas están una detrás de otra en una columna, la de atrás defiende una casilla que ataca la de delante, aunque la de delante sea capturada allí.

## Ataque a la descubierta y jaque doble {ataque a la descubierta; jaque a la descubierta; jaque doble; molino}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Cf6+ es un jaque doble: caballo y torre dan jaque a la vez, el rey tiene que moverse.

Si una pieza se aparta y abre la línea de otra pieza propia, surge un *ataque a la descubierta*: dos amenazas con una sola jugada. Si la pieza desenmascarada ataca al rey, es un *jaque a la descubierta*. La pieza que se mueve puede entonces hacer casi cualquier cosa, incluso capturar la dama o sacrificarse, porque el rival tiene que atender primero el jaque. Si ambas piezas dan jaque, es un *jaque doble*: solo sirve una jugada de rey; ni capturar ni interponer bastan.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | El molino: 1.Txf7+ Rg8 2.Tg7+ Rh8 3.Txb7+ y así sucesivamente.

Su forma más fuerte es el *molino*: una torre va y viene entre dos casillas, dando alternativamente jaque directo y jaque a la descubierta, mientras barre pieza tras pieza. El ejemplo más famoso lo jugó Carlos Torre en Moscú en 1925 contra el excampeón del mundo Emanuel Lasker: tras un sacrificio de dama, su torre limpió media séptima fila a base de jaques.

## Desviación y atracción {desviación; atracción; sobrecarga}

Una *desviación* aparta a un defensor de su tarea, por ejemplo con un sacrificio que debe aceptar. Una *atracción* obliga a una pieza rival a ir a una casilla desfavorable, a menudo al rey a una red de mate. Si una pieza tiene que cumplir dos tareas a la vez, sufre una *sobrecarga* y normalmente solo puede cumplir una de ellas.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | Juegan las blancas: la dama negra debe vigilar e8. Tras 19.Dc4! Dd7 20.Dc7! Db5 21.a4! Dxa4 22.Te4! Db5 23.Dxb7! las negras abandonaron.

El ejemplo más famoso de sobrecarga es la partida Adams contra Torre, Nueva Orleans 1920, aunque se duda de su autenticidad. La dama negra y la torre de c8 deben vigilar ambas la torre de e8, porque si no las blancas dan mate en la última fila con Txe8+ y Txe8. Las blancas ofrecen su dama cuatro veces seguidas: nunca puede tomarse, porque la pieza que la capturara abandonaría la última fila. Al final, la dama negra ya no puede vigilar e8.

> Un sacrificio que no puede aceptarse suele ser más fuerte que uno que hay que aceptar: funciona como una amenaza mientras siga sobre el tablero.

## La jugada intermedia {zwischenzug; jugada intermedia; trampa del elefante}

En lugar de hacer enseguida la respuesta esperada, como una recaptura, se intercala antes una jugada más fuerte: casi siempre un jaque o una amenaza que el rival tiene que contestar. Se la conoce también por su nombre alemán, *Zwischenzug*. Quien busca *jugadas intermedias* encuentra a menudo recursos que el rival ha pasado por alto.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | La trampa del elefante: las negras no recapturan enseguida, sino que juegan antes 7…Ab4+!

Un ejemplo de manual es la *trampa del elefante* en el gambito de dama: 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Ag5 Cbd7 5.cxd5 exd5 6.Cxd5? Las blancas creen que el caballo de f6 está clavado. Pero tras 6…Cxd5! 7.Axd8 las negras no recuperan la dama; primero dan jaque con 7…Ab4+! Tras 8.Dd2 Axd2+ 9.Rxd2 Rxd8 las negras tienen una pieza de más.

## Despeje e interferencia {despeje; interferencia; desesperado}

En un *despeje*, una pieza se aparta, a menudo con jaque o sacrificándose, para dejar libre una casilla o una línea a otra pieza propia. Típico es un caballo que se sacrifica en h6 para que la dama pueda entrar en g7, o un peón que se lanza hacia delante para abrir una diagonal al alfil.

La *interferencia* es la contrapartida: se coloca una pieza entre dos piezas rivales que se protegen mutuamente, o entre un defensor y la casilla que debe vigilar. A menudo basta una jugada de peón que tape una diagonal.

Un *desesperado*, por último, es una pieza que está perdida de todos modos y se vende lo más cara posible: captura todo lo que puede antes de ser capturada.

## La jugada tranquila {jugada tranquila}

No todas las combinaciones consisten en jaques y capturas. A veces, en mitad de una combinación, llega una jugada discreta que no captura nada ni da jaque, pero crea una amenaza contra la que ya no hay defensa. Estas *jugadas tranquilas* son las más difíciles de encontrar, porque al calcular uno mira primero las jugadas forzadas, y el rival las pasa por alto con la misma facilidad.

Es típica una jugada que quita al rey rival su última casilla de escape, corta una pieza o suma una pieza más al ataque. Cuando una combinación casi funciona, vale la pena preguntarse: ¿hay una jugada tranquila tras la cual el rival ya no puede hacer nada? Las jugadas tranquilas también deciden finales, por ejemplo las jugadas de espera que ponen al rival en zugzwang.

## Piezas atrapadas {pieza atrapada}

Una pieza que ya no tiene ninguna casilla segura está *atrapada*, y a menudo está perdida aunque todavía no esté atacada. Las víctimas más famosas son los alfiles que capturan un peón en el borde: tras Axa7, la jugada …b6 le corta al alfil el camino de vuelta, y el rey o una torre van a por él. Los caballos en el borde y las damas que se van a cazar peones al fondo del campo enemigo corren el mismo peligro.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | El alfil de a7 está atrapado: el rey controla b8, y en b6 el alfil sería capturado. Con …Rb7 las negras irán a por él.

Así que, antes de capturar un peón en el fondo del campo enemigo, pregúntate cómo volverá tu pieza. A la inversa, vale la pena buscar jugadas que le quiten a una pieza enemiga sus últimas casillas.

## Patrones de mate típicos {patrón de mate; mate del pasillo; mate de la coz; mate árabe; mate de Anastasia; mate de Boden; mate de la charretera}

Algunos patrones de mate se repiten tan a menudo que un jugador fuerte los reconoce de un vistazo. Son la meta de muchas combinaciones: quien conoce la imagen busca el camino hacia ella.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Mate del pasillo
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Mate de la coz

- *Mate del pasillo*: el rey está encerrado tras sus propios peones, y una torre o la dama dan mate en la última fila. Una casilla de escape, como h3 o h6 en el momento oportuno, lo impide.
- *Mate de la coz*: un caballo da mate a un rey rodeado de sus propias piezas.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Mate árabe
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Mate de Anastasia

- *Mate árabe*: torre y caballo colaboran; el caballo protege la torre y la casilla de escape. Ya aparece descrito en manuscritos árabes de la Edad Media.
- *Mate de Anastasia*: un caballo en e7 le quita al rey las casillas g6 y g8, y una torre da mate por la columna h. El nombre procede de una novela de Wilhelm Heinse de 1803.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Mate de Boden
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Mate de la charretera

- *Mate de Boden*: dos alfiles en diagonales que se cruzan dan mate a un rey enrocado largo. Debe su nombre a Samuel Boden, que lo jugó en 1853.
- *Mate de la charretera*: las propias torres del rey están a su izquierda y a su derecha como charreteras y le quitan las casillas de escape.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Mate con apoyo de un peón
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | Tras el sacrificio de alfil amenaza Dh7#.

- *Mate con apoyo de un peón*: un peón en f6 protege a la dama en g7. Quien tenga un peón en f6 o en f3 delante del rey rival debe pensar siempre en esta imagen.
- *El sacrificio clásico de alfil*: las blancas capturan en h7 con el alfil (Axh7+ Rxh7), saltan a g5 con jaque y llevan la dama a h5. También se le llama *regalo griego* y solo funciona si falta el caballo de f6, ningún defensor controla con seguridad g5 y la dama llega rápido a h5.

## El sacrificio {sacrificio; combinación; partida de la Ópera}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | La partida de la Ópera terminó con 16.Db8+ Cxb8 17.Td8#.

Una *combinación* enlaza varios motivos, a menudo con un *sacrificio*: se entrega material a propósito para recuperar más o para dar mate. El ejemplo más famoso lo jugó Paul Morphy en 1858 en un palco de la Ópera de París contra el duque Carlos de Brunswick y el conde Isouard: tras un sacrificio de dama, dio mate con su última torre.

Se distinguen dos clases de sacrificio. Un sacrificio *calculable* lleva mediante una secuencia clara al mate o a una ganancia de material; en realidad es un cambio con retraso. Un sacrificio *real*, en cambio, entrega material por ventajas que no se pueden calcular hasta el final: ventaja de desarrollo, un rey expuesto, la iniciativa. El atacante austriaco Rudolf Spielmann, que escribió todo un libro sobre el sacrificio, habría comentado que él veía las combinaciones de Alekhine igual de bien; solo que nunca conseguía las posiciones en las que eran posibles.

## Salvarse en el último momento {jaque perpetuo; trampa de ahogado}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | Juegan las blancas y se salvan: 1.Dg8+! Rxg8, y las blancas quedan ahogadas.

Incluso quien está peor tiene recursos tácticos. El más importante es el *jaque perpetuo*: si el rey rival no puede escapar de los jaques, la partida es tablas. Igual de salvadora es una *trampa de ahogado*. Si solo una de tus piezas puede moverse todavía, sacrificas precisamente esa pieza de modo que el rival tenga que capturarla. Después no te queda ninguna jugada y estás ahogado.

En el diagrama, las negras tienen una torre de más y van ganando. Pero el rey blanco no puede moverse, y el peón de h2 está bloqueado. Tras 1.Dg8+! las negras tienen que capturar la dama, y las blancas quedan ahogadas. Por eso quien tiene ventaja comprueba antes de cada jugada si permite al rival un ahogado o un jaque perpetuo. Aquí juegas con las blancas.

! play

## El cálculo {cálculo; jugadas candidatas}

Quien quiera jugar una combinación debe calcularla mentalmente, sin tocar las piezas. El gran maestro soviético Alexander Kótov describió para ello un método que todavía se enseña hoy:

- Busca primero todas las *jugadas candidatas*, las que entran en consideración, y grábalas en la memoria.
- Calcula después cada rama una sola vez y a fondo, en lugar de saltar de una variante a otra.
- Al final de cada variante, valora la posición resultante y compara los resultados.
- Calcula las jugadas forzadas más a fondo que las tranquilas: tras un jaque el rival tiene poco donde elegir; tras una jugada tranquila, mucho.

Tienes que ser capaz de ver la posición al final de una variante como si estuviera sobre el tablero. Esta capacidad crece con la práctica: con ejercicios, reproduciendo partidas mentalmente y resolviendo estudios. También es una buena costumbre, cuando has encontrado una jugada ganadora, buscar una vez más otra mejor. Un dicho atribuido a Emanuel Lasker lo expresa así: cuando veas una buena jugada, busca una mejor.

## Pequeño test

Ocho posiciones en las que decide un motivo de este capítulo. El ejercicio no te dice cuál.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | Las blancas ganan material.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | Las blancas ganan material.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | Las blancas ganan material.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | Las blancas dan mate en dos.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | Las blancas ganan material.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | Las blancas dan mate en cuatro.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | Juegan las negras y ganan una pieza.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | Juegan las blancas. La dama negra tiene demasiado que hacer.

# Estrategia {estrategia}

Estrategia significa tener un plan. Una ocurrencia atribuida a Savielly Tartakower lo resume así: la táctica consiste en saber qué hacer cuando hay algo que hacer; la estrategia, en saber qué hacer cuando no hay nada que hacer.

## Los elementos de la posición {evaluación; Steinitz}

Wilhelm Steinitz, el primer campeón del mundo, fue el primero en descomponer sistemáticamente una posición en sus elementos. Quien tiene el turno y no ve táctica los revisa uno por uno:

- **Material**: ¿quién tiene más y cuánto vale en esta posición?
- **Seguridad del rey**: ¿qué rey está más expuesto, quién puede atacar?
- **Estructura de peones**: ¿dónde están las debilidades, los peones pasados, las columnas abiertas?
- **Actividad de las piezas**: ¿qué piezas están bien situadas, cuáles mal, quién controla las casillas importantes?
- **Espacio y centro**: ¿quién tiene más libertad de movimiento?
- **Desarrollo**: ¿quién tiene más piezas en juego, quién no se ha enrocado todavía?

De estos elementos Steinitz dedujo leyes que siguen vigentes. Una ventaja suele surgir de muchas pequeñas ventajas acumuladas una a una. Solo el bando que tiene ventaja puede atacar, y debe hacerlo, o la ventaja se pierde. El bando en desventaja se defiende y espera su oportunidad. El *desequilibrio* de una posición, como alfil contra caballo o espacio contra una estructura sólida, da a ambos bandos su plan.

## El centro {centro; ventaja de espacio; hipermodernismo}

Quien controla el centro tiene más espacio y lleva sus piezas más rápido a ambos flancos. Las piezas en el centro son más móviles: un caballo en e5 alcanza ocho casillas; uno en a1, solo dos. Más espacio significa también que el rival se reagrupa con menos facilidad.

La escuela clásica en torno a Siegbert Tarrasch exigía ocupar el centro con peones. Los *hipermodernos* de los años veinte, sobre todo Aron Nimzowitsch y Richard Réti, demostraron que también se puede controlar a distancia, con alfiles en fianchetto y caballos, para atacar más tarde un gran centro de peones. Ambas visiones forman parte hoy del bagaje de todo maestro.

Según los peones del centro se distingue:

- El *centro abierto*: los peones centrales se han cambiado. Cuentan el desarrollo y el juego de piezas; alfiles y torres se vuelven fuertes.
- El *centro cerrado*: los peones están bloqueados. El juego se desplaza a los flancos, los caballos ganan valor y los planes maduran despacio.
- El *centro móvil*: un bando puede avanzar sus peones centrales y hacer retroceder al rival; el otro debe atacarlos antes de que se pongan en marcha.
- El *centro en tensión*: los peones se enfrentan sin cambiarse. Quien resuelve la tensión en el momento justo suele hacerse con la iniciativa.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | Un centro cerrado de la defensa india de rey: las blancas atacan en el flanco de dama, las negras en el de rey.

## Espacio y desarrollo {desarrollo; iniciativa; tiempo}

Un *tiempo* es una jugada. Quien pierde tiempos en la apertura, por ejemplo moviendo varias veces la misma pieza, se retrasa en el desarrollo, y eso se paga sobre todo en posiciones abiertas. Sin embargo, una ventaja de desarrollo es pasajera: hay que aprovecharla antes de que el rival se ponga al día, normalmente abriendo la posición.

Quien tiene la *iniciativa* plantea amenazas que el rival debe contestar; marca el curso de los acontecimientos. La iniciativa vale a menudo más que un peón. Una ventaja de espacio da sitio a tus piezas y estorba las del rival. Quien tiene poco espacio debe cambiar piezas, porque cada cambio hace más móviles las restantes. Quien tiene mucho espacio evita los cambios.

## La seguridad del rey {seguridad del rey; avalancha de peones}

En la apertura y el medio juego, un rey en el centro del tablero está en peligro. Tras el enroque, sus peones lo protegen. No los avances sin motivo, porque cada jugada de peón crea agujeros por los que pueden penetrar las piezas rivales. Solo en el final, cuando las damas han desaparecido, el rey se convierte en una pieza fuerte y activa.

Si los bandos se han enrocado en flancos opuestos, a menudo decide el tiempo: quien lanza primero sus peones contra el rey rival abre líneas para las torres y la dama. Una *avalancha de peones* así no le cuesta nada al atacante, porque los peones que avanzan no protegen a su propio rey. Si ambos bandos se han enrocado en el mismo flanco, una avalancha de peones es arriesgada, porque deja al descubierto al propio rey.

Una vieja regla dice: ataca en el flanco hacia el que apunta tu cadena de peones. Una cadena blanca d4 y e5 apunta al flanco de rey, y allí están las oportunidades de las blancas. El rival busca contrajuego en el otro lado.

## Enroques opuestos {enroques opuestos}

Cuando los reyes han enrocado hacia lados distintos, uno corto y el otro largo, la partida suele volverse aguda. Cada bando puede lanzar sus peones contra el rey rival sin descubrir el suyo. Empieza una carrera: quien abre primero líneas contra el rey enemigo suele ganar la partida.

En estas posiciones cada tiempo cuenta más que un peón. Se sacrifica material sin dudar para abrir una columna, y uno se defiende solo lo justo, porque cada jugada defensiva frena el propio ataque. Un ejemplo conocido es el ataque yugoslavo contra la Variante del dragón del *Léxico de aperturas*: las blancas enrocan largo y avanzan los peones h y g, mientras las negras atacan en el flanco de dama.

## Posiciones abiertas y cerradas {posición abierta; posición cerrada}

Cómo hay que jugar una posición depende sobre todo de los peones centrales. Si se han cambiado, la posición es *abierta*: las líneas están libres, los alfiles y las torres rinden al máximo, y una ventaja de desarrollo cuenta doble, porque se puede atacar rápidamente al rey enemigo. Aquí cada tiempo importa, y decide la táctica.

Si los peones centrales están bloqueados unos contra otros, la posición es *cerrada*. Entonces los caballos suelen ser mejores que los alfiles, el juego es más lento, y ambos bandos maniobran detrás de sus peones. Las cadenas de peones muestran el plan: se juega en el flanco hacia el que apuntan los propios peones, como las blancas en el flanco de rey con peones en d4 y e5, y se prepara una ruptura de peones que abra líneas allí donde las propias piezas están mejor situadas.

Entre ambos extremos están las posiciones con columnas *semiabiertas*, columnas en las que solo el rival tiene todavía un peón, como la columna c para las negras en la defensa siciliana.

## La estructura de peones {estructura de peones; peones doblados; peón aislado; peón retrasado; peón pasado; peones colgantes; cadena de peones}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | Las blancas tienen un peón pasado en a5, peones doblados en c2 y c3 y un peón aislado en e4.

«Los peones son el alma del ajedrez», escribió François-André Danican Philidor en 1749. Como los peones no pueden retroceder, cada estructura de peones dura mucho tiempo y marca los planes de ambos bandos.

- Los *peones doblados* están uno detrás de otro en la misma columna y no pueden protegerse entre sí. A cambio, a menudo abren una columna para una torre.
- Un *peón aislado* no tiene peones propios en las columnas vecinas; tiene que ser protegido por piezas, y la casilla de delante se convierte en una base para el rival.
- Un *peón retrasado* se ha quedado detrás de sus vecinos y no puede avanzar con seguridad; la casilla de delante se convierte a menudo en un puesto avanzado del rival.
- Los *peones colgantes* son dos peones uno al lado del otro, por ejemplo en c4 y d4, sin vecinos. Son móviles y controlan muchas casillas, pero cuando uno avanza aparecen agujeros.
- Un *peón pasado* no tiene peones rivales delante, ni en su columna ni en las vecinas. ¡Los peones pasados deben avanzar!

## El peón de dama aislado {peón de dama aislado; bloqueo}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | Las blancas tienen un peón de dama aislado. Atacan; las negras bloquean la casilla d5.

Una de las estructuras más importantes de la estrategia ajedrecística surge de muchas aperturas, como el gambito de dama, la defensa Caro-Kann o la francesa. El peón blanco de d4 no tiene vecinos. Eso tiene dos caras.

Para las blancas: el peón controla las casillas e5 y c5, donde se instalan sus caballos. Las columnas semiabiertas c y e pertenecen a sus torres. Las blancas tienen más espacio y, por lo general, oportunidades de ataque en el flanco de rey. A menudo resuelven la tensión con la ruptura d4-d5, que abre la posición en el momento justo.

Para las negras: ningún peón blanco podrá atacar nunca la casilla d5, delante del peón. Allí colocan las negras una pieza, mejor aún un caballo, que *bloquea* el peón. Con cada cambio de piezas se desvanece la fuerza de ataque de las blancas, y en el final el peón aislado no es más que una debilidad. Nimzowitsch lo resumió así: primero restringir, luego bloquear, luego destruir.

## Cadenas de peones y ataque de minorías {cadena de peones; ataque de minorías; mayoría de peones}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | Francesa: las negras atacan d4, la base de la cadena blanca.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | La estructura Carlsbad: las blancas planean b4 y b5.

Una *cadena de peones* está formada por peones situados en diagonal uno detrás de otro que se protegen entre sí, como d4 y e5. Nimzowitsch enseñó que una cadena debe atacarse por su *base*, el peón más retrasado, porque si cae la base, toda la cadena pierde su apoyo. Por eso en la defensa francesa las negras atacan el peón d4 con …c5 y no el peón e5.

Hay *mayoría de peones* cuando un bando tiene en un flanco más peones que el otro. Una mayoría sana puede forzar un peón pasado, y una mayoría en el flanco de dama es especialmente valiosa en el final, porque su peón pasado surge lejos de los reyes.

Sorprendentemente, a veces se ataca con la *minoría*. En el *ataque de minorías* de la estructura Carlsbad, las blancas avanzan sus dos peones a y b contra los tres peones a, b y c de las negras. Tras b4-b5 y el cambio en c6, a las negras les queda un peón débil en c6 o en d5, que las piezas blancas asedian después.

## Los peones pasados {peón pasado; bloqueo; peón pasado alejado}

Un peón pasado es tanto más fuerte cuanto más ha avanzado. Un peón pasado *protegido* está defendido por un peón propio; los peones pasados *ligados* se protegen entre sí y juntos son difíciles de detener. Un peón pasado *alejado* está lejos de la acción y atrae al rey rival mientras tu propio rey hace limpieza en el otro flanco.

Contra un peón pasado ayuda el *bloqueo*: una pieza se coloca delante de él y lo detiene. El mejor bloqueador es el caballo, porque delante del peón no pierde nada de su fuerza y salta desde allí. Una dama o una torre como bloqueador, en cambio, es un desperdicio.

## Las casillas débiles {casilla débil; agujero; complejo de casillas}

Una *casilla débil* es una casilla que ya no puede ser protegida por un peón propio. Si está en tu propio campo, se le llama también *agujero*: una pieza rival puede instalarse allí para siempre. Los agujeros nacen de las jugadas de peón, y como los peones no retroceden, permanecen para siempre.

Si falta un alfil, a menudo todas las casillas de su color se debilitan: se habla de un *complejo de casillas* débiles. Quien cambia, por ejemplo, su alfil de casillas negras después de …g6 tiene que convivir con agujeros en f6 y h6, por los que penetran una dama o un caballo rivales.

## Alfiles buenos y malos {alfil malo; pareja de alfiles; alfiles de distinto color}

Un alfil cuyos propios peones están fijados en su color es *malo*: muerde granito. Por eso coloca tus peones preferentemente en el color que tu alfil no controla. Los dos alfiles juntos, la *pareja de alfiles*, suelen ser más fuertes que alfil y caballo en posiciones abiertas, porque juntos controlan casillas de ambos colores.

Los *alfiles de distinto color* tienen dos caras. En el medio juego favorecen al atacante, porque su alfil ataca casillas que el alfil rival nunca podrá defender. En el final, en cambio, suelen llevar a tablas, incluso con dos peones menos, porque el defensor convierte las casillas de un color en una fortaleza.

## Alfil contra caballo {alfil contra caballo}

Que el alfil o el caballo sea más fuerte depende de la posición. El alfil ama las posiciones abiertas con peones en ambos flancos, porque cruza el tablero en una sola jugada. El caballo ama las posiciones cerradas y los puntos de apoyo firmes; puede atacar casillas de ambos colores y salta por encima de las cadenas de peones.

Un buen caballo en un puesto avanzado contra un alfil malo encerrado tras sus propios peones es la imagen clásica de una ventaja estratégica. A la inversa, un alfil contra un caballo en un final con peones en ambos flancos suele ser claramente superior.

## Caballos y puestos avanzados {puesto avanzado}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | El caballo de d5 está en un puesto avanzado: el peón de e4 lo protege y ningún peón negro puede expulsarlo.

Los caballos necesitan puntos de apoyo firmes. Un *puesto avanzado* es una casilla en el campo rival que protege un peón propio y que ningún peón rival puede atacar ya. Para un caballo es el lugar ideal. A menudo vale la pena invertir muchas jugadas en llevar allí un caballo y cambiar antes una pieza rival que podría controlar la misma casilla.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | De la variante Sveshnikov: el caballo de d5 y el peón retrasado de d6 marcan la partida.

## Torres y columnas abiertas {columna abierta; columna semiabierta; séptima fila}

Las torres necesitan columnas abiertas, columnas sin peones. Una columna *semiabierta* solo tiene peones rivales; allí la torre ataca un peón. Desde una columna abierta, las torres penetran a menudo hasta la séptima fila, donde atacan peones y encierran al rey rival en la última fila. Dos torres en séptima, los *cerdos*, como se dice en la jerga ajedrecística, suelen decidir la partida.

Si no hay columna abierta, se crea una, normalmente con una palanca de peones. Y si una columna abierta pertenece a ambos bandos, se la queda quien primero dobla allí sus torres o controla las casillas de entrada.

## La profilaxis {profilaxis}

Nimzowitsch la llamó *profilaxis*: impedir los planes del rival antes de que pueda llevarlos a cabo. El campeón del mundo Tigran Petrosian hizo de ella todo un estilo, y Anatoli Kárpov también fue un maestro en ella. La pregunta básica es: ¿qué haría mi rival si ahora le tocara jugar? A menudo la mejor jugada es la que frustra ese plan en lugar de perseguir el propio.

Un ejemplo pequeño es la casilla de escape h3, que previene un mate del pasillo y al mismo tiempo niega la casilla g4 a las piezas rivales. Un ejemplo grande es un caballo que da un largo rodeo para ocupar una casilla por la que, de otro modo, irrumpiría el rival.

## La peor pieza {peor pieza}

Cuando no hay a la vista ni ataque ni combinación, ayuda una pregunta sencilla: ¿cuál de mis piezas está peor colocada? Un alfil detrás de sus propios peones, un caballo en el borde, una torre que todavía no participa en el juego. Lleva esa pieza a una casilla mejor, y a menudo de ahí sale ya el plan para las próximas jugadas.

Hazte la misma pregunta sobre tu rival: ¿cuál de sus piezas es débil y cómo evito que mejore? Muchos grandes maestros no ganan sus partidas con sacrificios espectaculares, sino mejorando sus piezas jugada a jugada hasta que el rival ya no tiene buenas jugadas.

## Los cambios y el plan {cambios; plan; principio de las dos debilidades}

Quien tiene más material debe cambiar piezas, pero no peones: cuanto más vacío está el tablero, con más claridad pesa la ventaja. Quien está en desventaja evita los cambios y busca complicaciones. Cambia tus piezas malas por las buenas del rival, y cambia las piezas que defienden sus debilidades. Conserva las que atacan.

Cada jugada debe servir a un plan: crear una debilidad y atacarla, abrir una columna, mejorar tus propias piezas. La pregunta «¿Cuál es mi peor pieza?» lleva a menudo a la mejor jugada. Un plan nace de la posición: ¿dónde están las debilidades? ¿Qué casillas necesito? ¿Dónde deben estar mis piezas?

Una sola debilidad a menudo se puede defender. El *principio de las dos debilidades* dice: quien crea una segunda debilidad en el otro flanco sobrecarga la defensa, porque las piezas rivales no pueden estar en dos sitios a la vez. Ligado a él está un principio que hizo famoso el entrenador Mijaíl Shereshevski en su libro sobre la estrategia en el final: ¡no te apresures! Quien tiene ventaja mejora su posición con calma antes de asestar el golpe decisivo y no le da al rival ninguna oportunidad de contrajuego.

> Un dicho atribuido a Nimzowitsch reza: la amenaza es más fuerte que su ejecución. Una amenaza ata al rival; una amenaza ejecutada lo libera.

## El sacrificio de calidad {sacrificio de calidad}

Entregar una torre por un alfil o un caballo se llama *sacrificio de calidad*. En el plano táctico sirve para abrir un ataque o desnudar al rey. Pero también existe el sacrificio de calidad posicional: se da la calidad porque la pieza menor será después más fuerte que la torre, por ejemplo un caballo en un puesto avanzado inatacable, o porque la estructura de peones rival queda destrozada.

Un maestro de este arte fue Tigran Petrosian. En el Torneo de Candidatos de Zúrich 1953, frente a Samuel Reshevsky, ofreció la calidad con 25…Te6 para llevar su caballo a d5 y bloquear los peones centrales blancos. Desde entonces, la jugada es un modelo de sacrificio que no trae un ataque, sino una posición mejor.

## Del medio juego al final {simplificación}

Muchas partidas se deciden en la transición al final. Antes de cambiar, imagina el final resultante: ¿está activo el rey? ¿Hay un peón pasado alejado? ¿El alfil es bueno o malo? Un peón de más gana casi siempre un final de peones, a menudo no un final de torres, y rara vez uno con alfiles de distinto color.

Quien tiene ventaja simplifica hacia un final que conoce con seguridad. Por eso estudiar finales compensa incluso a quienes prefieren atacar: quien sabe qué finales están ganados sabe también qué cambios buscar en el medio juego. Más sobre esto en el *Manual de finales*.
`,
};
