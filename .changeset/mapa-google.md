---
"@andrei-leads/core": minor
---

Mapa de Google Maps en todas las webs: `<MapaGoogle config={config} />` (iframe `google.com/maps?…&output=embed`, sin clave de API). No se carga al abrir la página: primero un recuadro con la dirección y el botón «Ver mapa»; el iframe se monta solo tras el clic (el clic es el consentimiento), así que no hace falta banner. Acepta una vista previa propia como `children` (por ejemplo, una imagen fija del mapa).

Contrato: nuevo bloque opcional `mapa: { google }` (por defecto `true`). Con `google: true`, `PoliticaPrivacidad` añade «Mapa de Google Maps» y `PoliticaCookies` explica las cookies de Google tras el clic; con `false`, no hay mapa ni esos apartados. También `urlMapaGoogle(contacto)` y `urlAbrirGoogleMaps(contacto)`.

Para tenerlo en una web ya entregada: `pnpm add @andrei-leads/core@^0.9.0` y añadir `<MapaGoogle config={config} />` a su `/contacto` (no es automático: es un archivo del template).
