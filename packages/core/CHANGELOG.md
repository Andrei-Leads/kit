# @andrei-leads/core

## 0.9.0

### Minor Changes

- 564836d: Mapa de Google Maps en todas las webs: `<MapaGoogle config={config} />` (iframe `google.com/maps?…&output=embed`, sin clave de API). Se carga solo cuando el visitante acepta las cookies en el nuevo `<AvisoCookies config={config} />` (barra abajo, «Rechazar» y «Aceptar» iguales; elección guardada 13 meses en `localStorage`); sin aceptar, un recuadro con la dirección y el botón «Ver mapa», que también cuenta como aceptar. `PoliticaCookies` muestra la elección y permite cambiarla (`PreferenciasCookies`). Acepta una vista previa propia como `children` (por ejemplo, una imagen fija del mapa).
  
  Contrato: nuevo bloque opcional `mapa: { google }` (por defecto `true`). Con `google: true`, `PoliticaPrivacidad` añade «Mapa de Google Maps» y `PoliticaCookies` explica las cookies de Google tras el clic; con `false`, no hay mapa ni esos apartados. También `urlMapaGoogle(contacto)` y `urlAbrirGoogleMaps(contacto)`.
  
  Nuevo `<LogoWhatsApp />`: logotipo oficial de WhatsApp (Simple Icons, CC0, `currentColor`) para todos los botones de WhatsApp.
  
  Para tenerlo en una web ya entregada: `pnpm add @andrei-leads/core@^0.9.0`, añadir `<AvisoCookies config={config} />` al layout (después de `<Analitica>`) y `<MapaGoogle config={config} />` a su `/contacto` (no es automático: son archivos del template).

## 0.8.0

### Minor Changes

- 227d33a: Campo opcional nuevo en el contrato (una web que no lo use no cambia):
  
  - **`acreditaciones[].corto?`:** siglas o nombre corto de la acreditación (≤ 12 caracteres, por ejemplo «RII»), para las cifras y los sellos de los templates. Sin él, cada template decide (electricidad-5 saca las siglas del paréntesis final del nombre).
- 990709c: `etiquetaOrigen` ya no devuelve etiqueta: las webs dejan de mostrar «Imagen generada con IA» y «Foto de tu ficha de Google» (decisión de Ysst, 26/11/2026). `imagen.origen` sigue en el contrato.

### Patch Changes

- 6e11014: Textos por defecto más seguros:
  
  - El primer paso del proceso de tipo proyecto ya no nombra WhatsApp: el texto es «Nos llamas o nos escribes y vemos qué quieres hacer.». Antes salía «Por WhatsApp» también en webs sin WhatsApp.
  - El mensaje de WhatsApp por defecto de `mensajeServicio` pasa el título del servicio a minúscula inicial y acaba en punto: «Hola, quiero información sobre cambio de bañera.». Los templates que pasan su propio texto no cambian.

## 0.7.0

### Minor Changes

- 081c9a4: Dos campos opcionales nuevos en el contrato (una web que no los use no cambia):
  
  - **`videoPano?`:** `{ src, srcAv1?, poster }`, con la misma forma que `videoHero` y el póster obligatorio. Es el vídeo de la sección «pano», la que crece a pantalla completa con el scroll, aparte del vídeo del hero. No entra en Open Graph. Tipo `Video`, igual a `VideoHero`.
  - **`proceso[].imagen?`:** una foto por paso de «Cómo trabajamos». `Paso` lleva `imagen?`, y `pasosProceso` la devuelve tal cual. Los pasos por defecto no llevan foto.

## 0.6.0

### Minor Changes

- 58b3dd2: Lógica común de los templates en core (todo nuevo, nada cambia en lo que ya existía):
  
  - **Formato:** `telefonoVisible`, `listaY`, `mediaVisible`, `direccionLinea` (con `{ provincia: true }` opcional), `urlComoLlegar`, `listaRedes`, `horarioVisible` (fila de urgencias con texto opcional), `iniciales`, `minusculaInicial`, `MESES`, `fechaResena` y `precioDesde`. Tipo `Ancla`.
  - **Mensajes de WhatsApp:** `MENSAJE_GENERICO`, `MENSAJE_NO_ENCONTRADA`, `mensajeGeneral`, `mensajeServicio` y `mensajeTrabajo`. Cada uno acepta el texto por defecto del template.
  - **Rutas y contenido:** `hayTrabajos`, `parametrosServicios` y `parametrosTrabajos` (con el slug de relleno `"_"`, `SLUG_RELLENO`), `buscarServicio`, `buscarTrabajo`, `otrosServicios`, `trabajosDelServicio`, `otrosTrabajos`, `servicioDelTrabajo`, `PASOS_POR_DEFECTO` (urgencias, proyecto y obra técnica) y `pasosProceso`. Tipos `Paso` y `TipoNegocio`.
  
  Una web que no los use no cambia. Para usarlos: importarlos de `@andrei-leads/core` y borrar la copia de `lib/`.
- 2a98eab: Novedades del contrato y de marca (todo opcional; una web que no las use no cambia):
  
  - **`origen?` en toda imagen:** `"cliente"`, `"ficha-google"`, `"ia"` o `"stock"`. `etiquetaOrigen(imagen)` devuelve la etiqueta que hay que pintar: «Imagen generada con IA» (AI Act, art. 50.4) o «Foto de tu ficha de Google». Tipo `OrigenImagen`.
  - **`videoHero?`:** `{ src, srcAv1?, poster }`, con el póster obligatorio. Solo tipo proyecto. El póster entra como imagen de Open Graph después de `imagenesHero[0]`. Tipo `VideoHero`.
  - **`--color-sobre-primario`:** `estiloMarca(config)` devuelve el `style` del `<html>`, con `--color-primario` y el texto que va encima (blanco o `#111111`, el que más contraste dé). Si ninguno llega a 4,5:1, `defineSiteConfig` avisa en la consola sin romper el build. `styles.css` pone `--color-sobre-primario: #ffffff` por defecto. Funciones `colorSobre` y `contraste`.
  
  Para usar el color calculado: en `app/layout.tsx`, `<html lang="es" style={estiloMarca(config)}>`, y en el CSS, el texto sobre el primario con `text-sobre-primario`.

## 0.5.1

### Patch Changes

- 3186b39: Menos JavaScript en el navegador: core declara `"sideEffects": ["./styles.css"]`. Cuando un componente cliente del template usa un botón de core (por ejemplo, el `BotonWhatsApp` del asistente de WhatsApp), el navegador ya no descarga zod con todos sus idiomas, el contrato, las legales ni el SEO: unos 300 KB sin comprimir (~65 KB gzip) menos por página (la home de `carpinteria-metalica-1` pasa de 868 a 571 KB). No cambia nada visible ni en `site.config`.
  
  Webs ya entregadas: lo reciben con `pnpm up @andrei-leads/core` desde la carpeta de la web, y después `pnpm build`, commit y push.

## 0.5.0

### Minor Changes

- 6229939: Analítica del plan Básico: `analitica.vercel` (por defecto `false`) con Vercel Web Analytics sin cookies, medición de clics en llamada y WhatsApp (`phone_click`, `whatsapp_click`) y párrafo en la política de privacidad. Nuevo componente `<Analitica config={config} />`, que cada template pone una vez en el `<body>` de `app/layout.tsx`. Sin `analitica.vercel: true`, no cambia nada.
  
  Webs ya entregadas: al actualizar a esta versión no se mide nada hasta añadir `Analitica` al import de `@andrei-leads/core` y `<Analitica config={config} />` en `app/layout.tsx` (después de `<DatosEstructurados>`). Sin ese componente, `analitica: { vercel: true }` solo cambiaría el texto de `/privacidad`.

## 0.4.0

### Minor Changes

- cff17a7: SEO técnico: sitemap, robots, metadatos por página (canonical, Open Graph, Twitter y descripción generada de los datos; legales con `noindex, follow`), JSON-LD `LocalBusiness` con `description` y `openingHoursSpecification` (sin `aggregateRating`), `formatearHorario` y campo nuevo `seo.indexar` (por defecto `false`: la web lleva `noindex`, robots.txt cerrado y sitemap vacío hasta que se ponga `indexar: true`).
  
  Cambio incompatible: `contacto.horario` pasa de texto libre a franjas estructuradas, y el template lo pinta con `formatearHorario(config.contacto.horario)`. Antes: `horario: [{ dias: "Lunes a viernes", horas: "8:00–14:00 y 16:00–19:00" }, { dias: "Urgencias", horas: "24 horas" }]`. Después: `horario: [{ dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "08:00", cierra: "14:00" }, { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "16:00", cierra: "19:00" }]`, y las urgencias solo con `urgencias24h: true`.

## 0.3.0

### Minor Changes

- 3a82b31: Contrato site.config 0.3.0 para webs multipágina: slugs de servicios y trabajos, trabajos, proceso, acreditaciones, garantías, marcas, precios opcionales, empresa, comunidades, valoración y datos registrales en el aviso legal; cambio incompatible: `servicios[].imagen` (texto) pasa a `servicios[].imagenes` (lista de `{ src, alt }`) y `negocio.logo` (texto) pasa a `{ src, alt }`.
- 77ca4a1: Fotos del hero (imagenesHero) en site.config
- 572a88a: Botón de WhatsApp (BotonWhatsApp) con aspecto personalizable

### Patch Changes

- 24ee09d: Botones de llamada y WhatsApp: el nombre accesible es el texto visible (WCAG 2.5.3)

## 0.2.0

### Minor Changes

- 7c19e5a: Galería y FAQ en site.config
- 7810d7c: Páginas legales, BotonLlamada personalizable, email obligatorio y eliminación de saludo

## 0.1.1

### 0.1.1

- prueba
