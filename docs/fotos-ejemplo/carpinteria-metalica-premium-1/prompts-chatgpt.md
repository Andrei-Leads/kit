# Prompts de ChatGPT · fotos de ejemplo de `carpinteria-metalica-premium-1` «Marco»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «después», luego el «antes» editando la misma imagen). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `1.<m>.png` (por ejemplo `1.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/carpinteria-metalica-premium-1/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «Marco» es la línea **premium** de carpintería metálica (tipo proyecto: ventanas, balconeras, cerramientos, puertas y herrería), con efectos de scroll solo con CSS. Las fotos son **interiores con la ventana recién instalada y la luz de la mañana (9–11 h) entrando por ella**: rectángulos de sol nítidos en suelo y pared, sombra del marco bien dibujada. Sombras neutras frías (grafito, gris aluminio), altas luces cálidas de sol, saturación un poco baja. Sin personas (como mucho manos), sin texto ni logos.

**Registro único (premium):** todas las hace un **fotógrafo profesional de interiores con cámara de formato completo, objetivos fijos y trípode**, en una sesión cuidada y perfeccionista. **No es estilo móvil** (regla de Ysst para la línea premium).

Ubicación de los datos de ejemplo: Barcelona (Eixample, Sant Gervasi, Gràcia) y Valldoreix.

Tres cosas propias de este template:

- **Siempre vertical 4:5** (salvo el póster del pano, cuadrado, y la banda 4:1 del taller): en móvil los servicios se recortan a una **franja central 3:2**.
- **Un antes/después** (galería de Sant Gervasi): primero el **«después»** y luego el **«antes» editando esa misma imagen**, con idéntico encuadre.
- **Foto ancla: `hero-1`** (salón del Eixample con dos rectángulos de sol en el suelo hidráulico); genera las demás a partir de ella.

Cada ficha cambia a propósito de estancia y distancia (general, media, detalle), para que la serie no parezca diecinueve veces la misma ventana.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 1.1 | `hero-1.webp` | **Foto ancla.** Salón del Eixample con balconera gris entreabierta y dos rectángulos de sol en el suelo hidráulico | 4:5 | Fotógrafo profesional |
| 1.2 | `hero-2.webp` | Mano girando la manilla de una oscilobatiente grafito | 4:5 | Fotógrafo profesional |
| 1.3 | `hero-3.webp` | Rayo de sol sobre un alféizar de mármol junto al marco gris | 4:5 | Fotógrafo profesional |
| 1.4 | `pano-poster.webp` | Habitación vacía con ventana nueva y la luz de la mañana en el suelo | 1:1 | Fotógrafo profesional |
| 1.5 | `servicio-ventanas-1.webp` | Dormitorio con oscilobatiente grafito en posición de oscilo | 4:5 | Fotógrafo profesional |
| 1.6 | `servicio-ventanas-2.webp` | Encuentro del marco nuevo con el alféizar de piedra | 4:5 | Fotógrafo profesional |
| 1.7 | `servicio-balconeras-1.webp` | Corredera abierta a un balcón estrecho con barandilla de forja | 4:5 | Fotógrafo profesional |
| 1.8 | `servicio-cerramientos-1.webp` | Galería cerrada con correderas grafito y plantas, vista desde el salón | 4:5 | Fotógrafo profesional |
| 1.9 | `servicio-puertas-1.webp` | Puerta acristalada gris abierta a un patio con suelo de barro | 4:5 | Fotógrafo profesional |
| 1.10 | `servicio-herreria-1.webp` | Barandilla de pletina gris en un balcón con luz rasante | 4:5 | Fotógrafo profesional |
| 1.11 | `trabajo-eixample-1.webp` | Salón del Eixample con dos balconeras nuevas iguales | 4:5 | Fotógrafo profesional |
| 1.12 | `trabajo-eixample-2.webp` | Manilla de la balconera y persiana de lamas recogida | 4:5 | Fotógrafo profesional |
| 1.13 | `trabajo-sant-gervasi-1.webp` | **Después:** galería cerrada con aluminio gris | 4:5 | Fotógrafo profesional |
| 1.14 | `trabajo-sant-gervasi-antes.webp` | **Antes:** la misma galería con aluminio blanco amarillento | 4:5 | Fotógrafo profesional |
| 1.15 | `trabajo-valldoreix-1.webp` | Sala de una casa con ventanal nuevo hacia un jardín con pinos | 4:5 | Fotógrafo profesional |
| 1.16 | `trabajo-gracia-1.webp` | Cocina abierta a un patio por una puerta acristalada nueva | 4:5 | Fotógrafo profesional |
| 1.17 | `taller-1.webp` | Antebrazos con guantes ajustando el herraje de una hoja en el taller | 4:5 | Fotógrafo profesional |
| 1.18 | `taller-2.webp` | Perfiles de aluminio gris apoyados en un caballete | 4:5 | Fotógrafo profesional |
| 1.19 | `taller-banda.webp` | Hojas de ventana terminadas en fila dentro de la nave | 4:3 (se ve 4:1) | Fotógrafo profesional |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de una empresa de carpintería de aluminio y hierro de gama alta de Barcelona (España): ventanas, balconeras, cerramientos de galería, puertas y herrería. Es la línea PREMIUM: estas reglas valen para toda la serie. La escena concreta (plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto REAL hecha por un FOTÓGRAFO PROFESIONAL con cámara de formato completo, objetivos fijos y trípode, en pisos y casas reales de Barcelona con la carpintería recién instalada, fotografiados para una revista de arquitectura. Trabajo cuidado y perfeccionista: enfoque exacto, exposición impecable, verticales corregidas, composición pensada.
- NO es una foto de móvil: nada de procesado de iPhone, gran angular de móvil ni encuadre improvisado. Tampoco es un anuncio ni un render: es una foto documental de revista de arquitectura o de oficio.

LUZ
- Luz natural de MAÑANA (9–11 h) entrando por la ventana instalada: rectángulos de SOL NÍTIDOS en suelo y pared, con la sombra del marco bien dibujada. Exposición para el interior: la ventana puede quemarse un poco, el interior nunca.

ÓPTICA
- Interiores a 35 mm y 1,20 m de altura, verticales corregidas, ventana en un tercio. Detalles a 85 mm (manilla, alféizar, junta, rayo de luz).

COLOR
- Sombras NEUTRAS FRÍAS (grafito, gris aluminio) y altas luces CÁLIDAS de sol; saturación un poco por debajo de lo normal. Paredes blancas o de cal. Sin cielo azul dominante.

MATERIA
- Aluminio lacado antracita y gris texturado, vidrio con reflejo, alféizar de mármol, suelo hidráulico del Eixample, terrazo, roble, cortina de lino, persiana de lamas, barandilla de hierro. Carpinterías y enchufes españoles.

PERSONAS
- Sin personas. Como mucho, en la escena que lo diga, una mano o antebrazos, sin cara, sin joyas y sin reflejos de personas en el vidrio.

PROHIBIDO EN ESTA SERIE
- Caras y personas de cuerpo entero, macro de perfil sobre fondo negro, fachadas vistas desde la calle, chispas y taller sucio, paleta de tierra y madera vieja, cielo azul dominante, decoración de catálogo nórdico, valores técnicos escritos.
- Texto, logos, marcas o etiquetas legibles. Renders 3D, HDR, ojo de pez, viñeteado artificial, destellos, filtros.
- Collage o varios paneles: una única fotografía.

COMPOSICIÓN (la web recorta la foto)
- El motivo en el 80 % central; nada importante en los bordes.
- La proporción la indica cada escena.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Ficha 1.1 · `hero-1.webp`

**Dónde sale:** portada (hero, grande), Open Graph. Es la **foto ancla**: genera las demás a partir de ella.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: 35 mm a 1,20 m, verticales corregidas.

OBJETO: el salón de un piso del Eixample de Barcelona con una balconera nueva de aluminio gris grafito, de perfil fino, abierta a medias; paredes de cal blanca, cortina de lino, suelo hidráulico de dibujo.

LUZ: sol de las 9 de la mañana que dibuja DOS RECTÁNGULOS nítidos en el suelo hidráulico, con la sombra de los montantes.

COMPOSICIÓN: la balconera en el TERCIO DERECHO; los rectángulos de sol hacia el centro.
```

---

### Ficha 1.2 · `hero-2.webp`

**Dónde sale:** hero (mediana) y hero de /servicios.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: primer plano a 85 mm, poca profundidad de campo.

OBJETO: una mano con la manga remangada gira la manilla de una ventana oscilobatiente de aluminio grafito, pared blanca detrás. Sin cara, sin joyas.

LUZ: de mañana, lateral.

COMPOSICIÓN: mano y manilla en la MITAD SUPERIOR (la inferior la tapa otra foto).
```

---

### Ficha 1.3 · `hero-3.webp`

**Dónde sale:** hero (pequeña) y miniatura de /servicios: se ve a 96 px.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: detalle a 85 mm.

OBJETO: un rayo de sol de mañana cruza un alféizar de mármol crema junto a un marco de aluminio gris; algo de polvo en suspensión en la luz.

LUZ: sol directo, rasante; sombras frías.

COMPOSICIÓN: un motivo simple y rotundo en el centro.
```

---

### Ficha 1.4 · `pano-poster.webp`

**Dónde sale:** sección «pano» y póster del futuro vídeo; recorta a 9:16 en móvil y a 16:9 en escritorio.

```
Fotografía CUADRADA 1:1, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: trípode fijo, frontal, 35 mm.

OBJETO: una habitación blanca y vacía con una ventana nueva de aluminio gris y una cortina fina de lino casi quieta.

LUZ: sol de mañana que entra por la ventana y forma una mancha de luz en el suelo.

COMPOSICIÓN: ventana y mancha de luz en el CUADRADO CENTRAL del 56 %; el tercio inferior izquierdo tranquilo y liso (ahí van botones).
```

---

### Ficha 1.5 · `servicio-ventanas-1.webp`

**Dónde sale:** bloque y ficha de «Ventanas»; en móvil, franja central 3:2.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: 35 mm a 1,20 m.

OBJETO: un dormitorio tranquilo de un piso de Barcelona con una ventana oscilobatiente de aluminio grafito abierta en oscilo, ropa de cama blanca, suelo de roble.

LUZ: de mañana sobre la ropa de cama.

COMPOSICIÓN: la ventana en el TERCIO IZQUIERDO; lo importante en la franja central.
```

---

### Ficha 1.6 · `servicio-ventanas-2.webp`

**Dónde sale:** ficha de «Ventanas», miniatura.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: detalle a 85 mm.

OBJETO: la junta entre un marco nuevo de aluminio gris y un alféizar de piedra, con el sellado limpio y recién hecho.

LUZ: de mañana, rasante.

COMPOSICIÓN: la junta centrada.
```

---

### Ficha 1.7 · `servicio-balconeras-1.webp`

**Dónde sale:** bloque y ficha de «Balconeras»; franja central 3:2 en móvil.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: desde dentro, 35 mm.

OBJETO: una balconera corredera de aluminio gris abierta a un balcón estrecho de Barcelona con barandilla de forja; la calle, desenfocada; suelo hidráulico dentro.

LUZ: de mañana sobre las baldosas.

COMPOSICIÓN: la puerta en el centro.
```

---

### Ficha 1.8 · `servicio-cerramientos-1.webp`

**Dónde sale:** bloque y ficha de «Cerramientos»; franja central 3:2.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: desde el salón, 35 mm.

OBJETO: una galería de un piso de Barcelona cerrada con hojas correderas nuevas de aluminio gris y unas macetas.

LUZ: luminosa y difusa, con algo de sol.

COMPOSICIÓN: la galería centrada.
```

---

### Ficha 1.9 · `servicio-puertas-1.webp`

**Dónde sale:** bloque y ficha de «Puertas»; franja central 3:2.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: desde dentro, 35 mm.

OBJETO: una puerta acristalada de aluminio gris abierta a un patio pequeño con suelo de barro y plantas.

LUZ: de mañana.

COMPOSICIÓN: la puerta centrada.
```

---

### Ficha 1.10 · `servicio-herreria-1.webp`

**Dónde sale:** bloque y ficha de «Herrería»; franja central 3:2.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: detalle a 85 mm.

OBJETO: una barandilla sencilla de pletina de hierro pintada en gris, con una pared blanca detrás.

LUZ: de mañana, rasante, que dibuja la sombra de los barrotes en la pared.

COMPOSICIÓN: la barandilla en el centro.
```

---

### Ficha 1.11 · `trabajo-eixample-1.webp`

**Dónde sale:** trabajo del Eixample: foto grande.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: 35 mm a 1,20 m, verticales corregidas (otra estancia distinta de la foto ancla).

OBJETO: un salón del Eixample con dos balconeras nuevas e iguales de aluminio gris, techo alto con moldura y suelo hidráulico.

LUZ: sol de mañana con rectángulos en el suelo.

COMPOSICIÓN: las dos balconeras en el 80 % central.
```

---

### Ficha 1.12 · `trabajo-eixample-2.webp`

**Dónde sale:** trabajo del Eixample: miniatura.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: detalle a 85 mm.

OBJETO: la manilla de una balconera de aluminio y, encima, una persiana de lamas recogida.

LUZ: de mañana.

COMPOSICIÓN: la manilla centrada.
```

---

### Fichas 1.13 y 1.14 · `trabajo-sant-gervasi-1.webp` y `trabajo-sant-gervasi-antes.webp` (misma conversación)

**Dónde salen:** trabajo de Sant Gervasi: ficha y antes/después (el «antes» sale de miniatura en el inicio). **Primero el «después» y luego, editando esa misma imagen, el «antes».**

Primero:

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL. Es la foto «DESPUÉS» de una pareja antes/después; luego te pediré que la edites para hacer el «antes».

PLANO: trípode a 1,20 m, encuadre centrado, 35 mm (el «antes» saldrá de esta misma imagen).

OBJETO: una galería luminosa recién renovada con ventanas correderas nuevas de aluminio gris y paredes blancas.

LUZ: de mañana.

COMPOSICIÓN: la galería centrada.
```

Después, en la misma conversación:

```
Ahora edita ESA MISMA imagen para hacer la foto «ANTES»: exactamente el mismo encuadre, la misma altura y la misma luz, como si la cámara no se hubiera movido; solo cambia lo que te digo. Fotografía VERTICAL 4:5.

CAMBIOS: edita esta misma imagen. Exactamente el mismo encuadre, antes de la obra: correderas viejas de aluminio blanco amarillento, vidrio simple, juntas gastadas y una luz más apagada. Paredes y perspectiva, idénticas.
```

---

### Ficha 1.15 · `trabajo-valldoreix-1.webp`

**Dónde sale:** trabajo de Valldoreix.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: interior hacia fuera, 35 mm.

OBJETO: la sala de una casa en las colinas cerca de Barcelona con un ventanal grande y nuevo de aluminio gris hacia un jardín con pinos.

LUZ: sol de mañana sobre un suelo de roble.

COMPOSICIÓN: el ventanal en el 80 % central; el cielo apenas visible.
```

---

### Ficha 1.16 · `trabajo-gracia-1.webp`

**Dónde sale:** trabajo de Gràcia.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: desde la cocina, 35 mm.

OBJETO: una cocina que se abre a un patio interior por una puerta acristalada nueva de aluminio gris.

LUZ: de mañana desde el patio.

COMPOSICIÓN: la puerta centrada.
```

---

### Ficha 1.17 · `taller-1.webp`

**Dónde sale:** /empresa, foto grande.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: 85 mm, poca profundidad de campo.

OBJETO: antebrazos con guantes ajustan la bisagra de una hoja de ventana de aluminio sobre el banco de un taller limpio. Sin cara, sin logos.

LUZ: de lucernario, cenital y suave.

COMPOSICIÓN: las manos en el tercio central.
```

---

### Ficha 1.18 · `taller-2.webp`

**Dónde sale:** /empresa, miniatura.

```
Fotografía VERTICAL 4:5, una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: 50 mm.

OBJETO: perfiles de aluminio gris apoyados en un caballete en un taller limpio.

LUZ: cenital de lucernario; tonos neutros fríos.

COMPOSICIÓN: los perfiles centrados.
```

---

### Ficha 1.19 · `taller-banda.webp`

**Dónde sale:** /empresa, banda panorámica (se pide en 4:3 y Claude la recorta).

```
Fotografía horizontal 4:3 (Claude la recorta a una banda 4:1: todo lo importante en la franja central), una única imagen. Registro: FOTÓGRAFO PROFESIONAL.

PLANO: panorámico, 35 mm, horizonte centrado.

OBJETO: una nave de taller larga y limpia con hojas de ventana de aluminio terminadas, de pie y en fila.

LUZ: de lucernarios; paleta neutra fría.

COMPOSICIÓN: la fila de hojas en una FRANJA HORIZONTAL central estrecha; los extremos, recortables.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- Premium: se acepta el tamaño de ChatGPT sin ampliar (decisión de Ysst, 23-nov-2026).
- El vídeo del pano no se hace con ChatGPT; solo su póster.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/carpinteria-metalica/carpinteria-metalica-premium-1/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas carpinteria-metalica-premium-1`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
