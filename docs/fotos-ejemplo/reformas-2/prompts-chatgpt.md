# Prompts de ChatGPT · fotos de ejemplo de `reformas-2` «Planifica tu reforma»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «antes», luego el «después»). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `2.<m>.png` (por ejemplo `2.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/reformas-2/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «Planifica tu reforma» es una web de reformas (tipo proyecto) con un **planificador en el hero** sobre terracota: fondo crema (`#fbf6f1`), primario terracota (`#b4532a`). Las fotos de estancia son las **opciones del planificador**, como fichas de catálogo. Ficha de estilo de la entrega de Claude Design: **luz de día difusa de ventana con una lámpara cálida encendida al fondo**; **frontal y simétrico a 1,1 m**, sujeto centrado para recorte 1:1; cálido; sin personas ni texto.

**Registros:**

- **Sesión profesional** (las 7 estancias del planificador y las 2 de /empresa): las hace un fotógrafo que la empresa contrató para su web, todas iguales de encuadre y luz, como una colección.
- **Móvil** (los trabajos): las hace el encargado con su iPhone el día de la entrega, desde el centro de la estancia, recto. Si hay «antes», lo hizo el día de la visita desde el mismo sitio.

Ubicación de los datos de ejemplo: Madrid (Chamberí, Carabanchel, Delicias), Pozuelo y Getafe: pisos con molduras, baños de los 70, cocinas cerradas, gotelé.

Tres cosas propias de este template:

- **Recorte cuadrado.** Las estancias se piden en 4:3 pero el planificador las recorta a 1:1: todo lo importante en el **cuadrado central**.
- **Serie de catálogo.** Las siete estancias del planificador, con el mismo encuadre frontal, la misma altura y la lámpara cálida encendida al fondo.
- **Dos parejas antes/después** (Chamberí y Carabanchel): mismo encuadre.

Cada ficha cambia a propósito de estancia y material, para que la serie no parezca dieciséis veces la misma foto.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 2.1 | `estancia-cocina.webp` | **Foto ancla.** Cocina en paralelo frontal, encimera de madera, azulejo metro blanco y lámpara encendida al fondo | 4:3 | Sesión profesional |
| 2.2 | `estancia-bano.webp` | Baño completo frontal con mueble de roble | 4:3 | Sesión profesional |
| 2.3 | `estancia-salon.webp` | Salón integral con tarima y molduras | 4:3 | Sesión profesional |
| 2.4 | `estancia-ducha.webp` | Plato de ducha extraplano con mampara | 4:3 | Sesión profesional |
| 2.5 | `estancia-pladur.webp` | Tabique nuevo con puerta corredera | 4:3 | Sesión profesional |
| 2.6 | `estancia-suelo.webp` | Pasillo con porcelánico imitación madera | 4:3 | Sesión profesional |
| 2.7 | `estancia-pared-lisa.webp` | Dormitorio sin gotelé, pared lisa | 4:3 | Sesión profesional |
| 2.8 | `trabajo-chamberi-antes.webp` | **Antes:** el salón antes, mismo encuadre | 4:3 | Móvil |
| 2.9 | `trabajo-chamberi.webp` | **Después:** el mismo salón con molduras restauradas | 4:3 | Móvil |
| 2.10 | `trabajo-carabanchel-antes.webp` | **Antes:** el baño de los 70, mismo encuadre | 4:3 | Móvil |
| 2.11 | `trabajo-carabanchel.webp` | **Después:** el baño reformado | 4:3 | Móvil |
| 2.12 | `trabajo-delicias.webp` | Cocina abierta al salón | 4:3 | Móvil |
| 2.13 | `trabajo-pozuelo.webp` | Baño en suite con doble lavabo | 4:3 | Móvil |
| 2.14 | `trabajo-getafe.webp` | Pared lisa recién pintada y suelo de tarima | 4:3 | Móvil |
| 2.15 | `empresa-muestras.webp` | Muestras de azulejo y tarima sobre una mesa | 4:3 (se ve 3:2) | Sesión profesional |
| 2.16 | `empresa-herramienta.webp` | Caja de herramientas ordenada | 4:3 (se ve 3:2) | Sesión profesional |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de una empresa de reformas de Madrid (España). Estas reglas valen para toda la serie. La escena concreta (quién hace la foto, plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto REAL de una vivienda española reformada (o antes de la reforma). Nada de estudio, catálogo de muebles ni render.
- Hay dos registros y la escena dice cuál toca:
  · SESIÓN PROFESIONAL: la hace un fotógrafo que la empresa contrató para su web; todas con el mismo encuadre y la misma luz, como una colección. Limpia y natural, nada de anuncio ni de revista.
  · MÓVIL: la hace el encargado de obra con su iPhone (16, 17 o 18) el día de la entrega. Modo foto estándar, sin modo retrato ni filtros, procesado de móvil natural. Recto, pero de móvil.
- LUZ DE DÍA DIFUSA de una ventana lateral MÁS una lámpara de luz cálida ENCENDIDA al fondo de la estancia. Ambiente cálido y acogedor, sin flash.

PLANO
- FRONTAL Y SIMÉTRICO, a 1,1 m de altura, verticales rectas, el sujeto en el centro.

COLOR
- Cálido y natural: blancos cálidos, roble, azulejo metro blanco, tarima, molduras. Nada terracota intenso (es el color de la web); como mucho un objeto de barro.

PROHIBIDO EN ESTA SERIE
- Personas o partes del cuerpo; reflejos de personas en espejos o cristales.
- Texto, logos, marcas o etiquetas legibles.
- Decoración de revista, enchufes americanos, casas americanas o nórdicas.
- En el «antes», suciedad exagerada o ruina.
- Aspecto de cine, anuncio o banco de imágenes: viñeteado, bokeh, filtros, HDR, render 3D.
- Collage o varios paneles: una única fotografía.

COMPOSICIÓN (la web recorta la foto a CUADRADO)
- Lo importante en el CUADRADO CENTRAL de la imagen; los lados se pueden cortar.
- La proporción la indica cada escena.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Ficha 2.1 · `estancia-cocina.webp`

**Dónde sale:** servicio «Reforma de cocina» y opción del planificador. Es la **foto ancla** de la colección.

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa en un piso reformado de Madrid.

PLANO: frontal y simétrico, desde el principio de la cocina, a 1,1 m, mirando a lo largo del pasillo entre los dos frentes.

OBJETO: una cocina en paralelo: dos frentes de muebles blancos enfrentados con encimera de madera de roble y azulejo metro blanco. Al fondo, una ventana con estor de lino y, delante, una lámpara de sobremesa con pantalla de tela ENCENDIDA sobre la encimera.

LUZ: día difuso de la ventana del fondo más el brillo cálido de la lámpara.

COMPOSICIÓN: el fondo de la cocina con la lámpara en el centro exacto; simétrico.
```

---

### Ficha 2.2 · `estancia-bano.webp`

**Dónde sale:** servicio «Reforma de baño» y opción del planificador.

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa.

PLANO: frontal y simétrico al lavabo, a 1,1 m, desde la puerta.

OBJETO: un mueble de lavabo de roble con dos cajones y lavabo blanco, espejo rectangular sin reflejos de nadie, un aplique de pared encendido con luz cálida a cada lado del espejo; azulejo metro blanco.

LUZ: día difuso de una ventana a la IZQUIERDA más los apliques cálidos.

COMPOSICIÓN: el lavabo en el centro; simétrico.
```

---

### Ficha 2.3 · `estancia-salon.webp`

**Dónde sale:** servicio «Reforma integral de piso» y opción del planificador.

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa.

PLANO: frontal y simétrico a la pared del fondo, a 1,1 m.

OBJETO: un salón con tarima de roble en espiga, molduras de techo blancas restauradas, dos puertas balconeras al fondo con cortinas de lino y, entre ellas, una lámpara de pie encendida con luz cálida.

LUZ: día difuso de las balconeras más la lámpara.

COMPOSICIÓN: la lámpara entre las dos balconeras, en el centro.
```

---

### Ficha 2.4 · `estancia-ducha.webp`

**Dónde sale:** servicio «Cambio de bañera por plato de ducha» y opción del planificador.

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa.

PLANO: frontal y simétrico a la ducha, a 1,1 m.

OBJETO: un plato de ducha extraplano blanco con mampara fija de cristal transparente, azulejo blanco artesanal, una hornacina con una pastilla de jabón. En el lado del baño, una lámpara pequeña encendida sobre una balda.

LUZ: día difuso de una ventana alta más la luz cálida de la lámpara.

COMPOSICIÓN: la ducha centrada; simétrica.
```

---

### Ficha 2.5 · `estancia-pladur.webp`

**Dónde sale:** servicio «Pladur y redistribución».

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa.

PLANO: frontal y simétrico al tabique.

OBJETO: un tabique nuevo pintado de blanco con una puerta corredera de roble a medio abrir, por la que se ve un despacho con una lámpara de mesa encendida.

LUZ: día difuso desde la DERECHA más la lámpara del despacho al fondo.

COMPOSICIÓN: la puerta corredera en el centro.
```

---

### Ficha 2.6 · `estancia-suelo.webp`

**Dónde sale:** servicio «Suelos de tarima y porcelánico».

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa.

PLANO: frontal y simétrico a lo largo de un pasillo, a 1,1 m.

OBJETO: un pasillo con suelo de porcelánico imitación madera clara, paredes blancas, puertas blancas a los lados y, al fondo, una consola con una lámpara encendida.

LUZ: día difuso de las habitaciones más la lámpara del fondo.

COMPOSICIÓN: la lámpara del fondo en el centro; simétrico.
```

---

### Ficha 2.7 · `estancia-pared-lisa.webp`

**Dónde sale:** servicio «Quitar gotelé y pintar».

```
Fotografía horizontal 4:3, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa.

PLANO: frontal y simétrico al cabecero de la cama.

OBJETO: un dormitorio con la pared del cabecero lisa y recién pintada en blanco roto, una cama con ropa de lino blanca, dos mesillas de roble con lámparas encendidas.

LUZ: día difuso de una ventana a la IZQUIERDA más las lámparas.

COMPOSICIÓN: la cama en el centro; simétrico.
```

---

### Fichas 2.8 y 2.9 · `trabajo-chamberi-antes.webp` y `trabajo-chamberi.webp` (misma conversación)

**Dónde salen:** trabajo «Piso con molduras en Chamberí», con el «antes» en un deslizador. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace el encargado con su iPhone en un piso antiguo de Chamberí, el día de la visita.

PLANO: frontal a la pared de las balconeras, desde el centro del salón, a 1,1 m.

OBJETO: un salón antiguo con las molduras de techo tapadas por pintura y desconchadas, papel pintado de rayas despegado, moqueta beige gastada, dos balconeras con persianas de madera.

LUZ: día difuso de las balconeras.

COMPOSICIÓN: el salón centrado.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3.

CAMBIOS: el mismo salón reformado: molduras restauradas y blancas, paredes lisas blancas, tarima de roble en espiga en lugar de la moqueta, cortinas de lino en las balconeras y una lámpara de pie encendida entre ellas. Encuadre y luz, iguales.
```

---

### Fichas 2.10 y 2.11 · `trabajo-carabanchel-antes.webp` y `trabajo-carabanchel.webp` (misma conversación)

**Dónde salen:** trabajo «Baño de los 70 en Carabanchel», con el «antes» en un deslizador. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace el encargado con su iPhone en un piso de Carabanchel, el día de la visita.

PLANO: frontal desde la puerta del baño, a 1,1 m.

OBJETO: un baño de los 70: bañera y sanitarios de color verde pistacho, azulejo marrón con dibujo, espejo con marco de aluminio.

LUZ: día difuso de una ventana pequeña a la IZQUIERDA.

COMPOSICIÓN: el baño centrado.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3.

CAMBIOS: el mismo baño reformado: plato de ducha con mampara donde estaba la bañera, sanitarios blancos, azulejo metro blanco, mueble de roble y un aplique cálido encendido. Encuadre y luz, iguales.
```

---

### Ficha 2.12 · `trabajo-delicias.webp`

**Dónde sale:** trabajo «Cocina abierta en Delicias».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el encargado con su iPhone el día de la entrega, en un piso de Delicias.

PLANO: desde el salón, frontal a la cocina, a 1,1 m.

OBJETO: una cocina abierta con península blanca y encimera de roble, taburetes de madera, una lámpara colgante cálida encendida sobre la península.

LUZ: día difuso de una ventana a la DERECHA más la lámpara.

COMPOSICIÓN: la península centrada.
```

---

### Ficha 2.13 · `trabajo-pozuelo.webp`

**Dónde sale:** trabajo «Baño en suite en Pozuelo de Alarcón».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el encargado con su iPhone el día de la entrega, en un chalé de Pozuelo.

PLANO: frontal y simétrico al mueble de doble lavabo.

OBJETO: un mueble de roble con dos lavabos blancos, dos espejos redondos y un aplique cálido encendido sobre cada uno; azulejo blanco artesanal.

LUZ: día difuso de una ventana a la IZQUIERDA más los apliques.

COMPOSICIÓN: el mueble centrado; simétrico.
```

---

### Ficha 2.14 · `trabajo-getafe.webp`

**Dónde sale:** trabajo «Adiós al gotelé en Getafe».

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el encargado con su iPhone el día de la entrega, en un piso de Getafe.

PLANO: frontal a la pared, a 1,1 m.

OBJETO: una pared lisa recién pintada de blanco cálido, sin gotelé, con un mueble bajo de roble y una lámpara de sobremesa encendida; suelo de tarima clara nueva.

LUZ: día difuso desde la DERECHA más la lámpara.

COMPOSICIÓN: el mueble y la lámpara en el centro.
```

---

### Ficha 2.15 · `empresa-muestras.webp`

**Dónde sale:** página /empresa.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa en su oficina.

PLANO: cenital sobre la mesa.

OBJETO: muestras de azulejo (blanco, verde, terracota apagado) y tres tablillas de tarima de roble en distintos tonos, ordenadas sobre una mesa de madera clara.

LUZ: día difuso desde la IZQUIERDA.

COMPOSICIÓN: las muestras centradas.
```

---

### Ficha 2.16 · `empresa-herramienta.webp`

**Dónde sale:** página /empresa.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de la empresa.

PLANO: cenital.

OBJETO: una caja de herramientas metálica abierta con las bandejas desplegadas: nivel, metro, llanas, espátulas, todo ordenado, sin logos.

LUZ: día difuso desde la IZQUIERDA.

COMPOSICIÓN: la caja centrada.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/reformas/reformas-2/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas reformas-2`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
