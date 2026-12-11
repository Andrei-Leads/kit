# Prompts de ChatGPT · fotos de ejemplo de `carpinteria-madera-5` «Restauración»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «antes», luego el «después»). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `5.<m>.png` (por ejemplo `5.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/carpinteria-madera-5/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «Restauración» es una web de restauración de madera (tipo proyecto) **oscura y cálida**: fondo nogal (`#1c1410`), primario ámbar de barniz (`#d4893a`) y antes/después en arco. Las fotos cuentan **la pieza recuperada**. Ficha de estilo de la entrega de Claude Design: **clave baja, una sola luz lateral cálida**, bodegón con la pieza aislada, **ámbar y nogal**, manos sin cara. **Los pares antes/después se hacen desde el mismo punto, a la misma altura y con la misma luz**, y el «antes» con la misma corrección de color que el «después».

**Registros:**

- **Sesión profesional** (la pareja del hero y la del taller): las hace un fotógrafo que el taller contrató para su web.
- **Móvil** (el resto): las hace la restauradora o su ayudante con el iPhone, en el taller o en casa del cliente, para enseñar el antes y el después por WhatsApp y en su web. El aspecto oscuro sale de cómo trabajan: taller en penumbra con **una sola ventana** a un lado y la exposición del iPhone fijada en la pieza, así que el fondo cae a oscuro sin trucos.

Ubicación de los datos de ejemplo: Valencia (El Carme, Algirós) y alrededores (Mislata, Torrent, Picanya): zaguanes de fincas antiguas con suelo hidráulico, pisos de los 70, casas de pueblo con contraventanas.

Tres cosas propias de este template:

- **Cuatro parejas antes/después** (puerta del hero, cómoda, puerta lacada, tarima): cada pareja en la misma conversación, mismo encuadre, misma luz y mismo color; solo cambia el estado de la pieza.
- **Arcos.** Muchas fotos se pintan dentro de un arco (esquinas superiores redondeadas): las esquinas de arriba, tranquilas.
- **Hero recortable.** La pareja del hero se pide en 4:3 y la web la recorta a 3:2 y a 1:1: la puerta centrada.

Cada ficha cambia a propósito de pieza, lado de la luz y lugar (taller o casa), para que la serie no parezca quince veces la misma foto.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 5.1 | `hero-puerta-antes.webp` | **Antes:** la puerta de entrada de pino con el barniz cuarteado | 4:3 (se ve 3:2) | Sesión profesional |
| 5.2 | `hero-puerta-despues.webp` | **Después (foto ancla):** la misma puerta restaurada y aceitada en el mismo zaguán | 4:3 (se ve 3:2) | Sesión profesional |
| 5.3 | `comoda-antes.webp` | **Antes:** cómoda de nogal con manchas de agua y una pata suelta | 4:3 | Móvil |
| 5.4 | `comoda-despues.webp` | **Después:** la cómoda de nogal con la marquetería recuperada | 4:3 | Móvil |
| 5.5 | `puertas-sapelli-antes.webp` | **Antes:** puerta de paso de sapelli oscuro en un pasillo | 4:5 | Móvil |
| 5.6 | `puertas-lacadas-despues.webp` | **Después:** la misma puerta lacada en blanco roto | 4:5 | Móvil |
| 5.7 | `tarima-antes.webp` | **Antes:** tarima de roble gastada y manchada | 4:3 (se ve 3:2) | Móvil |
| 5.8 | `tarima-despues.webp` | **Después:** la misma tarima acuchillada y barnizada en mate | 4:3 (se ve 3:2) | Móvil |
| 5.9 | `contraventana-despues.webp` | Contraventana de lamas restaurada y pintada en verde | 4:5 | Móvil |
| 5.10 | `silla-enea.webp` | Silla de enea restaurada, en bodegón | 4:5 | Móvil |
| 5.11 | `manos-lijando.webp` | Manos con guantes lijando un tablero, fuera de foco | 4:5 | Móvil |
| 5.12 | `aceite-brocha.webp` | Brocha aplicando aceite sobre la veta | 1:1 | Móvil |
| 5.13 | `carcoma-detalle.webp` | Macro de orificios de carcoma en una pata torneada | 1:1 | Móvil |
| 5.14 | `taller-restauracion.webp` | Rincón del taller con piezas esperando, en clave baja | 4:3 (se ve 3:2) | Sesión profesional |
| 5.15 | `poster-taller.webp` | Póster del vídeo del taller: lijadora sobre una puerta con barniz viejo | 4:3 (se ve 16:9) | Sesión profesional |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de un taller de restauración de madera de Valencia (España): puertas, muebles antiguos, tarimas y contraventanas. Estas reglas valen para toda la serie. La escena concreta (quién hace la foto, plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto REAL de una pieza de madera antes o después de restaurarla, en el taller o en casa del cliente. Nada de estudio, catálogo ni render.
- Hay dos registros y la escena dice cuál toca:
  · MÓVIL: la hace la restauradora o su ayudante con su iPhone (16, 17 o 18). Modo foto estándar, sin modo retrato ni filtros, procesado de móvil natural, algo de ruido en las sombras; encuadre cuidado pero hecho a mano.
  · SESIÓN PROFESIONAL: la hace un fotógrafo que el taller contrató para su web. Cuidada pero natural: nada de anuncio ni de cine.
- CLAVE BAJA CON UNA SOLA LUZ LATERAL CÁLIDA: una única ventana a un lado (la escena dice cuál) en un espacio en penumbra. La pieza bien iluminada por ese lado y el fondo cayendo a oscuro (marrón muy oscuro, no negro puro). Sin flash, sin focos, sin velas.

COLOR
- Ámbar y nogal: maderas cálidas, barniz con brillo suave, latón viejo. Fondos marrón oscuro. Saturación contenida.
- Nada de gradación verdeazulada y naranja.

MATERIA
- Madera con historia: pino, nogal, roble, sapelli; barnices viejos cuarteados, manchas de agua, carcoma, pintura desconchada en el «antes»; madera limpia, aceitada o barnizada en mate en el «después».
- Manos con guantes de nitrilo negros o de trabajo, solo si la escena lo pide, sin cara ni cuerpo.

PROHIBIDO EN ESTA SERIE
- Caras o cuerpos; como mucho manos y antebrazos. Reflejos de personas.
- Texto, logos, marcas o etiquetas legibles (latas de aceite o barniz sin etiqueta legible).
- Muebles de catálogo, melamina, decoración de revista.
- Aspecto de cine, anuncio o banco de imágenes: rayos de luz con polvo, niebla, viñeteado artificial, bokeh exagerado, filtros, render 3D.
- Collage o varios paneles: una única fotografía.

PAREJAS ANTES/DESPUÉS
- Cuando te pida una pareja, las dos fotos desde el mismo punto, a la misma altura, con la misma luz y el mismo color; solo cambia el estado de la pieza.

COMPOSICIÓN (la web recorta la foto, a veces en arco)
- La pieza CENTRADA con aire alrededor; nada importante en los bordes ni en las esquinas superiores.
- La proporción la indica cada escena.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Fichas 5.1 y 5.2 · `hero-puerta-antes.webp` y `hero-puerta-despues.webp` (misma conversación)

**Dónde salen:** portada (hero, deslizador antes/después), imagen de Open Graph, trabajo «Puerta de entrada en El Carme» y servicio «Restauración de puertas». El «después» es la **foto ancla** de la serie. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace el fotógrafo del taller en el zaguán de una finca antigua de El Carme, antes de desmontar la puerta para restaurarla.

PLANO: frontal a la puerta, desde el centro del zaguán, a la altura del pecho.

OBJETO: una puerta de entrada de PINO de dos hojas con cuarterones, con el barniz viejo oscurecido y cuarteado, manchas de humedad en la parte baja, algún golpe y la aldaba de latón ennegrecida.

ESPACIO: zaguán en penumbra, paredes de cal amarillenta, suelo de baldosa hidráulica con dibujo en tonos apagados.

LUZ: una sola luz lateral cálida de una ventana alta a la IZQUIERDA, que ilumina la puerta; el zaguán cae a oscuro.

COMPOSICIÓN: la puerta centrada con algo de pared y suelo alrededor; nada importante en los bordes.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3 (la web la recorta a 3:2).

CAMBIOS: la misma puerta, ahora RESTAURADA: madera de pino limpia, aceitada, con la veta cálida a la vista y un brillo suave; cuarterones nítidos; la aldaba de latón limpia y apagada, sin brillo de nuevo. El zaguán, el suelo, las paredes y la luz, exactamente igual.
```

---

### Fichas 5.3 y 5.4 · `comoda-antes.webp` y `comoda-despues.webp` (misma conversación)

**Dónde salen:** trabajo «Cómoda de la abuela» y servicio «Muebles antiguos» (deslizador en arco). **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3, una única imagen. Registro: MÓVIL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace la restauradora con su iPhone en el taller, el día que llega la cómoda.

PLANO: frontal, en diagonal suave, a la altura del tablero.

OBJETO: una cómoda antigua de NOGAL de tres cajones con marquetería en el frente, con cercos blancos de agua en el tablero, la marquetería levantada en una esquina y una pata delantera suelta apoyada a un lado.

ESPACIO: rincón del taller en penumbra, pared de ladrillo encalado oscurecida.

LUZ: una ventana a la DERECHA, lateral y cálida.

COMPOSICIÓN: la cómoda centrada; nada importante en los bordes.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3.

CAMBIOS: la cómoda restaurada: tablero limpio sin cercos, marquetería pegada y con su dibujo nítido, la pata en su sitio, acabado a la goma laca con brillo suave. Tiradores de latón viejo limpios. Todo lo demás, igual.
```

---

### Fichas 5.5 y 5.6 · `puertas-sapelli-antes.webp` y `puertas-lacadas-despues.webp` (misma conversación)

**Dónde salen:** trabajo «Siete puertas lacadas en Mislata» y servicio «Lacado de puertas». **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace la ayudante con su iPhone en el pasillo de un piso de los 70 en Mislata, antes de lacar las puertas.

PLANO: frontal a una puerta de paso, desde el otro lado del pasillo.

OBJETO: una puerta de paso de SAPELLI oscuro con molduras de los 70 y manilla dorada, barniz brillante gastado alrededor de la manilla.

ESPACIO: pasillo en penumbra, pared con gotelé blanco, suelo de terrazo.

LUZ: luz lateral de una habitación con la puerta abierta a la IZQUIERDA.

COMPOSICIÓN: la puerta centrada; esquinas superiores tranquilas.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía VERTICAL 4:5.

CAMBIOS: la misma puerta, ahora LACADA en blanco roto mate, con las molduras nítidas y una manilla de latón envejecido nueva. El pasillo, el gotelé, el suelo y la luz, igual.
```

---

### Fichas 5.7 y 5.8 · `tarima-antes.webp` y `tarima-despues.webp` (misma conversación)

**Dónde salen:** trabajo «Tarima en Algirós» y servicio «Acuchillado». **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace la restauradora con su iPhone en un salón vacío de Algirós, antes de acuchillar.

PLANO: desde la puerta, de pie, mirando a lo largo de las lamas hacia la ventana.

OBJETO: una tarima de ROBLE gastada: barniz gris y levantado en las zonas de paso, una mancha oscura de una maceta, arañazos.

ESPACIO: salón vacío, paredes blancas en penumbra.

LUZ: la ventana del FONDO, que entra rasante sobre la tarima; los lados del salón oscuros.

COMPOSICIÓN: la tarima ocupa la mayor parte; nada importante en los bordes.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3 (la web la recorta a 3:2).

CAMBIOS: la misma tarima, ACUCHILLADA y barnizada en mate: roble claro y uniforme, veta limpia, sin manchas. El salón, la ventana y la luz, igual.
```

---

### Ficha 5.9 · `contraventana-despues.webp`

**Dónde sale:** trabajo «Contraventanas en Picanya» y servicio «Contraventanas».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace la ayudante con su iPhone en una casa de pueblo de Picanya, al colgar la contraventana restaurada.

PLANO: frontal a la ventana, desde dentro de la habitación.

OBJETO: una contraventana de madera de lamas, restaurada y pintada en VERDE carruaje apagado, con las lamas entreabiertas y herrajes de hierro negro.

ESPACIO: habitación en penumbra, pared encalada gruesa alrededor del hueco.

LUZ: la luz de fuera entra entre las lamas desde ATRÁS y de lado: la contraventana brilla y la habitación queda oscura. Sin cielo visible.

COMPOSICIÓN: la ventana centrada; esquinas superiores tranquilas.
```

---

### Ficha 5.10 · `silla-enea.webp`

**Dónde sale:** galería de fotos y bloque final de llamada (CTA).

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace la restauradora con su iPhone en el taller, al terminar la silla.

PLANO: de tres cuartos, a la altura del asiento.

OBJETO: una silla tradicional de madera con asiento de ENEA nuevo, trenzado, la madera limpia y aceitada.

ESPACIO: sola en el rincón del taller, suelo de baldosa de barro, fondo de pared que cae a oscuro.

LUZ: una ventana a la IZQUIERDA, lateral y cálida.

COMPOSICIÓN: la silla centrada, aislada, con mucho oscuro alrededor.
```

---

### Ficha 5.11 · `manos-lijando.webp`

**Dónde sale:** página /empresa, bloque «En el taller».

```
Fotografía VERTICAL 4:5, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace la ayudante con su iPhone mientras la restauradora lija.

PLANO: de cerca, desde arriba a 45 grados.

OBJETO: un tablero de madera con barniz viejo a medio lijar (la mitad oscura, la mitad ya en madera clara). Dos manos con guantes de nitrilo negros sujetan un taco de lija, algo fuera de foco por el movimiento; solo manos y muñecas.

LUZ: ventana a la DERECHA, lateral y cálida; polvo de lija sobre la madera.

COMPOSICIÓN: el límite entre barniz viejo y madera limpia en el centro.
```

---

### Ficha 5.12 · `aceite-brocha.webp`

**Dónde sale:** página /empresa.

```
Fotografía CUADRADA 1:1, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace la ayudante con su iPhone, de cerca, mientras se aceita una pieza.

PLANO: muy de cerca, oblicuo, a ras de la madera.

OBJETO: una brocha de cerdas naturales pasando sobre una tabla de nogal: la parte aceitada, oscura y brillante; la seca, mate y clara. Se ve solo la brocha y el mango, sin mano.

LUZ: ventana a la IZQUIERDA, rasante.

COMPOSICIÓN: el límite entre aceitado y seco en el centro.
```

---

### Ficha 5.13 · `carcoma-detalle.webp`

**Dónde sale:** servicio «Tratamiento de carcoma».

```
Fotografía CUADRADA 1:1, una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace la restauradora con su iPhone, muy cerca (modo macro), al revisar una silla antigua.

PLANO: macro sobre una pata torneada.

OBJETO: la pata torneada de un mueble antiguo con pequeños ORIFICIOS de carcoma redondos y un poco de serrín fino en la base.

LUZ: ventana a la DERECHA, rasante, que marca los orificios.

COMPOSICIÓN: los orificios en el centro; el resto cae a oscuro.
```

---

### Ficha 5.14 · `taller-restauracion.webp`

**Dónde sale:** página /empresa.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo del taller.

PLANO: a la altura de los ojos, plano general de un rincón.

OBJETO: un rincón del taller con piezas esperando: dos sillas antiguas sin asiento, una puerta apoyada en la pared, una mesilla con el barniz a medio quitar, latas sin etiqueta y brochas en un bote.

LUZ: una ventana a la IZQUIERDA ilumina las piezas; el resto del taller cae a oscuro.

COMPOSICIÓN: las piezas en el centro; nada importante en los bordes.
```

---

### Ficha 5.15 · `poster-taller.webp`

**Dónde sale:** póster del vídeo de la sección «pano» (solo cuando exista el vídeo; se recorta a 16:9 y a 4:5 en móvil).

```
Fotografía horizontal 4:3 (Claude la recorta a 16:9), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo del taller. Es el primer fotograma de un vídeo, así que es un plano fijo.

PLANO: cenital a 45 grados sobre una puerta tumbada en dos borriquetas.

OBJETO: una puerta de madera con barniz viejo y oscuro. En el centro, una lijadora orbital gris sin logos, sujeta por dos manos con guantes negros (solo manos y muñecas), ha dejado ya una franja de madera clara a la vista.

LUZ: ventana a la IZQUIERDA, lateral y cálida; el taller alrededor oscuro.

COMPOSICIÓN: la lijadora y la franja clara en el CENTRO exacto; se recorta mucho por los lados y por arriba y abajo.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- `poster-taller` se pide en 4:3 y Claude lo recorta a 16:9 (la web, además, lo recorta a 4:5 en móvil): la acción en el centro. Solo se usa cuando exista el vídeo; el vídeo no se hace con ChatGPT.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/carpinteria-madera/carpinteria-madera-5/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas carpinteria-madera-5`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
