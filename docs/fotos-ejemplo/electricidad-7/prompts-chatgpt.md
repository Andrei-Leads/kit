# Prompts de ChatGPT · fotos de ejemplo de `electricidad-7` «Mándanos una foto»

**Cómo usarlo:** abre una conversación nueva en ChatGPT por foto. Las parejas antes/después van en la misma conversación (primero el «antes», luego el «después»). En cada conversación pega primero el **bloque de estilo común** (§2) y, a continuación, el prompt de la **ficha** (§3). Guarda cada resultado como `7.<m>.png` (por ejemplo `7.1.png`) en `andrei-leads-tech/material/fotos-ejemplo/electricidad-7/`. Después pásaselas a Claude, que las convierte (§4).

**Concepto del template:** «Mándanos una foto» es una web de urgencias **con aspecto de chat**: fondo papel (`#f5efe4`), primario verde azulado (`#0e7490`) y un asistente de WhatsApp. Las fotos se ven **verticales 3:4 con esquinas redondeadas, como fotos recibidas en un chat**, nunca a sangre. Ficha de estilo de la entrega de Claude Design: **«hecha con el móvil»**: gran angular, vertical, a la altura de la mano, algo inclinada pero nítida; **luz de casa real** (bombilla cálida + ventana fría, sin flash, algo de ruido); color natural de móvil con blancos amarillentos. Materia: **pisos antiguos de Barcelona** (fusibles de porcelana, papel pintado, molduras, baquelita, mosaico hidráulico). Como mucho una mano desenfocada; sin caras, llamas, humo ni texto legible.

**Registros:**

- **Móvil del cliente** (servicios y fotos «antes»): las hace el vecino con su móvil para mandárselas al electricista por WhatsApp: «mira, esto me pasa». Encuadre más torpe, luz de casa tal cual.
- **Móvil del electricista** (trabajos «después» y empresa): las hace el electricista con su iPhone al terminar, para devolverle al cliente el «así queda». Algo más cuidadas, pero igual de caseras.

No hay sesión profesional: todo el template va de fotos de WhatsApp.

Ubicación de los datos de ejemplo: Barcelona (Gràcia, Eixample, Sants) y L'Hospitalet: pisos antiguos con molduras, papel pintado y mosaico hidráulico.

Tres cosas propias de este template:

- **Vertical.** Todas son verticales, como una foto de móvil.
- **Esquinas.** La web no pone etiquetas desde core 0.8.0, pero las esquinas se redondean: motivo centrado.
- **Dos parejas antes/después** (cuadro de Gràcia y enchufe del Eixample): la del «antes» la hace el cliente y la del «después» el electricista, **desde el mismo sitio**.

Cada ficha cambia a propósito de estancia, mezcla de luces y quién hace la foto, para que la serie no parezca catorce veces la misma foto.

---

## 1. Tabla resumen

| Ficha | Archivo final | Qué se ve | Proporción (ChatGPT) | Registro |
|---|---|---|---|---|
| 7.1 | `servicio-enchufe-quemado.webp` | **Foto ancla.** Enchufe ennegrecido sobre papel pintado, luz de bombilla | 4:5 (se ve 3:4) | Móvil del cliente |
| 7.2 | `servicio-diferencial.webp` | Cuadro con el diferencial bajado, con la linterna del móvil | 4:5 (se ve 3:4) | Móvil del cliente |
| 7.3 | `servicio-cuadro-antiguo.webp` | Cuadro de fusibles de porcelana en un recibidor | 4:5 (se ve 3:4) | Móvil del cliente |
| 7.4 | `servicio-luces.webp` | Lámpara de techo con moldura de escayola | 4:5 (se ve 3:4) | Móvil del cliente |
| 7.5 | `servicio-plafon.webp` | Plafón descolgado con cables a la vista | 4:5 (se ve 3:4) | Móvil del cliente |
| 7.6 | `servicio-boletin.webp` | Contador antiguo en un armario de escalera | 4:5 (se ve 3:4) | Móvil del cliente |
| 7.7 | `antes-gracia.webp` | **Antes (cliente):** cuadro de fusibles en un recibidor | 4:5 (se ve 3:4) | Cliente (antes) y electricista (después) |
| 7.8 | `trabajo-gracia.webp` | **Después (electricista):** cuadro nuevo en el mismo recibidor | 4:5 (se ve 3:4) | Cliente (antes) y electricista (después) |
| 7.9 | `antes-eixample.webp` | **Antes (cliente):** enchufe quemado | 4:5 (se ve 3:4) | Cliente (antes) y electricista (después) |
| 7.10 | `trabajo-eixample.webp` | **Después (electricista):** enchufe nuevo en la misma pared | 4:5 (se ve 3:4) | Cliente (antes) y electricista (después) |
| 7.11 | `trabajo-sants.webp` | Lámpara nueva colgada en un techo alto | 4:5 (se ve 3:4) | Móvil del electricista |
| 7.12 | `trabajo-hospitalet.webp` | Enchufes dobles nuevos en la pared de un salón, sin regletas | 4:5 (se ve 3:4) | Móvil del electricista |
| 7.13 | `empresa-mochila.webp` | Bolsa de herramientas abierta sobre un suelo hidráulico | 4:5 (se ve 3:4) | Móvil del electricista |
| 7.14 | `galeria-mecanismos.webp` | Mecanismos nuevos en una pared recién pintada | 4:5 (se ve 3:4) | Móvil del electricista |

---

## 2. Bloque de estilo común

Pégalo al principio de **cada** conversación, antes del prompt de la ficha (copia todo el bloque).

```
Voy a pedirte una fotografía para la web de ejemplo de un electricista de Barcelona (España) al que sus clientes le mandan fotos de sus averías por WhatsApp. Estas reglas valen para toda la serie. La escena concreta (quién hace la foto, plano, objeto, espacio, luz y composición) te la doy en el siguiente mensaje y manda sobre cualquier costumbre: síguela al pie de la letra.

QUÉ TIPO DE FOTO ES
- Foto de MÓVIL, VERTICAL, de las que se mandan por WhatsApp. Gran angular del móvil, a la altura de la mano, algo inclinada pero NÍTIDA. Modo foto estándar, sin modo retrato ni filtros, algo de ruido.
- La escena dice quién la hace: el CLIENTE (encuadre más torpe, deprisa) o el ELECTRICISTA con su iPhone (algo más cuidada).
- LUZ DE CASA REAL: la bombilla cálida de la estancia encendida mezclada con la luz fría de una ventana. Sin flash (salvo que la escena hable de la linterna del móvil). Blancos algo amarillentos, como los saca un móvil con luz de bombilla.

COLOR
- Natural de móvil: blancos amarillentos, papel pintado de colores apagados, maderas, baldosa hidráulica. Nada de filtros.

MATERIA
- Pisos antiguos de Barcelona: fusibles de porcelana, interruptores de baquelita, papel pintado, molduras de escayola, techos altos, mosaico hidráulico. En lo nuevo: mecanismos europeos blancos.

PROHIBIDO EN ESTA SERIE
- Caras o cuerpos; como mucho una mano desenfocada si la escena lo pide. Reflejos de personas.
- Llamas, chispas, humo. Texto, cifras, logos o marcas legibles. Enchufes americanos.
- Capturas de pantalla de WhatsApp o marcos de móvil: es la foto en sí, no una captura.
- Aspecto de cine, anuncio o banco de imágenes: bokeh, viñeteado, filtros, render 3D.
- Collage o varios paneles: una única fotografía.

COMPOSICIÓN (la web la muestra como una foto en un chat, con esquinas redondeadas)
- VERTICAL. El motivo CENTRADO; nada importante en los bordes.

Cuando lo hayas entendido, espera mi siguiente mensaje con la escena concreta.
```

> Si prefieres ahorrar un mensaje, pega el bloque de estilo y el prompt de la ficha juntos (quitando la última línea del bloque, «Cuando lo hayas entendido…»).

---

## 3. Fichas

### Ficha 7.1 · `servicio-enchufe-quemado.webp`

**Dónde sale:** servicio «Enchufe quemado». Es la **foto ancla**.

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL CLIENTE.

QUIÉN Y POR QUÉ: la hace una vecina con su móvil en el dormitorio de un piso de Gràcia, por la noche, para mandársela al electricista: «esto huele a quemado».

PLANO: de cerca, vertical, algo inclinada, a la altura de la mano.

OBJETO: un enchufe antiguo con la tapa ennegrecida y algo derretida en un lado, sobre un papel pintado de flores pequeñas en tonos apagados, con un cerco oscuro alrededor. Sin humo.

LUZ: la bombilla cálida de la lámpara de la mesilla, desde la DERECHA; nada de ventana (es de noche).

COMPOSICIÓN: el enchufe en el centro.
```

---

### Ficha 7.2 · `servicio-diferencial.webp`

**Dónde sale:** servicio «Salta el diferencial».

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL CLIENTE.

QUIÉN Y POR QUÉ: la hace un vecino con su móvil, sin luz en casa, alumbrando con la linterna del propio móvil.

PLANO: frontal al cuadro, vertical, de cerca.

OBJETO: un cuadro pequeño en un recibidor, con la tapa abierta y un diferencial blanco con la palanca BAJADA. La linterna del móvil (el flash en modo linterna) deja un brillo frontal y el resto oscuro.

COMPOSICIÓN: el diferencial en el centro.
```

---

### Ficha 7.3 · `servicio-cuadro-antiguo.webp`

**Dónde sale:** servicio «Cuadro antiguo».

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL CLIENTE.

QUIÉN Y POR QUÉ: la hace una vecina con su móvil en el recibidor de un piso del Eixample, para preguntar si hay que cambiarlo.

PLANO: frontal, vertical, algo inclinada.

OBJETO: un cuadro antiguo sobre una tabla de madera oscura: fusibles de porcelana blanca con tapones, un interruptor de baquelita negro y cables de tela.

ESPACIO: pared con papel pintado de rayas apagadas y una moldura.

LUZ: bombilla cálida del recibidor más algo de luz fría de un balcón al fondo.

COMPOSICIÓN: el cuadro centrado.
```

---

### Ficha 7.4 · `servicio-luces.webp`

**Dónde sale:** servicio «Las luces parpadean».

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL CLIENTE.

QUIÉN Y POR QUÉ: la hace un vecino con su móvil apuntando al techo del salón: «parpadea todo el rato».

PLANO: contrapicado, vertical.

OBJETO: una lámpara de techo de tres brazos con bombillas encendidas, colgada de un florón de escayola con moldura, en un techo alto.

LUZ: las propias bombillas cálidas y algo de luz fría de un balcón.

COMPOSICIÓN: la lámpara en el centro.
```

---

### Ficha 7.5 · `servicio-plafon.webp`

**Dónde sale:** servicio «Plafones y lámparas».

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL CLIENTE.

QUIÉN Y POR QUÉ: la hace una vecina con su móvil en la cocina: el plafón se ha descolgado.

PLANO: contrapicado, vertical.

OBJETO: un plafón redondo de cristal blanco colgando de un lado, con los cables y la regleta a la vista en el techo.

LUZ: la luz fría de la ventana de la cocina; la bombilla, apagada.

COMPOSICIÓN: el plafón en el centro.
```

---

### Ficha 7.6 · `servicio-boletin.webp`

**Dónde sale:** servicio «Boletín eléctrico».

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL CLIENTE.

QUIÉN Y POR QUÉ: la hace un vecino con su móvil en la escalera de su finca, porque la compañía le pide el boletín.

PLANO: frontal, vertical, de cerca.

OBJETO: un contador antiguo de disco, negro y gris, con la ventanita de cifras ILEGIBLE, dentro de un armario de madera pintada de la escalera.

LUZ: la bombilla de la escalera, cálida.

COMPOSICIÓN: el contador centrado.
```

---

### Fichas 7.7 y 7.8 · `antes-gracia.webp` y `trabajo-gracia.webp` (misma conversación)

**Dónde salen:** trabajo «Cuadro en Gràcia», con el «antes» en un deslizador. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: CLIENTE (ANTES) Y ELECTRICISTA (DESPUÉS). Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace una vecina con su móvil en su recibidor de Gràcia, para pedir presupuesto.

PLANO: frontal, vertical.

OBJETO: un cuadro de fusibles de porcelana sobre tabla de madera, con cables de tela grapados alrededor.

ESPACIO: papel pintado verde apagado con dibujo pequeño, una moldura arriba, un perchero de madera a un lado.

LUZ: bombilla cálida del recibidor.

COMPOSICIÓN: el cuadro centrado.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía VERTICAL 4:5 (Claude la recorta a 3:4).

CAMBIOS: ahora la hace el electricista con su iPhone al terminar, desde el mismo sitio. En lugar del cuadro viejo, un cuadro nuevo empotrado con tapa blanca cerrada; los cables de tela ya no están y la pared está repasada. El papel pintado, el perchero y la luz, igual.
```

---

### Fichas 7.9 y 7.10 · `antes-eixample.webp` y `trabajo-eixample.webp` (misma conversación)

**Dónde salen:** trabajo «Enchufe en el Eixample», con el «antes» en un deslizador. **Las dos con el mismo encuadre exacto.**

Primero:

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: CLIENTE (ANTES) Y ELECTRICISTA (DESPUÉS). Es la foto «ANTES» de una pareja antes/después; luego te pediré la de «después» con el mismo encuadre exacto.

QUIÉN Y POR QUÉ: la hace un vecino con su móvil en la cocina de un piso del Eixample.

PLANO: de cerca, vertical, algo inclinada.

OBJETO: un enchufe sobre el azulejo blanco de la cocina, junto a la encimera, con un lado ennegrecido y una regleta desenchufada al lado.

LUZ: luz fría de la ventana de la cocina y el fluorescente cálido encendido.

COMPOSICIÓN: el enchufe centrado.
```

Después, en la misma conversación:

```
Ahora la foto «DESPUÉS»: EXACTAMENTE el mismo encuadre, la misma altura, el mismo espacio y la misma luz que la anterior, como si la cámara no se hubiera movido. Fotografía VERTICAL 4:5 (Claude la recorta a 3:4).

CAMBIOS: ahora la hace el electricista con su iPhone, desde el mismo sitio: un enchufe doble europeo nuevo, blanco y limpio; la regleta ya no está. El azulejo y la luz, igual.
```

---

### Ficha 7.11 · `trabajo-sants.webp`

**Dónde sale:** trabajo «Lámpara en Sants».

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL ELECTRICISTA.

QUIÉN Y POR QUÉ: la hace el electricista con su iPhone al colgar una lámpara en un piso de Sants.

PLANO: contrapicado, vertical.

OBJETO: una lámpara de techo nueva, una campana sencilla de metal blanco, colgada en un techo alto con moldura de escayola; la bombilla encendida.

LUZ: la bombilla cálida y la luz fría del balcón.

COMPOSICIÓN: la lámpara en el centro.
```

---

### Ficha 7.12 · `trabajo-hospitalet.webp`

**Dónde sale:** trabajo «Enchufes en L'Hospitalet».

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL ELECTRICISTA.

QUIÉN Y POR QUÉ: la hace el electricista con su iPhone en el salón de un piso de L'Hospitalet, al terminar.

PLANO: algo picado, vertical.

OBJETO: dos enchufes dobles europeos nuevos, blancos, en la pared baja de un salón detrás de un mueble de televisión de madera; ni una regleta.

LUZ: bombilla cálida de una lámpara de pie y luz fría del balcón.

COMPOSICIÓN: los enchufes centrados.
```

---

### Ficha 7.13 · `empresa-mochila.webp`

**Dónde sale:** página /empresa.

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL ELECTRICISTA.

QUIÉN Y POR QUÉ: la hace el electricista con su iPhone al llegar a un piso, con la bolsa en el suelo del recibidor.

PLANO: cenital, vertical.

OBJETO: una bolsa de herramientas de lona abierta, con destornilladores, un comprobador y cinta aislante, sin logos, sobre un mosaico hidráulico de dibujo geométrico.

LUZ: bombilla cálida del recibidor y algo de luz de ventana.

COMPOSICIÓN: la bolsa centrada.
```

---

### Ficha 7.14 · `galeria-mecanismos.webp`

**Dónde sale:** galería (solo se ve sin trabajos).

```
Fotografía VERTICAL 4:5 (Claude la recorta a 3:4), una única imagen. Registro: MÓVIL DEL ELECTRICISTA.

QUIÉN Y POR QUÉ: la hace el electricista con su iPhone al terminar.

PLANO: frontal, vertical.

OBJETO: un interruptor y un enchufe europeos nuevos, blancos, en una pared blanca recién pintada, junto al marco de una puerta antigua de madera.

LUZ: luz de ventana fría y bombilla cálida.

COMPOSICIÓN: los mecanismos centrados.
```

---

## 4. Nota final: formato y conversión

- ChatGPT entrega **PNG de 1448×1086 (4:3)**, **1254×1254 (1:1)** o **1122×1402 (4:5)**. Cada ficha se pide en una de esas tres; los recortes de la web los hace el CSS. Si una llega en otra proporción (por ejemplo 1536×1024), Claude la normaliza recortando solo por los lados.
- Todas se piden en vertical 4:5 y Claude las recorta a 3:4 quitando un poco por los lados: por eso el motivo va centrado.
- Claude las revisa en una hoja de contactos y las convierte a **WebP calidad 90** (sin ampliar, sin metadatos) con el **nombre exacto** de la tabla de §1, en `templates/electricidad/electricidad-7/public/ejemplo/`; borra los `.jpg` de relleno y cambia los `src` de `site.config.ts`.
- Después actualiza `public/ejemplo/CREDITOS.md` (origen «Generada con IA (ChatGPT, OpenAI)»), comprueba que cada `alt` describe lo que se ve (con tu OK si hay que cambiarlo), que todas siguen con `origen: "ia"`, y rehace las capturas de la galería (`pnpm --filter galeria capturas electricidad-7`).
- **Las fotos de IA son solo para demos.** Nunca se presentan como trabajos de un cliente real.
