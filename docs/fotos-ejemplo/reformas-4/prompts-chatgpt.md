# Prompts de ChatGPT · fotos de ejemplo de `reformas-4` «Diario de obra»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «antes», luego el «después»). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `4.<m>.png` (por ejemplo `4.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/reformas-4/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «Diario de obra» es una web de reformas (tipo proyecto) **oscura** que cuenta cada obra como **una cronología en letra de máquina sobre negro cálido**: fondo `#121110`, primario latón (`#d6a24c`). **Sin foto en el hero.** Las fotos son **la obra en curso y la obra terminada**. Ficha de estilo de la entrega de Claude Design: **luz de obra** (foco LED o halógeno en trípode, duro y cálido, con luz fría de ventana), a la altura de los ojos, **cámara en mano y encuadre algo imperfecto**; **desaturado, negros profundos y grano fino**. Obra en Sevilla: ladrillo hueco, rozas con corrugado, plásticos, cinta en los marcos, polvo de yeso, borriquetas, barro levantado, vigas de madera. Como mucho **siluetas de espaldas o un antebrazo con guante**; nunca caras.

**Registro:** todas son **fotos de móvil** que hace el jefe de obra con su iPhone para el diario de cada obra que comparte con el cliente: un día con la obra a medias, otro día con la obra terminada. El aspecto oscuro sale de la obra: estancias sin luz eléctrica, iluminadas por el foco del trípode y una ventana. Solo el póster del vídeo es de sesión profesional.

Ubicación de los datos de ejemplo: Sevilla (Triana, Nervión, Los Remedios, Heliópolis) y Dos Hermanas: pisos, casas antiguas con vigas de madera, patios, azoteas.

Tres cosas propias de este template:

- **Parejas «en curso / terminada»** en cada obra (no siempre con el mismo encuadre): la «en curso» con el foco de obra; la «terminada» con la luz de la ventana, más tranquila pero con el mismo color desaturado.
- **Un antes/después de verdad** (cocina de Los Remedios): el «antes», la cocina de 1980, y la terminada con el mismo encuadre.
- **Esquina superior izquierda** tranquila: ahí la web pegaba antes la etiqueta.

Cada ficha cambia a propósito de estancia, fase de obra y lado del foco, para que la serie no parezca diecisiete veces la misma foto.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 4.1 | `obra-triana-curso.webp` | **Foto ancla.** Baño en obra con rozas, foco en trípode y plástico en la puerta | 4:3 (se ve 3:2) | Móvil |
| 4.2 | `obra-triana-fin.webp` | El baño de Triana terminado, luz de ventana | 4:3 (se ve 3:2) | Móvil |
| 4.3 | `obra-nervion-curso.webp` | Piso con tabiques derribados y plásticos | 4:3 (se ve 3:2) | Móvil |
| 4.4 | `obra-nervion-fin.webp` | El salón de Nervión terminado con cocina abierta | 4:3 (se ve 3:2) | Móvil |
| 4.5 | `obra-remedios-antes.webp` | **Antes:** la cocina de 1980, mismo encuadre que la terminada | 4:3 (se ve 3:2) | Móvil |
| 4.6 | `obra-remedios-fin.webp` | **Después:** la cocina terminada | 4:3 (se ve 3:2) | Móvil |
| 4.7 | `obra-remedios-curso.webp` | Cocina sin muebles, tomas nuevas | 4:3 (se ve 3:2) | Móvil |
| 4.8 | `obra-heliopolis-curso.webp` | Casa antigua con vigas al descubierto | 4:3 (se ve 3:2) | Móvil |
| 4.9 | `obra-heliopolis-fin.webp` | Patio terminado con solería de barro | 4:3 (se ve 3:2) | Móvil |
| 4.10 | `obra-dos-hermanas-fin.webp` | Azotea impermeabilizada y solada | 4:3 (se ve 3:2) | Móvil |
| 4.11 | `servicio-integral.webp` | Pasillo en obra con borriquetas | 4:3 (se ve 3:2) | Móvil |
| 4.12 | `servicio-bano.webp` | Plato de ducha recién colocado con cinta | 4:3 (se ve 3:2) | Móvil |
| 4.13 | `servicio-soleria.webp` | Baldosas de barro apiladas y llana | 4:3 (se ve 3:2) | Móvil |
| 4.14 | `servicio-casa-antigua.webp` | Muro de ladrillo visto con viga | 4:3 (se ve 3:2) | Móvil |
| 4.15 | `empresa-parte.webp` | Cuaderno y metro sobre un saco, sin texto legible | 4:3 (se ve 3:2) | Móvil |
| 4.16 | `empresa-andamio.webp` | Andamio interior al amanecer | 4:3 (se ve 3:2) | Móvil |
| 4.17 | `video-obra-poster.webp` | Póster del vídeo: estancia con andamio y foco | 4:3 (se ve 16:9) | Sesión profesional |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de una empresa de reformas de Sevilla (España) que lleva un diario de cada obra. Estas reglas valen para toda la serie. La escena concreta (plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto de MÓVIL. La hace el jefe de obra con su iPhone (16, 17 o 18) para el diario de la obra que comparte con el cliente. Modo foto estándar, sin modo retrato ni filtros, gran profundidad de campo, algo de ruido de móvil. A la altura de los ojos, cámara en mano, encuadre algo imperfecto.
- (Si la escena dice SESIÓN PROFESIONAL, la hace un fotógrafo contratado: más cuidada, misma luz y mismo color.)
- LUZ DE OBRA: en la obra en curso, un foco LED o halógeno sobre trípode, duro y cálido, de lado, más la luz fría y suave de una ventana. En la obra terminada, solo la luz de la ventana. Sin flash.

COLOR
- DESATURADO, negros profundos, grano fino. Tonos de obra: ladrillo, yeso, polvo, madera, plástico gris. Nada saturado.
- En COLOR desaturado, nunca en blanco y negro.

MATERIA
- Obra real en Sevilla: ladrillo hueco, rozas con tubo corrugado, plásticos protectores, cinta de carrocero en marcos, polvo de yeso, borriquetas, solería de barro levantada, vigas de madera, sacos de cemento sin marcas legibles.

PROHIBIDO EN ESTA SERIE
- Caras: como mucho una silueta de espaldas o un antebrazo con guante. Reflejos de personas.
- Cielos azules. Luz de estudio. Aspecto de catálogo. Blanco y negro.
- Plantas o textiles decorativos. Marcas o texto legibles. Desorden peligroso (cables pelados, gente sin protección).
- Aspecto de cine o banco de imágenes: haces de luz con polvo brillante, niebla, viñeteado, bokeh, filtros, render 3D.
- Collage o varios paneles: una única fotografía.

COMPOSICIÓN (la web recorta la foto)
- El motivo CENTRADO; nada importante en los bordes. ESQUINA SUPERIOR IZQUIERDA tranquila.
- La proporción la indica cada escena.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Ficha 4.1 · `obra-triana-curso.webp`

**Dónde sale:** primer trabajo (segunda foto). Es la **foto ancla**.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un baño de un piso de Triana, a media obra.

PLANO: desde la puerta, a la altura de los ojos, algo torcido.

OBJETO: un baño en obra: paredes sin azulejo, de ladrillo y yeso, con rozas abiertas y tubos corrugados naranja apagado y multicapa; el suelo levantado con escombro barrido a un rincón. Un foco LED sobre trípode en una esquina. Un plástico transparente colgado en la puerta, a un lado del encuadre.

LUZ: el foco del trípode desde la DERECHA, duro y cálido, más algo de luz fría de un ventanuco.

COMPOSICIÓN: la pared con las rozas en el centro; esquina superior izquierda tranquila.
```

---

### Ficha 4.2 · `obra-triana-fin.webp`

**Dónde sale:** primer trabajo (foto principal).

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone el día que termina el mismo baño.

PLANO: desde la puerta, a la altura de los ojos.

OBJETO: el baño terminado: azulejo blanco artesanal, plato de ducha con mampara, lavabo sobre mueble de madera. Limpio.

LUZ: solo la luz fría y suave del ventanuco, desde la DERECHA; el rincón contrario en sombra.

COMPOSICIÓN: la ducha centrada; esquina superior izquierda tranquila.
```

---

### Ficha 4.3 · `obra-nervion-curso.webp`

**Dónde sale:** segundo trabajo (segunda foto).

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un piso de Nervión, el día después de derribar.

PLANO: desde el pasillo, a la altura de los ojos.

OBJETO: un espacio abierto donde había tabiques: marcas en el suelo y el techo donde estaban, ladrillos apilados, plásticos protegiendo las ventanas, una borriqueta con un tablero.

LUZ: un foco de obra en el suelo desde la IZQUIERDA y la luz fría de las ventanas tapadas con plástico.

COMPOSICIÓN: el espacio centrado.
```

---

### Ficha 4.4 · `obra-nervion-fin.webp`

**Dónde sale:** segundo trabajo (foto principal).

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone el día de la entrega, desde el mismo pasillo.

PLANO: a la altura de los ojos.

OBJETO: un salón abierto a una cocina con isla, suelo continuo de porcelánico claro, paredes blancas.

LUZ: la luz de las ventanas del fondo; el resto en penumbra suave.

COMPOSICIÓN: la isla centrada.
```

---

### Fichas 4.5 y 4.6 · `obra-remedios-antes.webp` y `obra-remedios-fin.webp` (misma conversación)

**Dónde salen:** tercer trabajo (cocina de Los Remedios), con el «antes» en un deslizador. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL. Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone el día de la visita, en un piso de Los Remedios.

PLANO: frontal a la cocina, a la altura de los ojos.

OBJETO: una cocina de 1980: muebles de madera oscura con tiradores dorados, azulejo marrón con dibujo, encimera de granito.

LUZ: la luz fría de la ventana de la cocina a la IZQUIERDA.

COMPOSICIÓN: la cocina centrada.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía horizontal 4:3 (la web la recorta a 3:2).

CAMBIOS: la misma cocina reformada: muebles lisos gris claro, encimera de piedra blanca, azulejo blanco liso. Encuadre, ventana y luz, iguales.
```

---

### Ficha 4.7 · `obra-remedios-curso.webp`

**Dónde sale:** tercer trabajo (segunda foto).

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone a media obra en la misma cocina.

PLANO: frontal a la pared, algo torcido.

OBJETO: la pared de la cocina sin muebles ni azulejo, con las tomas nuevas de agua (dos llaves de latón) y de electricidad (cajas con cables) a la altura correcta, rozas tapadas con yeso.

LUZ: foco de obra desde la DERECHA y la ventana.

COMPOSICIÓN: las tomas en el centro.
```

---

### Ficha 4.8 · `obra-heliopolis-curso.webp`

**Dónde sale:** cuarto trabajo (segunda foto).

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en una casa antigua de Heliópolis.

PLANO: contrapicado suave, desde el centro de una habitación.

OBJETO: un techo con las vigas de madera al descubierto y el revoltón de ladrillo, el suelo de barro levantado en parte, un puntal metálico apoyando una viga.

LUZ: foco de obra desde abajo a la IZQUIERDA y luz fría de una ventana.

COMPOSICIÓN: las vigas y el puntal en el centro.
```

---

### Ficha 4.9 · `obra-heliopolis-fin.webp`

**Dónde sale:** cuarto trabajo (foto principal).

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone el día de la entrega, en el patio de la misma casa.

PLANO: a la altura de los ojos, desde una esquina.

OBJETO: un patio con solería de barro nueva, paredes encaladas y una puerta de madera; sin plantas de atrezo.

LUZ: luz difusa cenital del patio, día nublado.

COMPOSICIÓN: el patio centrado; sin cielo.
```

---

### Ficha 4.10 · `obra-dos-hermanas-fin.webp`

**Dónde sale:** quinto trabajo.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone al terminar una azotea en Dos Hermanas.

PLANO: a la altura de los ojos, a lo largo de la azotea.

OBJETO: una azotea con baldosa de barro nueva, pretiles encalados y un sumidero nuevo.

LUZ: día nublado, difuso.

COMPOSICIÓN: la azotea centrada; sin cielo (encuadre hacia el suelo y el pretil).
```

---

### Ficha 4.11 · `servicio-integral.webp`

**Dónde sale:** servicio «Reforma integral».

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un pasillo en obra.

PLANO: a lo largo del pasillo, algo torcido.

OBJETO: un pasillo con las paredes en yeso, dos borriquetas con un tablón, sacos sin marcas legibles, cinta de carrocero en los marcos de las puertas.

LUZ: foco de obra al fondo, duro, y luz fría de una habitación.

COMPOSICIÓN: el pasillo centrado.
```

---

### Ficha 4.12 · `servicio-bano.webp`

**Dónde sale:** servicio «Reforma de baño».

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone al colocar el plato.

PLANO: picado.

OBJETO: un plato de ducha blanco recién colocado, protegido con cinta de carrocero en los bordes y un cartón encima a medio quitar, paredes aún sin alicatar.

LUZ: foco de obra desde la IZQUIERDA.

COMPOSICIÓN: el plato centrado.
```

---

### Ficha 4.13 · `servicio-soleria.webp`

**Dónde sale:** servicio «Solería».

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en un patio en obra.

PLANO: de cerca, a media altura.

OBJETO: una pila de baldosas de barro nuevas sobre un palé y una llana apoyada encima, polvo de cemento.

LUZ: luz fría lateral de una puerta a la DERECHA.

COMPOSICIÓN: la pila centrada.
```

---

### Ficha 4.14 · `servicio-casa-antigua.webp`

**Dónde sale:** servicio «Rehabilitación de casas antiguas».

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone en una casa antigua.

PLANO: frontal al muro.

OBJETO: un muro de ladrillo antiguo picado hasta dejarlo visto, con una viga de madera atravesándolo arriba.

LUZ: foco de obra rasante desde la IZQUIERDA, que marca la textura.

COMPOSICIÓN: la viga y el muro centrados.
```

---

### Ficha 4.15 · `empresa-parte.webp`

**Dónde sale:** página /empresa.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone, su cuaderno de obra.

PLANO: cenital.

OBJETO: un cuaderno abierto con anotaciones a lápiz ilegibles y un metro de cinta sobre un saco de cemento sin marcas legibles.

LUZ: foco de obra lateral.

COMPOSICIÓN: el cuaderno centrado.
```

---

### Ficha 4.16 · `empresa-andamio.webp`

**Dónde sale:** página /empresa.

```
Fotografía horizontal 4:3 (la web la recorta a 3:2), una única imagen. Registro: MÓVIL.

QUIÉN Y POR QUÉ: la hace el jefe de obra con su iPhone al llegar a primera hora.

PLANO: a la altura de los ojos.

OBJETO: un andamio interior de borriquetas y tablones junto a una pared alta en obra, con un cubo y una llana encima.

LUZ: luz fría y azulada del amanecer por una ventana, sin foco aún.

COMPOSICIÓN: el andamio centrado.
```

---

### Ficha 4.17 · `video-obra-poster.webp`

**Dónde sale:** póster del vídeo de la sección «pano» (solo cuando exista el vídeo).

```
Fotografía horizontal 4:3 (Claude la recorta a 16:9), una única imagen. Registro: SESIÓN PROFESIONAL.

QUIÉN Y POR QUÉ: la hace el fotógrafo contratado: es el primer fotograma de un vídeo de 8 segundos, plano fijo.

PLANO: a la altura de los ojos, frontal a la estancia.

OBJETO: una estancia en obra con un andamio de borriquetas en el centro, un plástico colgado de una ventana y un foco de obra en trípode encendido. Sin personas.

LUZ: el foco de obra cálido desde la DERECHA y la luz fría de la ventana tapada con plástico.

COMPOSICIÓN: el andamio en el CENTRO exacto; se recorta por arriba y abajo.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- `video-obra-poster` se pide en 4:3 y Claude lo recorta a 16:9. Solo se usa cuando exista el vídeo; el vídeo no se hace con ChatGPT.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/reformas/reformas-4/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas reformas-4`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
