# Prompts de ChatGPT · fotos de ejemplo de `reformas-1` «Antes y después»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «después», luego el «antes» editando la misma imagen). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `1.<m>.png` (por ejemplo `1.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/reformas-1/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «Antes y después» es una web de reformas (tipo proyecto) cuyo **hero es un deslizador antes/después**: fondo crema (`#f6f1e9`), primario añil de azulejo (`#2c4a6b`). Las fotos son **parejas de la misma estancia antes y después de la reforma**. Ficha de estilo de la entrega de Claude Design: **luz de mañana de ventana lateral**, gran angular suave a 1,5 m, **verticales rectas**, interiores mediterráneos, **sin personas**.

**Regla de oro del template:** cada pareja se hace desde el mismo punto y a la misma altura. **Primero el «después»** y, **editando esa misma imagen** en la misma conversación, el «antes» (la versión de 1985). Así el deslizador encaja al milímetro.

**Registros:**

- **Sesión profesional** (la pareja del hero y las dos de /empresa): las hace un fotógrafo que la empresa contrató para su web.
- **Móvil** (el resto): las hace el jefe de obra con su iPhone, desde el mismo punto el día de la visita y el día de la entrega. Recto y cuidado, pero de móvil.

Ubicación de los datos de ejemplo: Valencia (Benimaclet, Russafa, Campanar, El Cabanyal) y Mislata: pisos de los 70 y 80, terrazo, gotelé, cocinas cerradas.

Tres cosas propias de este template:

- **Cuatro parejas antes/después** (baño del hero, cocina, salón, ducha): «después» primero, «antes» editando la misma imagen.
- **El «antes» es 1985**: azulejo beis con cenefa, grifería de dos mandos, gotelé, terrazo gastado, formica. Limpio pero viejo: nada de suciedad exagerada.
- **Verticales rectas** en todas: el deslizador las compara línea a línea.

Cada ficha cambia a propósito de estancia y lado de la ventana, para que la serie no parezca dieciséis veces la misma foto.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 1.1 | `hero-despues.webp` | **Después (foto ancla):** baño de 5 m² reformado, plato extraplano, mampara, ventana a la izquierda | 4:3 | Sesión profesional |
| 1.2 | `hero-antes.webp` | **Antes:** el mismo baño en 1985: bañera, azulejo beis con cenefa, grifería de dos mandos | 4:3 | Sesión profesional |
| 1.3 | `cocina-despues.webp` | **Después:** cocina en L abierta con encimera de cuarzo | 4:3 | Móvil |
| 1.4 | `cocina-antes.webp` | **Antes:** la misma cocina cerrada, alicatada hasta el techo | 4:3 | Móvil |
| 1.5 | `salon-despues.webp` | **Después:** salón sin tabique con suelo de porcelánico | 4:3 | Móvil |
| 1.6 | `salon-antes.webp` | **Antes:** el mismo salón con tabique, gotelé y terrazo gastado | 4:3 | Móvil |
| 1.7 | `ducha-despues.webp` | **Después:** plato extraplano con mampara | 4:3 | Móvil |
| 1.8 | `ducha-antes.webp` | **Antes:** la misma zona con bañera de chapa | 4:3 | Móvil |
| 1.9 | `terrazo-despues.webp` | Pasillo con terrazo pulido | 4:3 | Móvil |
| 1.10 | `servicio-bano.webp` | Detalle de grifería y azulejo | 4:3 | Móvil |
| 1.11 | `servicio-cocina.webp` | Encimera y frentes | 4:3 | Móvil |
| 1.12 | `servicio-integral.webp` | Salón terminado visto desde el pasillo | 4:3 | Móvil |
| 1.13 | `servicio-ducha.webp` | Plato de ducha con desagüe lineal | 4:3 | Móvil |
| 1.14 | `servicio-suelos.webp` | Gres colocado, junta fina | 4:3 | Móvil |
| 1.15 | `obra-detalle.webp` | Nivel y llana sobre una mesa de obra junto a una ventana | 4:3 (se ve 3:2) | Sesión profesional |
| 1.16 | `obra-material.webp` | Muestras de azulejo sobre una encimera | 4:3 (se ve 3:2) | Sesión profesional |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de una empresa de reformas de Valencia (España) que enseña cada obra con su antes y su después. Estas reglas valen para toda la serie. La escena concreta (quién hace la foto, plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto REAL de un piso español corriente, reformado o antes de la reforma. Nada de estudio, catálogo ni render.
- Hay dos registros y la escena dice cuál toca:
  · MÓVIL: la hace el jefe de obra con su iPhone (16, 17 o 18) desde el mismo punto el día de la visita y el de la entrega. Modo foto estándar (gran angular suave), sin modo retrato ni filtros, gran profundidad de campo, procesado de móvil natural. Recto y cuidado, pero de móvil.
  · SESIÓN PROFESIONAL: la hace un fotógrafo que la empresa contrató para su web. Limpia y natural, nada de anuncio ni de revista.
- LUZ DE MAÑANA DE UNA VENTANA LATERAL (la escena dice de qué lado), suave, sin flash ni luz artificial de color.

PLANO
- A 1,5 m de altura, VERTICALES RECTAS, cámara nivelada, encuadre amplio de la estancia.

COLOR
- Natural y mediterráneo: blancos cálidos, cal, azulejo, terrazo, roble claro, cuarzo. Saturación natural.

PROHIBIDO EN ESTA SERIE
- Personas o partes del cuerpo; reflejos de personas en espejos o cristales.
- Texto, logos, marcas o etiquetas legibles.
- En el «antes», suciedad exagerada, ruina o abandono: es un piso viejo pero cuidado.
- Decoración de revista, plantas de atrezo por todas partes, enchufes americanos.
- Aspecto de cine, anuncio o banco de imágenes: viñeteado, bokeh, filtros, HDR exagerado, render 3D.
- Collage o varios paneles: una única fotografía.

COMPOSICIÓN (la web recorta la foto)
- La estancia CENTRADA; nada importante en los bordes.
- La proporción la indica cada escena.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Fichas 1.1 y 1.2 · `hero-despues.webp` y `hero-antes.webp` (misma conversación)

**Dónde salen:** portada (deslizador antes/después), primer trabajo e imagen de Open Graph. El «después» es la **foto ancla**. **Primero el «después» y luego, editando esa misma imagen, el «antes».**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL. Es la foto «DESPUÉS» de una pareja antes/después; luego te pediré que la edites para hacer el «antes».

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa en un baño de 5 m² de un piso de Benimaclet, el día de la entrega.

PLANO: desde la puerta del baño, a 1,5 m, frontal a la pared de la ducha, verticales rectas.

OBJETO: un baño reformado: al fondo, un plato de ducha extraplano blanco con mampara fija de cristal transparente y grifería de ducha negra mate; a la derecha, un mueble de lavabo de roble suspendido con lavabo blanco y espejo redondo (sin reflejos de nadie). Azulejo blanco rectangular en horizontal, suelo de porcelánico gris claro.

LUZ: luz de mañana de una ventana pequeña a la IZQUIERDA.

COMPOSICIÓN: la ducha centrada; el mueble a la derecha; nada importante en los bordes.
```

Después, en la misma conversación:

```
Ahora edita ESA MISMA imagen para hacer la foto «ANTES»: exactamente el mismo encuadre, la misma altura y la misma luz, como si la cámara no se hubiera movido; solo cambia lo que te digo. Fotografía horizontal 4:3.

CAMBIOS: el mismo baño en 1985: en lugar del plato, una bañera de chapa esmaltada blanca con una cortina de plástico; azulejo BEIS con una cenefa de flores marrones a media altura; grifería de dos mandos cromada; un lavabo de pie blanco con un espejo rectangular de marco dorado; suelo de baldosa marrón. Limpio, pero viejo. Ventana y luz, iguales.
```

---

### Fichas 1.3 y 1.4 · `cocina-despues.webp` y `cocina-antes.webp` (misma conversación)

**Dónde salen:** segundo trabajo (cocina), con el deslizador. **Primero el «después» y luego, editando esa misma imagen, el «antes».**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL. Es la foto «DESPUÉS» de una pareja antes/después; luego te pediré que la edites para hacer el «antes».

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un piso de Russafa, el día de la entrega.

PLANO: desde el salón, a 1,5 m, frontal a la cocina, verticales rectas.

OBJETO: una cocina en L ABIERTA al salón, con muebles blancos lisos, encimera de cuarzo blanco y una barra de roble que hace de frontera con el salón; suelo de porcelánico claro continuo.

LUZ: luz de mañana de una ventana a la DERECHA.

COMPOSICIÓN: la cocina centrada.
```

Después, en la misma conversación:

```
Ahora edita ESA MISMA imagen para hacer la foto «ANTES»: exactamente el mismo encuadre, la misma altura y la misma luz, como si la cámara no se hubiera movido; solo cambia lo que te digo. Fotografía horizontal 4:3.

CAMBIOS: la misma vista en 1985: un tabique con una puerta separa la cocina del salón; a través de la puerta abierta se ve la cocina cerrada, alicatada hasta el techo con azulejo blanco con dibujos, muebles de formica. Suelo de terrazo. Ventana y luz, iguales.
```

---

### Fichas 1.5 y 1.6 · `salon-despues.webp` y `salon-antes.webp` (misma conversación)

**Dónde salen:** tercer trabajo (salón), con el deslizador. **Primero el «después» y luego, editando esa misma imagen, el «antes».**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL. Es la foto «DESPUÉS» de una pareja antes/después; luego te pediré que la edites para hacer el «antes».

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un piso de Campanar.

PLANO: desde la esquina del salón, a 1,5 m, verticales rectas.

OBJETO: un salón amplio, sin tabique, con paredes lisas blancas, suelo de porcelánico imitación madera clara y un sofá gris. Puerta de balcón al fondo.

LUZ: luz de mañana del balcón, desde el FONDO a la izquierda.

COMPOSICIÓN: el salón centrado.
```

Después, en la misma conversación:

```
Ahora edita ESA MISMA imagen para hacer la foto «ANTES»: exactamente el mismo encuadre, la misma altura y la misma luz, como si la cámara no se hubiera movido; solo cambia lo que te digo. Fotografía horizontal 4:3.

CAMBIOS: el mismo salón en 1985: un tabique con puerta lo divide en dos; paredes de gotelé color melocotón, suelo de terrazo gastado, un mueble bar de madera oscura. Balcón y luz, iguales.
```

---

### Fichas 1.7 y 1.8 · `ducha-despues.webp` y `ducha-antes.webp` (misma conversación)

**Dónde salen:** cuarto trabajo (ducha), con el deslizador. **Primero el «después» y luego, editando esa misma imagen, el «antes».**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL. Es la foto «DESPUÉS» de una pareja antes/después; luego te pediré que la edites para hacer el «antes».

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un piso de Mislata.

PLANO: frontal a la zona de la ducha, a 1,5 m.

OBJETO: un plato de ducha extraplano de resina blanca con mampara corredera de cristal transparente, grifería termostática cromada, azulejo blanco grande. Barra de apoyo.

LUZ: luz de mañana de una ventana a la DERECHA.

COMPOSICIÓN: la ducha centrada.
```

Después, en la misma conversación:

```
Ahora edita ESA MISMA imagen para hacer la foto «ANTES»: exactamente el mismo encuadre, la misma altura y la misma luz, como si la cámara no se hubiera movido; solo cambia lo que te digo. Fotografía horizontal 4:3.

CAMBIOS: la misma zona en 1985: una bañera de chapa esmaltada con un escalón alto, azulejo beis con cenefa y una cortina de plástico. Ventana y luz, iguales.
```

---

### Ficha 1.9 · `terrazo-despues.webp`

**Dónde sale:** quinto trabajo (sin «antes»).

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un piso de El Cabanyal.

PLANO: a lo largo del pasillo, a 1,5 m, centrado.

OBJETO: un pasillo con el suelo de terrazo original PULIDO, brillante, con su dibujo de motas, paredes lisas blancas y puertas blancas.

LUZ: luz de mañana de una habitación al fondo.

COMPOSICIÓN: el pasillo centrado.
```

---

### Ficha 1.10 · `servicio-bano.webp`

**Dónde sale:** servicio «Reforma de baño».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone, de cerca, en un baño terminado.

PLANO: de cerca, frontal.

OBJETO: un grifo monomando negro mate sobre un lavabo blanco y, detrás, azulejo artesanal blanco con junta fina.

LUZ: lateral de ventana desde la IZQUIERDA.

COMPOSICIÓN: el grifo centrado.
```

---

### Ficha 1.11 · `servicio-cocina.webp`

**Dónde sale:** servicio «Reforma de cocina».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en una cocina terminada.

PLANO: de cerca, a la altura de la encimera, algo oblicuo.

OBJETO: una encimera de cuarzo blanco con su canto, y debajo frentes blancos lisos con tirador de uñero; una tabla de madera apoyada.

LUZ: lateral de ventana desde la DERECHA.

COMPOSICIÓN: la encimera atraviesa el centro.
```

---

### Ficha 1.12 · `servicio-integral.webp`

**Dónde sale:** servicio «Reforma integral».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone desde el pasillo de un piso terminado.

PLANO: desde el pasillo, a 1,5 m, centrado.

OBJETO: a través de una puerta abierta, un salón terminado con suelo de tarima clara, paredes blancas y un balcón con luz.

LUZ: luz de mañana del balcón al fondo.

COMPOSICIÓN: la puerta y el salón centrados.
```

---

### Ficha 1.13 · `servicio-ducha.webp`

**Dónde sale:** servicio «Cambio de bañera por plato de ducha».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone, desde arriba, en una ducha recién terminada.

PLANO: picado, a 45 grados.

OBJETO: un plato de ducha de resina gris pizarra con un desagüe lineal de acero junto a la pared.

LUZ: lateral desde la IZQUIERDA.

COMPOSICIÓN: el desagüe en el centro.
```

---

### Ficha 1.14 · `servicio-suelos.webp`

**Dónde sale:** servicio «Suelos y alicatados».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone a ras de suelo.

PLANO: rasante, a lo largo del suelo.

OBJETO: un suelo de gres porcelánico gris claro de piezas grandes, recién colocado, con juntas finas y rectas que se pierden hacia el fondo.

LUZ: rasante de una puerta de balcón al FONDO.

COMPOSICIÓN: las juntas convergen hacia el centro.
```

---

### Ficha 1.15 · `obra-detalle.webp`

**Dónde sale:** página /empresa y primer trabajo.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa en una obra.

PLANO: a la altura de la mesa, de lado.

OBJETO: un nivel de aluminio y una llana dentada sobre una mesa de obra de tablero, con un poco de polvo de yeso, junto a una ventana.

LUZ: luz de mañana de la ventana, desde la IZQUIERDA.

COMPOSICIÓN: las herramientas centradas.
```

---

### Ficha 1.16 · `obra-material.webp`

**Dónde sale:** página /empresa y primer trabajo.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa en la oficina de la empresa.

PLANO: cenital.

OBJETO: cinco muestras de azulejo (blanco artesanal, verde agua, terracota, hidráulico, gris) colocadas en fila sobre una encimera de madera clara.

LUZ: luz de ventana desde la IZQUIERDA.

COMPOSICIÓN: la fila centrada.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/reformas/reformas-1/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas reformas-1`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
