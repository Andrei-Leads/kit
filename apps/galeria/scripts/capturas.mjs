#!/usr/bin/env node
// Capturas de los templates para la galería.
//
// Uso (desde kit/apps/galeria):
//   pnpm capturas                      → todos los templates
//   pnpm capturas --faltan             → solo los que aún no tienen capturas
//   pnpm capturas fontaneria-2 reformas-1   → solo esos
//
// Para cada template: lo compila si no tiene .next, lo arranca con `next start`,
// abre la home en Chromium (escritorio 1280 px y móvil 390 px), recorre la
// página para que carguen las fotos y guarda 4 archivos en
// public/capturas/<template>/:
//   escritorio.webp (primera pantalla), movil.webp (primera pantalla, 2x),
//   escritorio-completa.jpg y movil-completa.jpg (página entera).
// La fecha y el alto de cada captura quedan en public/capturas/capturas.json.
// Además, rellena lib/anadidos.json con la fecha de alta de los templates que no la tengan.
//
// Necesita Playwright con Chromium (las sesiones de Claude en la nube ya lo traen;
// en local: `npx playwright install chromium` una vez).

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const galeria = path.resolve(aqui, "..");
const kit = path.resolve(galeria, "../..");
const destino = path.join(galeria, "public/capturas");
const registro = path.join(destino, "capturas.json");
const archivoAnadidos = path.join(galeria, "lib/anadidos.json");

// sharp viene con next: se carga desde ahí para no añadir dependencias.
const requireDesdeNext = createRequire(createRequire(import.meta.url).resolve("next/package.json"));
const sharp = requireDesdeNext("sharp");

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
}

const args = process.argv.slice(2);
const soloFaltan = args.includes("--faltan");
const pedidos = args.filter((a) => !a.startsWith("--"));

const templates = [];
for (const nicho of fs.readdirSync(path.join(kit, "templates")).sort()) {
  const dirNicho = path.join(kit, "templates", nicho);
  if (!fs.statSync(dirNicho).isDirectory()) continue;
  for (const nombre of fs.readdirSync(dirNicho).sort()) {
    const dir = path.join(dirNicho, nombre);
    if (fs.existsSync(path.join(dir, "package.json"))) templates.push({ nombre, dir });
  }
}

// Fecha en que cada template entró en el kit (primer commit de su package.json).
// Se guarda en lib/anadidos.json porque en Vercel el clon de git es superficial y
// `git log` daría la misma fecha a todos. Solo se calcula para los que faltan.
const anadidos = fs.existsSync(archivoAnadidos) ? JSON.parse(fs.readFileSync(archivoAnadidos, "utf8")) : {};
for (const { nombre, dir } of templates) {
  if (anadidos[nombre]) continue;
  const r = spawnSync("git", ["log", "--diff-filter=A", "--format=%as", "--", path.join(dir, "package.json")], {
    cwd: kit,
    encoding: "utf8",
  });
  const fecha = r.status === 0 ? r.stdout.trim().split("\n").filter(Boolean).pop() : null;
  // Sin commit todavía (template recién creado): hoy.
  anadidos[nombre] = fecha || new Date().toISOString().slice(0, 10);
}
fs.writeFileSync(archivoAnadidos, JSON.stringify(Object.fromEntries(Object.entries(anadidos).sort()), null, 2) + "\n");

const fechas = fs.existsSync(registro) ? JSON.parse(fs.readFileSync(registro, "utf8")) : {};
const lista = templates.filter(({ nombre }) => {
  if (pedidos.length) return pedidos.includes(nombre);
  if (soloFaltan) return !fs.existsSync(path.join(destino, nombre, "escritorio.webp"));
  return true;
});
const desconocidos = pedidos.filter((p) => !templates.some((t) => t.nombre === p));
if (desconocidos.length) {
  console.error(`No existen: ${desconocidos.join(", ")}`);
  process.exit(1);
}
if (!lista.length) {
  console.log("Nada que capturar.");
  process.exit(0);
}

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function arrancar(dir, puerto) {
  const proceso = spawn("pnpm", ["exec", "next", "start", "-p", String(puerto)], {
    cwd: dir,
    stdio: "ignore",
    detached: true,
  });
  for (let i = 0; i < 60; i++) {
    await esperar(500);
    try {
      const r = await fetch(`http://localhost:${puerto}/`);
      if (r.ok) return proceso;
    } catch {}
  }
  process.kill(-proceso.pid);
  throw new Error("el servidor no arrancó en 30 s");
}

async function recorrer(page) {
  // Baja poco a poco para que carguen las fotos diferidas y se disparen los revelados.
  await page.evaluate(async () => {
    const paso = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += paso) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle").catch(() => {});
  await esperar(600);
}

async function capturar(browser, url, { ancho, alto, escala, movil }) {
  const ctx = await browser.newContext({
    viewport: { width: ancho, height: alto },
    deviceScaleFactor: escala,
    isMobile: movil,
    hasTouch: movil,
    // Sin animaciones: los revelados con el scroll salen ya visibles.
    reducedMotion: "reduce",
    locale: "es-ES",
  });
  // Sin el aviso de cookies de core (≥ 0.9.0) tapando la página: se guarda una
  // elección («rechazar») antes de cargar, así el mapa sale como recuadro.
  await ctx.addInitScript(() => {
    window.localStorage.setItem(
      "consentimiento-cookies",
      JSON.stringify({ google: false, fecha: new Date().toISOString() }),
    );
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await recorrer(page);
  const pantalla = await page.screenshot({ type: "png" });
  const completa = await page.screenshot({ type: "png", fullPage: true });
  await ctx.close();
  return { pantalla, completa };
}

const browser = await chromium.launch();
let puerto = 4100;
const fallos = [];

for (const { nombre, dir } of lista) {
  console.log(`→ ${nombre}`);
  try {
    if (!fs.existsSync(path.join(dir, ".next", "BUILD_ID"))) {
      console.log("  compilando…");
      const r = spawnSync("pnpm", ["build"], { cwd: dir, stdio: "inherit" });
      if (r.status !== 0) throw new Error("falló el build");
    }
    const servidor = await arrancar(dir, puerto);
    const url = `http://localhost:${puerto}/`;
    puerto++;
    try {
      const salida = path.join(destino, nombre);
      fs.mkdirSync(salida, { recursive: true });

      const escritorio = await capturar(browser, url, { ancho: 1280, alto: 800, escala: 1, movil: false });
      const movil = await capturar(browser, url, { ancho: 390, alto: 844, escala: 2, movil: true });

      await sharp(escritorio.pantalla).webp({ quality: 80 }).toFile(path.join(salida, "escritorio.webp"));
      await sharp(movil.pantalla).webp({ quality: 80 }).toFile(path.join(salida, "movil.webp"));
      // Páginas enteras en JPEG: WebP no admite más de 16.383 px de alto.
      const metaEscritorio = await sharp(escritorio.completa, { limitInputPixels: false }).metadata();
      await sharp(escritorio.completa, { limitInputPixels: false })
        .jpeg({ quality: 72, mozjpeg: true })
        .toFile(path.join(salida, "escritorio-completa.jpg"));
      // La móvil completa se guarda a 1x (390 px de ancho) para que no pese demasiado.
      const metaMovil = await sharp(movil.completa, { limitInputPixels: false }).metadata();
      await sharp(movil.completa, { limitInputPixels: false })
        .resize({ width: Math.round(metaMovil.width / 2) })
        .jpeg({ quality: 72, mozjpeg: true })
        .toFile(path.join(salida, "movil-completa.jpg"));

      fechas[nombre] = {
        fecha: new Date().toISOString().slice(0, 10),
        altoEscritorio: metaEscritorio.height,
        altoMovil: Math.round(metaMovil.height / 2),
      };
      console.log("  ✓");
    } finally {
      process.kill(-servidor.pid);
    }
  } catch (e) {
    console.error(`  ✗ ${e.message}`);
    fallos.push(nombre);
  }
}

await browser.close();
fs.writeFileSync(registro, JSON.stringify(Object.fromEntries(Object.entries(fechas).sort()), null, 2) + "\n");

if (fallos.length) {
  console.error(`\nFallaron: ${fallos.join(", ")}`);
  process.exit(1);
}
console.log(`\nListo: ${lista.length} template(s).`);
