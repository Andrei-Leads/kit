---
"@andrei-leads/core": minor
---

Mapa de Google Maps en todas las webs: `<MapaGoogle config={config} />` (iframe `google.com/maps?…&output=embed`, sin clave de API). Se carga solo cuando el visitante acepta las cookies en el nuevo `<AvisoCookies config={config} />` (barra abajo, «Rechazar» y «Aceptar» iguales; elección guardada 13 meses en `localStorage`); sin aceptar, un recuadro con la dirección y el botón «Ver mapa», que también cuenta como aceptar. `PoliticaCookies` muestra la elección y permite cambiarla (`PreferenciasCookies`). Acepta una vista previa propia como `children` (por ejemplo, una imagen fija del mapa).

Contrato: nuevo bloque opcional `mapa: { google }` (por defecto `true`). Con `google: true`, `PoliticaPrivacidad` añade «Mapa de Google Maps» y `PoliticaCookies` explica las cookies de Google tras el clic; con `false`, no hay mapa ni esos apartados. También `urlMapaGoogle(contacto)` y `urlAbrirGoogleMaps(contacto)`.

Nuevo `<LogoWhatsApp />`: logotipo oficial de WhatsApp (Simple Icons, CC0, `currentColor`) para todos los botones de WhatsApp.

Para tenerlo en una web ya entregada: `pnpm add @andrei-leads/core@^0.9.0`, añadir `<AvisoCookies config={config} />` al layout (después de `<Analitica>`) y `<MapaGoogle config={config} />` a su `/contacto` (no es automático: son archivos del template).
