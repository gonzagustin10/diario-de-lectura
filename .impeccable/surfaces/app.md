---
version: 1
slug: "app"
primary_target: "app"
related_targets: []
---

# Surface brief: Diario de lectura (app completa)

Scope: todas las pantallas de la app (login, Hoy, Diario, Biblioteca, buscador, libro, Repaso).
Mode: Operate.
Audience: lector argentino que anota 1 a 5 minutos al terminar de leer, muchas veces desde el celular.
Job: registrar el concepto del día sin fricción y volver a encontrarlo después.
Proof: datos de ejemplo solo en estados vacíos y tests; nunca inventar entradas del usuario.
Constraints: solo español (voseo), sin lector de libros, sin Google login, contraste AA, uso con una mano.
Open decisions: ninguno.

## Direction contract

THESIS: Cada día que leés queda estampado. El producto es una ficha de préstamo de biblioteca: la fecha en sello de goma es la unidad visual y de navegación. Rechaza el "tracker de lectura" con barras de progreso, estrellas y gamificación.

OWN-WORLD: Ficha y papeleta de préstamo de biblioteca popular argentina. Fondo gris-azulado frío de cartulina de archivo (no crema), tarjetas blancas con reglas finas impresas, riel de navegación en violeta tinta profundo que es el color comprometido del shell. Un solo violeta vivo de acción que aparece únicamente en lo que se puede tocar. Sellos de fecha en tinta índigo oscuro, rotados un par de grados, con doble borde; rojo de sello solo para "hoy", vencido y acciones destructivas. Estados de libro: por leer gris azulado, leyendo violeta, terminado verde de sello. Tipografía: Public Sans para todo el texto, Barlow Condensed en peso 700 solo para los números y meses de los sellos. Sin serif, sin terracota, sin papel crema.

STORY: Abro la app, veo la fecha de hoy ya sellada arriba y un cuadro grande para escribir. Elijo libro (el que estoy leyendo ya viene seleccionado), escribo lo que me quedó, guardo y el sello de hoy golpea una vez. Después puedo recorrer los días sellados en el Diario, buscar un concepto por palabra o etiqueta y repasar la semana.

FIRST VIEWPORT: Escritorio: riel violeta a la izquierda (Hoy, Diario, Biblioteca, Repaso, y abajo la cuenta). A la derecha, una cabecera con el sello de hoy (día, mes, año) y la tira de los últimos 7 días con los días escritos marcados con sello; debajo, el formulario de entrada de hoy (libro, texto, páginas, etiquetas, Guardar), y a su costado las entradas ya escritas hoy. Celular: barra inferior con las mismas 4 secciones, sello arriba, formulario a ancho completo, botón Guardar pegado al pulgar. Acción primaria: Guardar entrada.

FORM: Papeleta de préstamo con sellos de fecha. Candidato 5 de mi lista de siete (1 cuaderno rayado, 2 taco de almanaque, 3 ficha bibliográfica, 4 colección de bolsilibros, 5 papeleta de préstamo con sellos, 6 libro diario contable, 7 boleto de colectivo). seed: 08f17dcbb2a676abe62397805ef18f91

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
