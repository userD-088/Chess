export default {
  title: 'Léxico de aperturas',
  subtitle: 'De A00 a E99',
  short: 'Aperturas',
  preface: `
# Prefacio

Este léxico presenta las aperturas más importantes, desde las aperturas abiertas hasta las de flanco, con sus ideas principales y sus órdenes de jugadas típicos. El apéndice recoge todas las familias de aperturas que conoce Marble Chess, con su código de la *Encyclopaedia of Chess Openings*.
`,
  text: `
# Las aperturas {apertura}

La apertura es la fase en la que ambos bandos ponen sus piezas en juego. Más importantes que las secuencias de jugadas aprendidas de memoria son sus principios y sus planes; quien los entiende se orienta incluso en posiciones desconocidas.

## Los principios {desarrollo; centro}

- Ocupa o controla el centro, las casillas e4, d4, e5 y d5.
- Desarrolla primero caballos y alfiles, y si puedes mueve cada pieza una sola vez.
- Pon tu rey a salvo enrocando.
- No saques la dama demasiado pronto.
- Conecta las torres y colócalas en columnas abiertas.
- No captures un peón a cualquier precio si tu rival gana desarrollo a cambio.

Cada apertura tiene un código de la *Encyclopaedia of Chess Openings* (ECO), por ejemplo C60 para la apertura española. Los capítulos siguientes presentan las aperturas más importantes con sus líneas principales y sus planes; el apéndice recoge todas las aperturas con un diagrama y sus jugadas.

## Cómo aprender una apertura {repertorio; entrenador de aperturas}

Un *repertorio* es la selección de aperturas que juegas tú mismo: con blancas, una primera jugada con sus continuaciones, y con negras, una respuesta a 1.e4 y otra a 1.d4. En cada apertura aprende primero las ideas: ¿adónde van las piezas, qué ruptura de peón libera el juego, dónde atacas? Después reproduce partidas de maestros en tu apertura, y tras cada partida propia comprueba dónde abandonaste la teoría. Quien entiende los planes necesita memorizar mucho menos.

En esto te ayuda el *entrenador de aperturas*. Bajo cada línea de este libro aparece *Jugar con*: empieza una partida contra el ordenador con exactamente esas jugadas. *Practicar con* abre el entrenador. Te muestra en el tablero las jugadas de tu bando, tú las repites, y enseguida te las pregunta sin ayuda; las respuestas del rival las juega el libro. La línea entra en tu repertorio, una marca la señala aquí en el libro, y vuelve en el entrenamiento: sin errores, al cabo de un día, luego de tres días, de una semana y cada vez más tarde; tras un error, al día siguiente. Lo que toca repasar aparece en el entrenamiento, en *Entrenador de aperturas*.

# Las aperturas abiertas {aperturas abiertas}

Tras 1.e4 e5 llegan las *aperturas abiertas*. Ambos bandos han avanzado un peón central, las diagonales de los alfiles están libres y la posición suele abrirse pronto. La lucha gira en torno al peón de e5, que las blancas atacan casi siempre con 2.Cf3, y en torno al punto f7.

## La apertura italiana {apertura italiana; Giuoco Piano; gambito Evans; defensa de los dos caballos}

**Apertura italiana** (C50): 1.e4 e5 2.Cf3 Cc6 3.Ac4. El alfil apunta a f7, el punto más débil del campo negro. Es una de las aperturas más antiguas; Greco ya la jugaba en el siglo XVII.

**Giuoco Piano** (C53): 1.e4 e5 2.Cf3 Cc6 3.Ac4 Ac5 4.c3. Las blancas preparan d4 y quieren levantar un gran centro de peones. Hoy los maestros prefieren el tranquilo *Giuoco Pianissimo* con 4.d3: las blancas renuncian a la lucha inmediata, maniobran con Cbd2-f1-g3 y atacan más tarde en el flanco de rey o con d4.

**Gambito Evans** (C51): 1.e4 e5 2.Cf3 Cc6 3.Ac4 Ac5 4.b4. Las blancas sacrifican un peón para ganar tiempo para el centro con c3 y d4. La «Siempreviva» de Anderssen empezó así, y Kasparov volvió a sacar el gambito en 1995.

@s e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 | | | Giuoco Piano
@s e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 | | | Defensa de los dos caballos

**Defensa de los dos caballos** (C55): 1.e4 e5 2.Cf3 Cc6 3.Ac4 Cf6. Las negras desarrollan y atacan e4. Tras 4.Cg5 d5 5.exd5 lo mejor es 5…Ca5 (C58): las negras entregan un peón a cambio de un desarrollo rápido. Quien juega en cambio 5…Cxd5? se arriesga al *ataque Fegatello* (C57) tras 6.Cxf7 Rxf7, en el que el rey negro es cazado a campo abierto.

## La apertura española {apertura española; defensa berlinesa; ataque Marshall}

**Apertura española** (C60): 1.e4 e5 2.Cf3 Cc6 3.Ab5. Las blancas atacan al defensor del peón de e5, pero todavía no amenazan ganarlo, porque tras Axc6 y Cxe5 las negras recuperan el peón con …Dd4. La presión sobre el centro, en cambio, dura toda la partida. Desde hace más de cien años la española es la apertura más importante de la élite mundial.

**Española cerrada** (C92): 1.e4 e5 2.Cf3 Cc6 3.Ab5 a6 4.Aa4 Cf6 5.0-0 Ae7 6.Te1 b5 7.Ab3 d6 8.c3 0-0 9.h3. Las blancas sostienen el centro con c3, d4 y h3, llevan el caballo por d2 y f1 a g3 y atacan en el flanco de rey; las negras juegan en el flanco de dama con …Ca5, …c5 y …Dc7, como en la defensa Chigorin (C96). Las partidas son largas y llenas de maniobras.

@s e2e4 e7e5 g1f3 b8c6 f1b5 | | | Apertura española
@s e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3 | | | Española cerrada

**Defensa berlinesa** (C65): 1.e4 e5 2.Cf3 Cc6 3.Ab5 Cf6. Tras 4.0-0 Cxe4 5.d4 Cd6 6.Axc6 dxc6 7.dxe5 Cf5 8.Dxd8+ Rxd8 llega el *muro de Berlín* (C67): las damas han desaparecido y las negras tienen la pareja de alfiles, pero también peones doblados y el rey en el centro. Kramnik lo opuso a Kasparov en su match por el campeonato del mundo de 2000, y Kasparov no logró derribarlo; desde entonces se considera una de las respuestas más fiables a 1.e4.

**Ataque Marshall** (C89): 1.e4 e5 2.Cf3 Cc6 3.Ab5 a6 4.Aa4 Cf6 5.0-0 Ae7 6.Te1 b5 7.Ab3 0-0 8.c3 d5. Las negras sacrifican un peón a cambio de un ataque peligroso contra el rey blanco. Se dice que Frank Marshall lo guardó durante años para Capablanca, quien sin embargo lo refutó en 1918; hoy el sacrificio se considera correcto.

**Variante del cambio** (C68): 1.e4 e5 2.Cf3 Cc6 3.Ab5 a6 4.Axc6 dxc6. Las blancas entregan la pareja de alfiles para dañar la estructura de peones negra: en el final, la mayoría blanca del flanco de rey puede crear un peón pasado; la mayoría negra del flanco de dama, no. Fischer la jugaba con gran éxito.

**Española abierta** (C80): 1.e4 e5 2.Cf3 Cc6 3.Ab5 a6 4.Aa4 Cf6 5.0-0 Cxe4. Las negras toman el peón de e4 y lo devuelven más tarde para desarrollar rápido sus piezas.

## Más aperturas abiertas {apertura escocesa; defensa Petrov; gambito de rey; apertura vienesa; apertura de los cuatro caballos}

**Apertura escocesa** (C45): 1.e4 e5 2.Cf3 Cc6 3.d4 exd4 4.Cxd4. Las blancas abren el centro de inmediato y obtienen un juego de piezas libre; Kasparov la volvió a poner de moda en los años noventa. Con 4.Ac4 en lugar de 4.Cxd4 se convierte en el *gambito escocés* (C44).

**Defensa Petrov** (C42): 1.e4 e5 2.Cf3 Cf6. Las negras contraatacan en lugar de defender. Tras 3.Cxe5 deben jugar primero 3…d6: el inmediato 3…Cxe4? falla por 4.De2, y tras 4…Cf6?? 5.Cc6+ gana la dama con un jaque a la descubierta. La Petrov se considera especialmente sólida y propensa a las tablas.

**Gambito de rey** (C30): 1.e4 e5 2.f4. Las blancas sacrifican un peón para abrir la columna f y ocupar el centro con d4. Tras 2…exf4 (C33) surgen posiciones salvajes; las negras también pueden rehusar con 2…d5 (C31), el *contragambito Falkbeer*, o tranquilamente con 2…Ac5. En el siglo XIX el gambito de rey era la apertura por excelencia.

@s e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 | | | Apertura escocesa
@s e2e4 e7e5 f2f4 | | | Gambito de rey

**Apertura vienesa** (C25): 1.e4 e5 2.Cc3. Las blancas protegen e4 y preparan f4: un gambito de rey mejor preparado.

**Apertura de los cuatro caballos** (C47): 1.e4 e5 2.Cf3 Cc6 3.Cc3 Cf6. Ambos bandos desarrollan sus caballos de forma simétrica; tranquila, pero llena de trampas para el descuidado.

**Defensa Philidor** (C41): 1.e4 e5 2.Cf3 d6. Las negras protegen e5 con un peón, pero quedan algo apretadas.

# Las aperturas semiabiertas {aperturas semiabiertas}

Si las negras responden a 1.e4 con algo distinto de 1…e5, se habla de aperturas *semiabiertas*. Casi siempre surge un centro desequilibrado, y las negras buscan contrajuego en otro lugar distinto de donde juegan las blancas.

## La defensa siciliana {defensa siciliana; variante Najdorf; variante del dragón; variante Scheveningen; variante Sveshnikov}

**Defensa siciliana** (B20): 1.e4 c5. La respuesta más popular a 1.e4. Las negras luchan por d4 con un peón de flanco; tras 2.Cf3 y 3.d4 cambian su peón c por el peón d blanco y tienen luego dos peones centrales contra uno. Las blancas obtienen ventaja de desarrollo y de espacio; las negras, la columna c semiabierta y contrajuego en el flanco de dama. A menudo los dos bandos enrocan en flancos opuestos, y gana quien ataca primero.

**Variante Najdorf** (B90): 1.e4 c5 2.Cf3 d6 3.d4 cxd4 4.Cxd4 Cf6 5.Cc3 a6. La pequeña jugada de peón aleja las piezas blancas de b5 y prepara …e5 o …e6 y …b5. Fischer y Kasparov la jugaron toda su vida; se considera la apertura más investigada de todas. Contra 6.Ae3 las negras suelen responder 6…e5; contra 6.Ag5, 6…e6 con el peón envenenado …Db6.

**Variante del dragón** (B70): 1.e4 c5 2.Cf3 d6 3.d4 cxd4 4.Cxd4 Cf6 5.Cc3 g6. El alfil de g7 actúa por la gran diagonal como un dragón que escupe fuego. En el *ataque yugoslavo* con Ae3, f3, Dd2 y Ac4 (B77) las blancas enrocan largo y lanzan los peones hacia h4 y h5; las negras responden con un ataque por la columna c, a menudo con el sacrificio de calidad …Txc3.

@s e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 | | | Variante Najdorf
@s e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6 | | | Variante del dragón

**Variante Scheveningen** (B80): 1.e4 c5 2.Cf3 d6 3.d4 cxd4 4.Cxd4 Cf6 5.Cc3 e6. Un centro pequeño pero resistente con los peones en d6 y e6; las blancas atacan a menudo con g4 y g5, el *ataque Keres*.

**Variante Sveshnikov** (B33): 1.e4 c5 2.Cf3 Cc6 3.d4 cxd4 4.Cxd4 Cf6 5.Cc3 e5. Las negras aceptan un agujero en d5 y un peón retrasado en d6 y obtienen a cambio piezas activas y tiempo. Tras 6.Cdb5 d6 7.Ag5 a6 8.Ca3 b5 surgen posiciones en las que la dinámica lucha contra la estructura.

**Variante Taimanov** (B44): 1.e4 c5 2.Cf3 e6 3.d4 cxd4 4.Cxd4 Cc6. Flexible; el alfil de f8 y el peón de d7 esperan hasta que quede claro dónde deben estar.

Quien quiere evitar la siciliana abierta juega la *variante Alapin* (B22) con 1.e4 c5 2.c3, para levantar un centro de peones con d4; la *siciliana cerrada* (B23) con 2.Cc3; la *variante Rossolimo* (B30) con 2.Cf3 Cc6 3.Ab5, o el *gambito Morra* (B21) con 2.d4 cxd4 3.c3.

## La defensa francesa {defensa francesa; variante Winawer; variante del avance; variante Tarrasch}

**Defensa francesa** (C00): 1.e4 e6 2.d4 d5. Las negras atacan e4 y obtienen una sólida cadena de peones. Su defecto es el alfil de c8, que a menudo queda encerrado mucho tiempo detrás del peón de e6; su fuerza, los planes claros con …c5 y …f6 contra la cadena blanca.

**Variante del avance** (C02): 1.e4 e6 2.d4 d5 3.e5. Las blancas ganan espacio. Las negras atacan la base de la cadena con …c5 y llevan la dama a b6 y el caballo a c6 para asediar d4.

**Variante Winawer** (C15): 1.e4 e6 2.d4 d5 3.Cc3 Ab4. Tras 4.e5 c5 5.a3 Axc3+ 6.bxc3 las blancas tienen la pareja de alfiles y espacio, pero peones doblados; las negras atacan en el flanco de dama, las blancas en el de rey, por ejemplo con Dg4 contra el peón de g7.

@s e2e4 e7e6 d2d4 d7d5 e4e5 | | | Variante del avance
@s e2e4 e7e6 d2d4 d7d5 b1c3 f8b4 | | | Variante Winawer

**Variante clásica** (C11): 1.e4 e6 2.d4 d5 3.Cc3 Cf6. Las negras desarrollan y mantienen la presión sobre e4.

**Variante Tarrasch** (C03): 1.e4 e6 2.d4 d5 3.Cd2. Las blancas evitan la clavada …Ab4 y se guardan la opción de c3; tras …c5 suele surgir un peón de dama aislado.

**Variante Rubinstein** (C10): 1.e4 e6 2.d4 d5 3.Cc3 dxe4. Las negras ceden el centro para quedar tranquilas y seguras.

## La Caro-Kann y otras defensas {defensa Caro-Kann; defensa escandinava; defensa Alekhine; defensa Pirc; defensa moderna}

**Defensa Caro-Kann** (B12): 1.e4 c6 2.d4 d5. Tan sólida como la francesa, pero el alfil de c8 entra en juego antes de …e6. En la *variante clásica* (B18) con 3.Cc3 dxe4 4.Cxe4 Af5 las negras cambian un peón central y colocan el alfil en una casilla activa. Kárpov prefería 4…Cd7 (B17).

**Variante del avance** (B12): 1.e4 c6 2.d4 d5 3.e5. Las negras desarrollan el alfil a f5 antes de cerrar la cadena con …e6.

**Ataque Panov** (B13): 1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4. Las blancas juegan contra un peón de dama aislado o se quedan ellas mismas con uno, con juego de piezas activo.

@s e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 | | | Caro-Kann clásica
@s e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 | | | Defensa escandinava

**Defensa escandinava** (B01): 1.e4 d5 2.exd5 Dxd5 3.Cc3 Da5. Las negras pierden tiempo con la dama, pero obtienen una posición clara y sólida. Más moderna es 3…Dd6.

**Defensa Alekhine** (B04): 1.e4 Cf6 2.e5 Cd5 3.d4 d6 4.Cf3. Las negras atraen los peones blancos hacia delante para atacarlos después. En el *ataque de los cuatro peones* (B03) con 4.c4 Cb6 5.f4 las blancas aceptan el desafío.

**Defensa Pirc** (B07): 1.e4 d6 2.d4 Cf6 3.Cc3 g6. Las negras dejan al principio el centro a las blancas, colocan el alfil en g7 y atacan más tarde con …c5 o …e5. Lo más agudo es el *ataque austriaco* (B09) con 4.f4. La *defensa moderna* (B06) con 1.e4 g6 es aún más flexible.

# Las aperturas cerradas {aperturas cerradas}

Tras 1.d4 d5 se habla de aperturas *cerradas*: la estructura de peones es más firme, y la lucha, más lenta y más estratégica. Las blancas intentan casi siempre minar el centro negro con c4.

## El gambito de dama {gambito de dama; defensa ortodoxa; defensa Tarrasch}

**Gambito de dama** (D06): 1.d4 d5 2.c4. Las blancas ofrecen un peón para desviar del centro el peón de d5. No es un verdadero gambito, porque las blancas casi siempre recuperan el peón.

**Gambito de dama aceptado** (D20): 1.d4 d5 2.c4 dxc4. Las negras ceden el centro por un momento y juegan después …c5 y …e6; las blancas recuperan el peón con e3 y Axc4.

**Gambito de dama rehusado** (D30): 1.d4 d5 2.c4 e6. Las negras sostienen d5 con un peón. La *defensa ortodoxa* (D60) con 3.Cc3 Cf6 4.Ag5 Ae7 5.e3 0-0 6.Cf3 Cbd7 fue la apertura de los matches por el campeonato del mundo entre Capablanca y Alekhine; las negras se liberan con …c5 o …e5. En la *defensa Tartakower* (D58) colocan el alfil en b7 con …h6 y …b6.

**Variante del cambio** (D35): 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.cxd5 exd5. Surge la *estructura Carlsbad*, en la que las blancas debilitan a menudo los peones negros del flanco de dama con el ataque de minorías b4–b5.

@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 | | | Defensa ortodoxa
@s d2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 e7e6 | | | Defensa semieslava

**Defensa Tarrasch** (D32): 1.d4 d5 2.c4 e6 3.Cc3 c5. Las negras aceptan un peón de dama aislado y obtienen a cambio un juego de piezas libre.

## La eslava y la semieslava {defensa eslava; defensa semieslava; variante Merano}

**Defensa eslava** (D10): 1.d4 d5 2.c4 c6. Las negras sostienen d5 con el peón c y dejan libre el camino al alfil de c8. En la línea principal (D17) con 3.Cf3 Cf6 4.Cc3 dxc4 5.a4 Af5 las negras desarrollan el alfil activamente antes de jugar …e6.

**Defensa semieslava** (D43): 1.d4 d5 2.c4 c6 3.Cf3 Cf6 4.Cc3 e6. Las negras combinan ideas eslavas y ortodoxas. En la *variante Merano* (D47) con 5.e3 Cbd7 6.Ad3 dxc4 7.Axc4 b5 ganan tiempo contra el alfil y preparan …c5; el *sistema Botvinnik* (D44) con 5.Ag5 dxc4 lleva a las posiciones más agudas de esta apertura.

## Sistemas y contragambitos {sistema Londres; sistema Colle; apertura catalana; contragambito Albin}

**Sistema Londres** (D02): 1.d4 d5 2.Cf3 Cf6 3.Af4. Las blancas colocan las piezas según un esquema fijo, con Af4, e3, c3, Ad3 y Cbd2, casi sin importar lo que jueguen las negras. El esquema se aprende fácilmente y es popular entre jugadores de todos los niveles.

**Sistema Colle** (D05): 1.d4 d5 2.Cf3 Cf6 3.e3 e6 4.Ad3. Las blancas preparan el avance e4 y luego atacan al rey.

**Apertura catalana** (E01): 1.d4 Cf6 2.c4 e6 3.g3 d5 4.Ag2. El alfil en fianchetto presiona sobre el flanco de dama; las blancas suelen entregar el peón de c4 por un tiempo a cambio de una presión duradera. Kramnik y Carlsen ganaron muchas partidas con ella.

**Contragambito Albin** (D08): 1.d4 d5 2.c4 e5. Las negras sacrifican un peón a cambio de una cuña en d4; famosa es la trampa con …Ab4+ y …dxe3, que termina con una subpromoción a caballo.

# Las defensas indias {defensas indias}

Contra 1.d4 las negras responden hoy a menudo 1…Cf6. En lugar de ocupar el centro con peones, primero lo controlan con piezas y deciden su estructura de peones más tarde. Estas ideas de los hipermodernos marcan hasta hoy las aperturas tras 1.d4.

## La defensa india de rey {defensa india de rey; sistema clásico; variante Sämisch; ataque de los cuatro peones}

**Defensa india de rey** (E61): 1.d4 Cf6 2.c4 g6 3.Cc3 Ag7. Las negras dejan que las blancas levanten un gran centro con c4, d4 y e4 y lo atacan más tarde con …e5 o …c5.

**Sistema clásico** (E92): 1.d4 Cf6 2.c4 g6 3.Cc3 Ag7 4.e4 d6 5.Cf3 0-0 6.Ae2 e5. Tras 7.0-0 Cc6 8.d5 Ce7 las blancas cierran el centro y empieza una carrera: las blancas atacan en el flanco de dama con c5, las negras en el de rey con …f5, …f4 y …g5. Fischer y Kasparov ganaron así famosas partidas de ataque.

**Variante Sämisch** (E80): 1.d4 Cf6 2.c4 g6 3.Cc3 Ag7 4.e4 d6 5.f3. Las blancas apoyan e4 y preparan Ae3, Dd2 y a menudo el enroque largo con una avalancha de peones.

**Ataque de los cuatro peones** (E76): 1.d4 Cf6 2.c4 g6 3.Cc3 Ag7 4.e4 d6 5.f4. El mayor centro posible, pero también el más vulnerable.

@s d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 | | | Sistema clásico
@s d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 | | | Defensa nimzoindia

## La nimzoindia y la india de dama {defensa nimzoindia; defensa india de dama; defensa bogoindia}

**Defensa nimzoindia** (E20): 1.d4 Cf6 2.c4 e6 3.Cc3 Ab4. Las negras clavan el caballo y luchan por la casilla e4; a menudo entregan el alfil por el caballo y dañan la estructura de peones blanca. Las respuestas principales son la *variante Rubinstein* (E40) con 4.e3, la *variante clásica* (E32) con 4.Dc2, que busca conservar la pareja de alfiles sin peones doblados, y la *variante Sämisch* (E24) con 4.a3, en la que las blancas aceptan enseguida los peones doblados.

**Defensa india de dama** (E12): 1.d4 Cf6 2.c4 e6 3.Cf3 b6. El alfil va a b7 y controla e4 desde el lado. Contra el fianchetto con 4.g3 (E15) surgen posiciones tranquilas y sutiles.

**Defensa bogoindia** (E11): 1.d4 Cf6 2.c4 e6 3.Cf3 Ab4+. Una pariente de la nimzoindia cuando las blancas evitan Cc3.

## La Grünfeld, la Benoni y la holandesa {defensa Grünfeld; defensa Benoni; gambito Benko; defensa holandesa}

**Defensa Grünfeld** (D80): 1.d4 Cf6 2.c4 g6 3.Cc3 d5. Las negras dejan que las blancas levanten un gran centro de peones y lo atacan enseguida con piezas y peones. En la *variante del cambio* (D85) con 4.cxd5 Cxd5 5.e4 Cxc3 6.bxc3 Ag7, el alfil de g7 y la ruptura …c5 presionan sobre d4. Kasparov la jugó en muchas de sus partidas más importantes.

**Benoni moderna** (A70): 1.d4 Cf6 2.c4 c5 3.d5 e6 4.Cc3 exd5 5.cxd5 d6 6.e4 g6 7.Cf3 Ag7. Mayorías de peones desequilibradas: las blancas tienen la suya en el centro y empujan con e5; las negras, la suya en el flanco de dama con …b5. Una lucha a vida o muerte.

**Gambito Benko** (A57): 1.d4 Cf6 2.c4 c5 3.d5 b5. Las negras sacrifican un peón a cambio de una presión duradera sobre las columnas a y b; a menudo esa presión dura hasta el final.

@s d2d4 g8f6 c2c4 g7g6 b1c3 d7d5 | | | Defensa Grünfeld
@s d2d4 f7f5 | | | Defensa holandesa

**Defensa holandesa** (A80): 1.d4 f5. Las negras luchan por e4 con el peón f y preparan un ataque en el flanco de rey, pero debilitan a su rey. Se distinguen el *sistema Leningrado* con …g6 y …Ag7 y el *Stonewall* con los peones en f5, e6, d5 y c6.

# Las aperturas de flanco {aperturas de flanco}

No todas las aperturas empiezan con un peón central. En las *aperturas de flanco* las blancas controlan al principio el centro desde el lado y se mantienen flexibles; a menudo la partida se convierte después en un gambito de dama o en una posición india con colores invertidos.

## La inglesa, la Réti y el ataque indio de rey {apertura inglesa; apertura Réti; ataque indio de rey}

**Apertura inglesa** (A10): 1.c4. Las blancas controlan d5 desde el lado. Tras 1…e5 (A20) surge una siciliana con colores invertidos y un tiempo de más para las blancas; tras 1…c5 (A30), la *variante simétrica*. Botvinnik y Kasparov hicieron de la inglesa un arma de la élite mundial.

**Apertura Réti** (A09): 1.Cf3 d5 2.c4. Las blancas atacan el centro negro desde el flanco, muy en el espíritu de los hipermodernos en torno a Richard Réti.

**Ataque indio de rey** (A07): 1.Cf3 d5 2.g3. Las blancas juegan Ag2, 0-0, d3, Cbd2 y e4, un esquema que funciona contra casi todo y que a menudo lleva a un ataque en el flanco de rey. Fischer también lo empleaba contra la francesa con 1.e4 e6 2.d3.

**Apertura Bird** (A02): 1.f4 y el **ataque Nimzo-Larsen** (A01): 1.b3 son más raros, pero no peores que su fama.

@s c2c4 e7e5 | | | Apertura inglesa
@s g1f3 d7d5 c2c4 | | | Apertura Réti

## Los gambitos {gambito}

Un *gambito* es una apertura en la que se sacrifica material, casi siempre un peón, para desarrollarse más rápido o atacar. Famosos son el gambito de rey, el gambito Evans y el gambito escocés; el *gambito danés* (C21) con 1.e4 e5 2.d4 exd4 3.c3 entrega incluso dos peones. El gambito de dama, en cambio, no es un sacrificio real, porque las blancas casi siempre recuperan el peón. Frente a un gambito: toma el material solo si puedes conservarlo, y devuélvelo en el momento adecuado para recuperar el desarrollo.
`,
  ecoTitle: 'Todas las aperturas',
  ecoIntro: `
La *Encyclopaedia of Chess Openings* clasifica todas las aperturas en cinco volúmenes, con códigos de A00 a E99:

| Volumen | Contenido |
| A | Aperturas de flanco, respuestas raras a 1.d4, Benoni y holandesa |
| B | Aperturas semiabiertas, salvo la francesa |
| C | Aperturas abiertas y defensa francesa |
| D | Aperturas cerradas y Grünfeld |
| E | Defensas indias |

Las páginas siguientes recogen las {n} familias de aperturas que reconoce Marble Chess: cada una con un diagrama de su forma básica, sus códigos, sus jugadas y el número de sus variantes con nombre, seguida de las propias variantes con sus jugadas. Estas empiezan donde termina la forma básica.
`,
};
