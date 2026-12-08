# Galería de templates

Web interna con todos los templates de `kit/templates/`, para elegir uno al empezar una web. Sin contraseña y con `noindex` (decisión de Ysst, 7/12/2026).

- **Lista automática:** en cada build lee las carpetas `templates/<nicho>/<nicho>-<n>`. De cada una saca el campo `galeria` de su `package.json` (`apodo`, `tipo`, `idea`), si es premium (por el nombre), si es de la nueva generación (si tiene `components/base/`) y el primer párrafo de su `CLIENTE-REAL.md`.
- **Interfaz (rediseño de Claude Design, 8/12/2026):** barra lateral con árbol de archivos (carpeta «Recientes» + un nicho por carpeta) y previsualización a la derecha. Pasar el ratón = *vistazo* (desaparece al salir); clic = *fijado* (queda en la URL, `/?t=<template>`). `/plantillas/<template>` redirige ahí. shadcn/ui (`base-nova`), lucide y sonner; sin Motion.
- **Fecha de alta (`anadido`):** en `lib/anadidos.json`, porque Vercel clona el repo con poca historia y `git log` daría la misma fecha a todos. `pnpm --filter galeria capturas` añade la de los templates que no la tengan (primer commit de su `package.json`, o hoy si aún no tiene commit). De ella salen «Recientes» (los 10 últimos) y la marca «Nuevo» (14 días).
- **Capturas:** `public/capturas/<template>/` con 4 archivos (primera pantalla en escritorio y móvil, en WebP; páginas enteras en JPEG). Fechas y altos en `public/capturas/capturas.json`.
- **Botón «Copiar comando»:** `cp -r kit/templates/<nicho>/<template> webs/demos/web-<cliente>`, para pegar desde `andrei-leads-tech/`. Después, `docs/nuevo-cliente.md`.

## Al añadir o cambiar un template

Comandos de terminal, desde `kit/`:

```bash
# 1. Campo «galeria» en templates/<nicho>/<template>/package.json (contenido del archivo, no un comando):
#    "galeria": { "apodo": "Plano", "tipo": "proyecto", "idea": "Índice lateral, hoja de medición…" },

# 2. Capturas (compila el template si no tiene .next, lo arranca y lo fotografía):
pnpm --filter galeria capturas <template>

# Solo los que aún no tienen capturas, o todos:
pnpm --filter galeria capturas --faltan
pnpm --filter galeria capturas
```

Necesita Playwright con Chromium. Las sesiones de Claude en la nube ya lo traen; en local, una vez: `npx playwright install chromium`. Las capturas se hacen con `prefers-reduced-motion: reduce`, para que las secciones que aparecen con el scroll salgan visibles.

## Vercel

Proyecto propio con **Root Directory `apps/galeria`** (framework Next.js; el resto por defecto). No usa `@andrei-leads/core`, así que no necesita `NPM_RC`. Vercel clona el repo entero, así que la galería ve `templates/` al compilar. Cada push a `main` la vuelve a publicar.
