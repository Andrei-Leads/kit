# Salud del workflow «lead → web en Vercel»

> Creado el 19/12/2026. Workflow: `.github/workflows/salud.yml`.

## Qué es

Una comprobación automática que hace, con datos ficticios, lo mismo que haremos con un lead real: copia un template fuera del monorepo, instala core desde GitHub Packages, compila y despliega en Vercel. Si algo se ha roto (un token caducado, Supabase pausado, un template que no compila, Vercel que no despliega), te enteras **antes** de las llamadas de las 16:00, no con un lead esperando.

*Para un niño de 12 años:* es como probar la linterna antes de entrar en la cueva, no cuando ya estás dentro a oscuras.

## Cuándo se ejecuta

- **Sola:** de lunes a viernes a las 14:00 (hora de Valencia en invierno; 15:00 en verano).
- **A mano:** GitHub → repo `kit` → *Actions* → «Salud del workflow» → *Run workflow*. Se puede elegir otro template. Tarda unos 5 minutos.
- Coste: unos 5 minutos de Actions por ejecución, ~110 minutos al mes de los 2.000 gratis del plan Free.

## Qué comprueba (cada paso es una fila en Actions)

| Paso | Si falla, significa… | Qué hacer |
|---|---|---|
| 1. Secretos configurados | Falta algún secreto | Añadirlo (abajo) |
| 2. Token de GitHub | Caducado, sin permiso `repo`, no eres admin de `Andrei-Leads` o caduca en < 14 días | Crear uno nuevo y actualizar `SALUD_GH_TOKEN` (y donde lo use el workflow `/web`) |
| 3. Token de lectura de core | El token de `NPM_RC` de Vercel no descarga core o caduca en < 14 días | Renovarlo: aquí (`NPM_READ_TOKEN`) **y** en `NPM_RC` de cada proyecto de Vercel (§8 de `AGENTS.md`) |
| 4. Supabase | Proyecto pausado o caído | Restaurarlo en el panel de Supabase |
| 5–6. Copiar, instalar y compilar | El template ya no compila con la última versión de core | Abrir un thread para arreglarlo; mientras, usar otro template |
| 7. Desplegar en Vercel | Token de Vercel caducado, límite del plan o fallo del build en Vercel | Mirar el log del paso |
| 8. La web responde | La web no carga o ha perdido el `noindex` | Mirar el despliegue en Vercel |

Si la ejecución automática falla, se abre una issue «Salud del workflow: fallo» asignada a DreiSup (te llega por email). Si ya hay una abierta, se añade un comentario. Ciérrala cuando esté arreglado.

**No comprueba** la descarga de fotos desde tu PC: solo funciona con el PC encendido.

## Configuración (una sola vez)

### A. Proyecto de prueba en Vercel

1. Proyecto `salud-workflow` (creado por Claude el 19/12/2026 en el equipo de Vercel; Node 22, protección de Vercel solo en *previews*, así que la URL de producción es pública: datos ficticios y `noindex`).
   - **Project ID:** `prj_auRInaiUH2k9nZhnd0EcGwDFmtb3`
   - **Team ID:** `team_2TdXJ2wOCfLnUEzp3XaOjPFL`
2. En ese proyecto, *Settings → Environment Variables*: `NPM_RC` con el mismo contenido que en las webs de clientes (§8 de `AGENTS.md`), en *Production*.
3. Crea un token en *Account Settings → Tokens*: nombre `GitHub Actions — salud-workflow`, alcance el equipo, caducidad 1 año. Guárdalo en Bitwarden.

### B. Token de GitHub para crear repos

*Settings → Developer settings → Personal access tokens → Tokens (classic)*: permiso `repo`, 90 días, nota `Claude — crear repos de webs en Andrei-Leads`. Guárdalo en Bitwarden. Es el mismo que usará el workflow `/web` para crear el repo de cada web.

### C. Secretos del repo `kit`

GitHub → `kit` → *Settings → Secrets and variables → Actions → New repository secret*. Pega cada valor en el formulario (nunca en la terminal):

| Secreto | Valor |
|---|---|
| `SALUD_GH_TOKEN` | El token del paso B |
| `NPM_READ_TOKEN` | El token `ghp_…` de solo lectura que va en `NPM_RC` de Vercel (Bitwarden) |
| `VERCEL_TOKEN` | El token del paso A.3 |
| `VERCEL_ORG_ID` | `team_2TdXJ2wOCfLnUEzp3XaOjPFL` |
| `VERCEL_PROJECT_ID` | `prj_auRInaiUH2k9nZhnd0EcGwDFmtb3` |
| `SUPABASE_URL` | `https://drhqambskwkogfgnntiq.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | La clave publicable de Supabase (*Project Settings → API Keys*); es pública, no la secreta |

### D. Primera prueba

*Actions → Salud del workflow → Run workflow*. Los 8 pasos deben salir en verde.

## Decisiones

- **GitHub Action, no tarea de Claude ni script en el PC** (Ysst, 19/12/2026): gratis, sin tokens de Claude y avisa sola.
- **Sin analítica** en las webs de leads (Ysst, 19/12/2026): `analitica.vercel` se queda en `false`.
