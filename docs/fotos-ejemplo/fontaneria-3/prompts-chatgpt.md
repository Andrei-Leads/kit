# Prompts de ChatGPT · fotos de ejemplo de `fontaneria-3` «La furgoneta»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «antes», luego el «después»). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `3.<m>.png` (por ejemplo `3.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/fontaneria-3/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «La furgoneta» es una web de urgencias **cálida y de barrio**: fondo arena (`#f3ece0`), primario azul marino de azulejo (`#1f3a6b`), foto a sangre en el hero, reseñas grandes. Las fotos cuentan **la calle y las casas de Sevilla**, con el fontanero llegando. Ficha de estilo de la entrega de Claude Design: **sol de tarde bajo y rasante**, a la altura de los ojos, color cálido con algo de grano; calle sevillana con **zócalo de azulejo, cancela de forja, macetas, cal y albero**. **Sin caras** (de espaldas o desenfocadas; como mucho antebrazos), sin matrículas ni rótulos legibles, sin monumentos ni tópicos.

**Registros:**

- **Sesión profesional** (hero y furgoneta abierta): las hace un fotógrafo que la empresa contrató para su web, a última hora de la tarde. Natural, nada de anuncio ni de película.
- **Móvil** (servicios y trabajos): las hace uno de los hermanos con su iPhone en cada aviso, para mandarlas por WhatsApp. Como trabajan hasta tarde, muchas salen con el sol bajo de la tarde entrando por una ventana o un patio. El color cálido sale de esa luz, no de un filtro.

Ubicación de los datos de ejemplo: Sevilla (Triana, Los Remedios) y el Aljarafe (Tomares, Camas, Bormujos): casas de patio, pisos de los 60, bares de barrio, azoteas con tendedero.

Tres cosas propias de este template:

- **Hero muy ancho que se recorta en vertical.** Se pide en 4:3; en escritorio sale apaisado y en móvil se recorta en vertical tomando la franja central con el foco algo bajo (`center 70%`). La furgoneta y la figura van **en el centro del ancho y en la mitad baja**; arriba, aire (fachada, cielo no) para el texto.
- **Casi todo es vertical 4:5**, y las fotos de los trabajos se ven además **a sangre arriba de cada ficha** (muy apaisadas): motivo centrado.
- **Antes/después** en el patio de vecinos: mismo encuadre.

Cada ficha cambia a propósito de espacio (calle, patio, azotea, baño, bar) y de lado del sol, para que la serie no parezca dieciséis veces la misma foto.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 3.1 | `hero-calle.webp` | **Foto ancla.** Furgoneta blanca con franja azul y sin rótulo junto a un portal con zócalo de azulejo en Triana; puerta abierta, caja de herramientas en el escalón y una figura de espaldas, desenfocada, entrando | 4:3 (se ve 3:2) | Sesión profesional |
| 3.2 | `portal-cancela.webp` | Cancela de forja abierta y zaguán con zócalo de azulejo | 4:5 | Móvil |
| 3.3 | `furgoneta-puerta.webp` | Puerta lateral abierta de una furgoneta con estanterías, tubos y herramientas | 4:5 | Sesión profesional |
| 3.4 | `fuga.webp` | Tubería de cobre bajo un fregadero de mármol, luz de tarde | 4:5 | Móvil |
| 3.5 | `desatasco.webp` | Arqueta de patio andaluz abierta, macetas alrededor | 4:5 | Móvil |
| 3.6 | `termo.webp` | Termo en una azotea con tendedero, sol rasante | 4:5 | Móvil |
| 3.7 | `cisterna.webp` | Baño antiguo con cisterna alta de cadena y grifo de latón | 4:5 | Móvil |
| 3.8 | `bano-mayores.webp` | Plato de ducha extraplano con barra de apoyo y asiento abatible, luz de ventana de patio | 4:5 | Móvil |
| 3.9 | `manos-llave.webp` | Antebrazo desenfocado cerrando una llave de paso en un zaguán | 4:5 | Móvil |
| 3.10 | `aljibe.webp` | Bomba de agua en un patio de casa antigua | 4:5 | Móvil |
| 3.11 | `trabajo-patio-antes.webp` | **Antes:** patio de vecinos con la bajante vieja manchada | 4:5 | Móvil |
| 3.12 | `trabajo-patio.webp` | **Después:** el mismo patio con la bajante nueva de PVC | 4:5 | Móvil |
| 3.13 | `trabajo-bar.webp` | Barra de bar de barrio con fregadero renovado, sin gente | 4:5 | Móvil |
| 3.14 | `trabajo-azotea.webp` | Azotea con tuberías nuevas y tendedero | 4:5 | Móvil |
| 3.15 | `trabajo-bano.webp` | Baño de un piso de Camas adaptado, toalla colgada en la barra | 4:5 | Móvil |
| 3.16 | `trabajo-aljibe.webp` | Cuarto del aljibe con bomba nueva y tubería de presión | 4:5 | Móvil |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de una empresa familiar de fontanería de Sevilla (España). Estas reglas valen para toda la serie. La escena concreta (quién hace la foto, plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto REAL en las calles y casas corrientes de Sevilla y su área. Nada de estudio, bodegón ni render.
- Hay dos registros y la escena dice cuál toca:
  · MÓVIL: la hace uno de los fontaneros con su iPhone (16, 17 o 18) durante o al terminar un aviso, para mandarla por WhatsApp. Modo foto estándar, sin modo retrato ni filtros, gran profundidad de campo, procesado de móvil natural; encuadre hecho a mano, quizá un poco torcido.
  · SESIÓN PROFESIONAL: la hace un fotógrafo que la empresa contrató para su web. Cuidada pero natural: nada de anuncio ni de cine.
- SOL DE TARDE, BAJO Y RASANTE: luz cálida de última hora que entra de lado (por la calle, un patio o una ventana), sombras largas y suaves. Sin flash ni luz artificial.

COLOR
- Cálido y natural: cal blanca dorada por el sol, azulejo azul y amarillo de zócalo, albero, verdes de macetas. Saturación natural, algo de ruido de móvil en las sombras.
- Nada de gradación verdeazulada y naranja ni aspecto de filtro de película.

MATERIA
- Sevilla de barrio: zócalos de azulejo, cancelas y rejas de forja negra, macetas de barro con geranios, paredes encaladas, suelos de mármol gastado o barro, azoteas con tendedero. Fontanería real: cobre, multicapa, PVC gris, llaves de latón.

PROHIBIDO EN ESTA SERIE
- Caras: las personas, solo de espaldas o desenfocadas, o solo antebrazos. Reflejos de personas.
- Matrículas, rótulos, números de portal, logos o texto legibles.
- Monumentos, la Giralda, el río, tópicos de postal (flamenco, toros, naranjos de postal).
- Cielo azul ocupando mucho espacio.
- Aspecto de cine, anuncio o banco de imágenes: rayos de luz, niebla, viñeteado, bokeh exagerado, filtros, render 3D.
- Collage o varios paneles: una única fotografía.

COMPOSICIÓN (la web recorta la foto)
- El motivo principal CENTRADO con aire alrededor; nada importante en los bordes.
- La proporción la indica cada escena.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Ficha 3.1 · `hero-calle.webp`

**Dónde sale:** portada (hero) a sangre e imagen de Open Graph; en móvil se recorta en vertical (centro del ancho, foco al 70 % del alto). Es la **foto ancla**.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo que la empresa contrató para su web, en una calle estrecha de Triana, a última hora de la tarde, cuando uno de los hermanos llega a un aviso.

PLANO: desde la acera de enfrente, a la altura de los ojos, de frente al portal.

OBJETO: una furgoneta mediana BLANCA con una franja azul marino lisa en el costado y SIN rótulos, aparcada junto al portal, con la puerta lateral abierta. En el escalón del portal, una caja de herramientas gris. Un hombre de ESPALDAS, con camiseta azul marino y pantalón de trabajo, entra por el portal, algo desenfocado por el movimiento. Sin cara.

ESPACIO: fachada encalada con zócalo de azulejo sevillano azul y amarillo, cancela de forja negra abierta, dos macetas con geranios. Calle de adoquín. La matrícula no se ve.

LUZ: sol bajo de tarde desde la IZQUIERDA, rasante por la calle, que dora la cal y alarga las sombras.

COMPOSICIÓN: la furgoneta y el portal en el CENTRO del ancho y en la MITAD BAJA de la imagen; la mitad de arriba, fachada tranquila (balcones, cal) para poner texto encima. Nada importante en los bordes.
```

---

### Ficha 3.2 · `portal-cancela.webp`

**Dónde sale:** galería (pieza con foto del bento de la home).

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone al llegar a una casa de Los Remedios.

PLANO: desde la acera, frontal a la cancela, a la altura de los ojos.

OBJETO: una cancela de forja negra abierta hacia dentro y, detrás, un zaguán con zócalo de azulejo azul y blanco y suelo de mármol gastado; al fondo, la luz de un patio con macetas.

LUZ: sol de tarde que entra por la calle desde la DERECHA y dibuja la sombra de la reja en el suelo del zaguán.

COMPOSICIÓN: la cancela centrada; nada importante en los bordes.
```

---

### Ficha 3.3 · `furgoneta-puerta.webp`

**Dónde sale:** página /empresa (se ve a sangre: motivo centrado).

```
Fotografía VERTICAL 4:5, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa en la misma tarde que el hero.

PLANO: frontal a la puerta lateral abierta de la furgoneta, a un metro y medio.

OBJETO: el interior de la furgoneta blanca: estanterías metálicas grises con cajas de plástico ordenadas sin etiquetas legibles, tubos de cobre y de multicapa en un soporte, una manguera enrollada y una caja de herramientas.

LUZ: sol bajo de tarde desde la IZQUIERDA que entra en la furgoneta.

COMPOSICIÓN: el hueco de la puerta centrado; nada importante en los bordes.
```

---

### Ficha 3.4 · `fuga.webp`

**Dónde sale:** servicio «Fugas de agua».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en la cocina de un piso de Triana, al reparar una fuga.

PLANO: de cerca, agachado ante el mueble abierto bajo el fregadero.

OBJETO: tuberías de cobre con un codo recién soldado, aún brillante, bajo un fregadero de mármol blanco antiguo; una bayeta azul en el suelo del mueble.

LUZ: sol de tarde que entra por la ventana de la cocina desde la DERECHA y llega rasante al hueco.

COMPOSICIÓN: el codo nuevo en el centro; nada importante en los bordes.
```

---

### Ficha 3.5 · `desatasco.webp`

**Dónde sale:** servicio «Desatascos».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en el patio de una casa de Tomares, al terminar un desatasco.

PLANO: desde arriba, de pie junto a la arqueta.

OBJETO: una arqueta abierta en un suelo de barro, con la tapa de hierro apoyada al lado y el agua limpia corriendo al fondo. Alrededor, macetas de barro con geranios y una pared encalada con zócalo de azulejo.

LUZ: sol de tarde que entra en el patio desde la IZQUIERDA.

COMPOSICIÓN: la arqueta en el centro; nada importante en los bordes.
```

---

### Ficha 3.6 · `termo.webp`

**Dónde sale:** servicio «Termos y calentadores».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en la azotea de un bloque de Camas, al cambiar un termo.

PLANO: frontal al cuartillo de la azotea, a la altura de los ojos.

OBJETO: un termo eléctrico blanco nuevo, liso y sin logos, colgado en la pared encalada de un cuartillo abierto, con sus latiguillos; delante, un tendedero de cuerdas con dos sábanas blancas.

LUZ: sol muy bajo de tarde desde la DERECHA, rasante, que tiñe la cal de dorado.

COMPOSICIÓN: el termo centrado; nada de cielo arriba (pared y sábanas).
```

---

### Ficha 3.7 · `cisterna.webp`

**Dónde sale:** servicio «Cisternas y grifería».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en el baño de una casa antigua de Triana, al reparar la cisterna.

PLANO: frontal, a la altura del pecho.

OBJETO: un inodoro antiguo con cisterna alta de porcelana y cadena con tirador, y al lado un lavabo con grifo de latón de dos maneras.

ESPACIO: azulejo blanco biselado hasta media pared, una ventana pequeña.

LUZ: sol de tarde por esa ventana, desde la IZQUIERDA.

COMPOSICIÓN: la cisterna y el inodoro centrados; nada importante en los bordes.
```

---

### Ficha 3.8 · `bano-mayores.webp`

**Dónde sale:** servicio «Baño para mayores».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en un piso de Los Remedios al terminar de cambiar la bañera por un plato.

PLANO: frontal a la ducha, desde la puerta del baño.

OBJETO: un plato de ducha extraplano blanco a ras de suelo, una barra de apoyo de acero en la pared y un asiento abatible blanco plegado, mampara fija de cristal transparente.

LUZ: luz de tarde de una ventana de patio desde la DERECHA.

COMPOSICIÓN: la ducha centrada; nada importante en los bordes.
```

---

### Ficha 3.9 · `manos-llave.webp`

**Dónde sale:** servicio «Casas antiguas».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace un hermano con su iPhone mientras el otro cierra la llave general de una casa antigua.

PLANO: de cerca, a la altura de la llave.

OBJETO: una llave de paso de latón viejo en la pared de un zaguán con zócalo de azulejo; un antebrazo con la manga remangada la está girando, algo desenfocado por el movimiento. Solo antebrazo y mano.

LUZ: sol de tarde que entra desde la calle por la IZQUIERDA.

COMPOSICIÓN: la llave en el centro.
```

---

### Ficha 3.10 · `aljibe.webp`

**Dónde sale:** servicio «Bombas y aljibes».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en el patio de una casa antigua de Bormujos.

PLANO: frontal, algo picado.

OBJETO: una bomba de agua azul pequeña sin logos sobre una base de obra, con su calderín y tuberías de presión, junto a la tapa del aljibe en el suelo de barro.

LUZ: sol de tarde desde la DERECHA.

COMPOSICIÓN: la bomba centrada; nada importante en los bordes.
```

---

### Fichas 3.11 y 3.12 · `trabajo-patio-antes.webp` y `trabajo-patio.webp` (misma conversación)

**Dónde salen:** primer trabajo (bajante del patio de vecinos), con el «antes» en un deslizador; el «después» también se ve a sangre arriba de la ficha. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone al llegar al patio de vecinos de un bloque de Triana.

PLANO: frontal a la pared del patio, desde el centro.

OBJETO: una bajante vieja de fibrocemento gris recorriendo la pared encalada de arriba abajo, con una mancha de humedad negra y verdosa alrededor de una junta rota.

ESPACIO: patio con macetas en el suelo y balcones con ropa tendida arriba.

LUZ: sol de tarde que entra en diagonal desde ARRIBA a la izquierda.

COMPOSICIÓN: la bajante en el centro.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía VERTICAL 4:5.

CAMBIOS: la bajante vieja ya no está: ahora hay una bajante nueva de PVC gris con sus abrazaderas, y la pared está limpia y encalada sin manchas. Macetas, balcones y luz, igual.
```

---

### Ficha 3.13 · `trabajo-bar.webp`

**Dónde sale:** segundo trabajo.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en un bar de barrio de Los Remedios, antes de abrir, al dejar el fregadero nuevo.

PLANO: desde detrás de la barra, a la altura de los ojos.

OBJETO: un fregadero de acero inoxidable nuevo con grifo de caño alto bajo la barra de un bar; vasos boca abajo en un escurridor. Sin botellas con etiquetas legibles.

ESPACIO: azulejo de zócalo sevillano en la pared, barra de mármol, nadie.

LUZ: sol de tarde que entra por la puerta del bar desde la IZQUIERDA.

COMPOSICIÓN: el fregadero en el centro.
```

---

### Ficha 3.14 · `trabajo-azotea.webp`

**Dónde sale:** tercer trabajo.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en la azotea de un bloque de Camas, al renovar las tuberías.

PLANO: a la altura de los ojos, en diagonal a lo largo del pretil.

OBJETO: tuberías multicapa nuevas grises sujetas con abrazaderas a lo largo del pretil encalado de una azotea, con un tendedero de cuerdas y pinzas de colores apagados.

LUZ: sol bajo de tarde desde la DERECHA, sombras largas de las cuerdas.

COMPOSICIÓN: las tuberías atraviesan el centro; poco cielo.
```

---

### Ficha 3.15 · `trabajo-bano.webp`

**Dónde sale:** cuarto trabajo.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en un piso de Camas, al terminar de adaptar el baño para una señora mayor.

PLANO: desde la puerta del baño, a la altura del pecho.

OBJETO: plato de ducha a ras de suelo, barra de apoyo de acero con una toalla azul celeste colgada, asiento abatible, inodoro al lado con otra barra.

LUZ: sol de tarde por una ventana pequeña desde la IZQUIERDA.

COMPOSICIÓN: la ducha centrada; nada importante en los bordes.
```

---

### Ficha 3.16 · `trabajo-aljibe.webp`

**Dónde sale:** quinto trabajo.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace uno de los hermanos con su iPhone en el cuarto del aljibe de un chalé de Tomares, al cambiar la bomba.

PLANO: frontal, desde la puerta del cuarto.

OBJETO: una bomba de agua nueva sin logos con su calderín y tubería de presión de cobre y multicapa, todo ordenado en la pared encalada; el suelo de cemento limpio.

LUZ: sol de tarde que entra por la puerta del cuarto desde ATRÁS a la izquierda.

COMPOSICIÓN: la bomba centrada.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/fontaneria/fontaneria-3/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas fontaneria-3`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
