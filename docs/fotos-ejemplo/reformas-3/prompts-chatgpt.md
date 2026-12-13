# Prompts de ChatGPT · fotos de ejemplo de `reformas-3` «Obra con nombre»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «antes», luego el «después»). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `3.<m>.png` (por ejemplo `3.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/reformas-3/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «Obra con nombre» es una web de reformas (tipo proyecto) que funciona como **un portfolio de obras numeradas**: fondo blanco, primario bermellón (`#d12f16`), rejilla con filtro y menú a pantalla completa. Las fotos son **arquitectura de interior**: la estancia terminada, limpia, sobria. Ficha de estilo de la entrega de Claude Design: **luz de norte difusa o de día nublado, uniforme**; gran angular **con verticales corregidas**, cámara a 1,4 m, encuadre frontal o en diagonal **con techo visible**; color **neutro algo desaturado y blancos puros**. Pisos de Barcelona: **volta catalana, suelo hidráulico, carpintería pintada, forja, microcemento**. **Sin personas ni manos**, sin plantas de atrezo, sin texto, sin obra en curso, **sin luz cálida ni franjas de sol**.

**Registros:**

- **Sesión profesional** (las fotos principales de cada obra, servicios y /empresa): las hace un fotógrafo de arquitectura que la empresa contrata al acabar cada obra.
- **Móvil** (los dos «antes»): las hace el arquitecto técnico con su iPhone el día de la visita, desde el mismo punto donde luego se pone el fotógrafo.

Ubicación de los datos de ejemplo: Barcelona (Eixample, Gràcia, Sant Antoni, Poblenou, Sarrià, el Clot): pisos modernistas, lofts, casas de Sarrià.

Tres cosas propias de este template:

- **Techo visible.** La volta catalana es parte del encanto: en las estancias, el techo entra en el encuadre.
- **Rejilla vertical 4:5** y fichas apaisadas 3:2: sujeto centrado.
- **Color en el archivo, blanco y negro en la web.** Se piden en color neutro; el CSS las pasa a gris en la rejilla.

Cada ficha cambia a propósito de obra, estancia y material, para que la serie no parezca dieciséis veces la misma foto.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 3.1 | `obra-eixample-1.webp` | **Foto ancla.** Salón con volta catalana, suelo hidráulico y balcón al fondo, frontal | 4:5 | Sesión profesional |
| 3.2 | `obra-eixample-2.webp` | Pasillo con hidráulico restaurado | 4:3 (se ve 3:2) | Sesión profesional |
| 3.3 | `obra-gracia-antes.webp` | **Antes:** el baño de Gràcia antes, mismo encuadre | 4:3 | Móvil (antes) y sesión profesional (después) |
| 3.4 | `obra-gracia-1.webp` | **Después:** baño con microcemento y plato de obra | 4:3 | Móvil (antes) y sesión profesional (después) |
| 3.5 | `obra-santantoni-1.webp` | Cocina lineal con vigas | 4:5 | Sesión profesional |
| 3.6 | `obra-santantoni-2.webp` | Detalle de encimera y ventana | 4:3 (se ve 3:2) | Sesión profesional |
| 3.7 | `obra-poblenou-1.webp` | Loft con puertas correderas de cristal | 4:5 | Sesión profesional |
| 3.8 | `obra-poblenou-2.webp` | Dormitorio del loft | 4:3 (se ve 3:2) | Sesión profesional |
| 3.9 | `obra-sarria-antes.webp` | **Antes:** el baño de Sarrià antes, mismo encuadre | 4:3 | Móvil (antes) y sesión profesional (después) |
| 3.10 | `obra-sarria-1.webp` | **Después:** baño en suite con ventana | 4:3 | Móvil (antes) y sesión profesional (después) |
| 3.11 | `obra-clot-1.webp` | Piso pequeño con tabique de vidrio | 4:5 | Sesión profesional |
| 3.12 | `obra-clot-2.webp` | Detalle de carpintería pintada | 4:3 (se ve 3:2) | Sesión profesional |
| 3.13 | `servicio-hidraulico.webp` | Suelo hidráulico restaurado, cenital | 4:3 (se ve 3:2) | Sesión profesional |
| 3.14 | `servicio-integral.webp` | Estancia vacía terminada con volta | 4:3 (se ve 3:2) | Sesión profesional |
| 3.15 | `servicio-cocina.webp` | Cocina lineal terminada | 4:3 (se ve 3:2) | Sesión profesional |
| 3.16 | `empresa-planos.webp` | Planos impresos sobre una mesa con un metro, sin texto legible | 4:3 (se ve 3:2) | Sesión profesional |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de un estudio de reformas de Barcelona (España) que enseña sus obras como un portfolio de arquitectura. Estas reglas valen para toda la serie. La escena concreta (quién hace la foto, plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto REAL de un piso de Barcelona reformado (o antes de la reforma). Nada de render ni catálogo.
- Hay dos registros y la escena dice cuál toca:
  · SESIÓN PROFESIONAL: la hace un fotógrafo de arquitectura con cámara y gran angular, verticales corregidas. Sobria y natural, nada de anuncio ni de revista de decoración.
  · MÓVIL: la hace el arquitecto técnico con su iPhone (16, 17 o 18) el día de la visita, recto. Procesado de móvil natural.
- LUZ DE NORTE DIFUSA o de día nublado, UNIFORME. Sin sol directo, sin franjas de sol, sin luz cálida de lámparas. Sin flash.

PLANO
- Gran angular a 1,4 m de altura, VERTICALES RECTAS, frontal o en diagonal, con el TECHO VISIBLE en las estancias.

COLOR
- Neutro y algo desaturado, blancos puros. Volta catalana de ladrillo encalado o visto, mosaico hidráulico de colores apagados, carpintería pintada (blanca, gris, verde apagado), forja negra, microcemento gris.
- Nada rojo intenso (es el color de la web).

PROHIBIDO EN ESTA SERIE
- Personas o partes del cuerpo; reflejos de personas.
- Plantas de atrezo, decoración de revista, cojines por todas partes.
- Texto, logos, marcas o etiquetas legibles.
- Obra en curso (salvo en el «antes» si la escena lo pide).
- Aspecto de cine, anuncio o banco de imágenes: luz cálida, viñeteado, bokeh, filtros, HDR, render 3D.
- Collage o varios paneles: una única fotografía.

COMPOSICIÓN (la web recorta la foto)
- La estancia CENTRADA; nada importante en los bordes.
- La proporción la indica cada escena.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Ficha 3.1 · `obra-eixample-1.webp`

**Dónde sale:** collage del hero (obra 1, en color) y rejilla. Es la **foto ancla**.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo de arquitectura en un piso modernista del Eixample, al terminar la obra 01.

PLANO: frontal a la pared del balcón, desde el fondo del salón, a 1,4 m, verticales rectas, con el techo visible.

OBJETO: un salón vacío salvo una mesa baja de madera: techo de volta catalana de ladrillo encalado blanco con vigas de hierro, suelo de mosaico hidráulico restaurado de dibujo geométrico en gris, ocre y blanco roto, y al fondo una puerta-balcón de madera pintada de blanco con barandilla de forja.

LUZ: luz de norte difusa del balcón, uniforme.

COMPOSICIÓN: el balcón en el centro; la volta arriba y el hidráulico abajo; nada importante en los bordes.
```

---

### Ficha 3.2 · `obra-eixample-2.webp`

**Dónde sale:** ficha de la obra 01.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en el mismo piso del Eixample.

PLANO: a lo largo del pasillo, centrado, a 1,4 m.

OBJETO: un pasillo largo con mosaico hidráulico restaurado de alfombra con cenefa, paredes lisas blancas y puertas de madera pintadas de blanco con cristales.

LUZ: difusa de las habitaciones.

COMPOSICIÓN: el pasillo centrado.
```

---

### Fichas 3.3 y 3.4 · `obra-gracia-antes.webp` y `obra-gracia-1.webp` (misma conversación)

**Dónde salen:** obra 02 (Gràcia): el «después» en el collage y la rejilla; el «antes» en la ficha como estado previo. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL (ANTES) Y SESIÓN PROFESIONAL (DESPUÉS). Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace el arquitecto técnico con su iPhone en un piso de Gràcia, el día de la visita.

PLANO: frontal desde la puerta del baño, a 1,4 m, recto, techo visible.

OBJETO: un baño viejo: bañera de chapa, azulejo verde de los 70 hasta el techo, un falso techo de escayola con una mancha, lavabo de pie.

LUZ: difusa de una ventana de patio de luces.

COMPOSICIÓN: el baño centrado.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3.

CAMBIOS: ahora la hace el fotógrafo de arquitectura desde el mismo punto. El baño reformado: paredes y suelo de microcemento gris claro continuo, plato de ducha de obra con mampara de cristal sin perfiles, lavabo de obra; el falso techo quitado y se ve la volta catalana encalada. Encuadre y luz, iguales.
```

---

### Ficha 3.5 · `obra-santantoni-1.webp`

**Dónde sale:** collage (obra 3) y rejilla.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en un piso de Sant Antoni.

PLANO: frontal a la cocina, a 1,4 m, techo visible.

OBJETO: una cocina lineal de frentes lisos gris claro con encimera de piedra blanca, bajo un techo de vigas de madera oscura con revoltón encalado.

LUZ: difusa de una ventana a la IZQUIERDA.

COMPOSICIÓN: la cocina centrada con las vigas arriba.
```

---

### Ficha 3.6 · `obra-santantoni-2.webp`

**Dónde sale:** ficha de la obra 03.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en la misma cocina.

PLANO: de cerca, frontal a la ventana.

OBJETO: el final de la encimera de piedra blanca contra una ventana de madera pintada de verde apagado, con su contraventana interior abierta.

LUZ: difusa de la ventana.

COMPOSICIÓN: la ventana centrada.
```

---

### Ficha 3.7 · `obra-poblenou-1.webp`

**Dónde sale:** rejilla (obra 4).

```
Fotografía VERTICAL 4:5, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en un loft de Poblenou.

PLANO: en diagonal, a 1,4 m, techo visible.

OBJETO: un loft de techos altos con pilares de fundición, suelo de microcemento gris y una pared de puertas correderas de cristal con perfil negro que separan el dormitorio.

LUZ: difusa de ventanales industriales.

COMPOSICIÓN: las correderas centradas.
```

---

### Ficha 3.8 · `obra-poblenou-2.webp`

**Dónde sale:** ficha de la obra 04.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en el mismo loft, desde detrás de las correderas.

PLANO: frontal a la cama, a 1,4 m.

OBJETO: una cama con ropa blanca, pared de ladrillo visto pintado de blanco, ventanal industrial.

LUZ: difusa del ventanal.

COMPOSICIÓN: la cama centrada.
```

---

### Fichas 3.9 y 3.10 · `obra-sarria-antes.webp` y `obra-sarria-1.webp` (misma conversación)

**Dónde salen:** obra 05 (Sarrià): el «después» en la rejilla y el «antes» en la ficha. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL (ANTES) Y SESIÓN PROFESIONAL (DESPUÉS). Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace el arquitecto técnico con su iPhone en una casa de Sarrià, el día de la visita.

PLANO: frontal a la ventana del baño, a 1,4 m.

OBJETO: un baño en suite antiguo: azulejo rosa, bidé y bañera rosa, una ventana con persiana de madera.

LUZ: difusa de esa ventana.

COMPOSICIÓN: la ventana centrada.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3.

CAMBIOS: ahora la hace el fotógrafo desde el mismo punto. El baño reformado: azulejo blanco pequeño, bañera exenta blanca bajo la ventana, carpintería pintada de gris claro. Encuadre y luz, iguales.
```

---

### Ficha 3.11 · `obra-clot-1.webp`

**Dónde sale:** rejilla (obra 6).

```
Fotografía VERTICAL 4:5, una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en un piso pequeño del Clot.

PLANO: frontal, a 1,4 m, techo visible.

OBJETO: un piso pequeño con un tabique de vidrio con carpintería de madera pintada de negro que separa el dormitorio del salón; suelo hidráulico.

LUZ: difusa de un balcón.

COMPOSICIÓN: el tabique de vidrio centrado.
```

---

### Ficha 3.12 · `obra-clot-2.webp`

**Dónde sale:** ficha de la obra 06.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en el mismo piso.

PLANO: de cerca, frontal.

OBJETO: el encuentro de la carpintería de madera pintada de negro del tabique de vidrio con el suelo hidráulico y la pared blanca.

LUZ: difusa.

COMPOSICIÓN: el encuentro en el centro.
```

---

### Ficha 3.13 · `servicio-hidraulico.webp`

**Dónde sale:** servicio «Restauración de suelo hidráulico».

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en un piso del Eixample.

PLANO: CENITAL.

OBJETO: un mosaico hidráulico restaurado con un dibujo de flor geométrica en gris, ocre, granate apagado y blanco roto, con juntas limpias.

LUZ: difusa, uniforme.

COMPOSICIÓN: el dibujo centrado.
```

---

### Ficha 3.14 · `servicio-integral.webp`

**Dónde sale:** servicio «Reforma integral».

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en una estancia terminada.

PLANO: en diagonal, a 1,4 m, techo visible.

OBJETO: una estancia vacía con volta catalana encalada, paredes blancas, suelo de roble claro y una puerta-balcón de madera.

LUZ: difusa del balcón.

COMPOSICIÓN: el balcón y la volta centrados.
```

---

### Ficha 3.15 · `servicio-cocina.webp`

**Dónde sale:** servicio «Reforma de cocina».

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en una cocina terminada.

PLANO: frontal, a 1,4 m.

OBJETO: una cocina lineal blanca con encimera de microcemento gris, una estantería de forja negra con dos cuencos blancos, techo de volta visible.

LUZ: difusa de una ventana a la DERECHA.

COMPOSICIÓN: la cocina centrada.
```

---

### Ficha 3.16 · `empresa-planos.webp`

**Dónde sale:** página /empresa (en blanco y negro).

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo en el estudio.

PLANO: cenital.

OBJETO: planos impresos de una planta de vivienda, con líneas y cotas ILEGIBLES, sobre una mesa blanca, con un metro plegable de madera y un lápiz.

LUZ: difusa, uniforme.

COMPOSICIÓN: los planos centrados.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- Las dos parejas (Gràcia y Sarrià) se piden en 4:3 para que compartan encuadre; Claude recorta el «después» a 4:5 para la rejilla y el «antes» a 3:2 para la ficha, así que todo lo importante va en el centro.
- Se entregan en color: el blanco y negro de la rejilla lo pone la web.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/reformas/reformas-3/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas reformas-3`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
