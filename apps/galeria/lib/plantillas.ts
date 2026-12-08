import fs from "node:fs";
import path from "node:path";

import anadidos from "./anadidos.json";
import type { Plantilla } from "./plantillas-tipos";

// La lista se saca de las carpetas templates/<nicho>/<nicho>-<n> en cada build:
// un template nuevo aparece solo en cuanto tiene package.json con su campo «galeria».

const NICHOS: Record<string, string> = {
  fontaneria: "Fontanería",
  electricidad: "Electricidad",
  reformas: "Reformas",
  "carpinteria-metalica": "Carpintería metálica",
  "carpinteria-madera": "Carpintería de madera",
  tienda: "Tienda",
};
const ORDEN_NICHOS = Object.keys(NICHOS);

// turbopackIgnore: la galería solo lee templates/ al compilar; sin esto, Turbopack rastrea ~11.000 archivos.
const KIT = path.resolve(/* turbopackIgnore: true */ process.cwd(), "../..");
const CAPTURAS = path.join(/* turbopackIgnore: true */ process.cwd(), "public/capturas");

function nichoNombre(nicho: string) {
  return NICHOS[nicho] ?? nicho.charAt(0).toUpperCase() + nicho.slice(1).replaceAll("-", " ");
}

// Primer párrafo de CLIENTE-REAL.md (después del título): describe el diseño.
function resumenClienteReal(archivo: string): string | null {
  if (!fs.existsSync(archivo)) return null;
  const bloques = fs.readFileSync(archivo, "utf8").split(/\n\s*\n/);
  const parrafo = bloques.find((b) => {
    const t = b.trim();
    return t && !t.startsWith("#") && !t.startsWith("**") && !t.startsWith("-") && !t.startsWith(">");
  });
  return parrafo ? parrafo.replace(/\s+/g, " ").replace(/`/g, "").trim() : null;
}

function numero(nombre: string) {
  const m = nombre.match(/(premium-)?(\d+)$/);
  if (!m) return 0;
  return (m[1] ? 100 : 0) + Number(m[2]);
}

let cache: Plantilla[] | null = null;

export function plantillas(): Plantilla[] {
  if (cache) return cache;
  const fechas: Record<string, { fecha: string; altoEscritorio: number; altoMovil: number }> = fs.existsSync(path.join(CAPTURAS, "capturas.json"))
    ? JSON.parse(fs.readFileSync(path.join(CAPTURAS, "capturas.json"), "utf8"))
    : {};

  const lista: Plantilla[] = [];
  const dirTemplates = path.join(KIT, "templates");
  for (const nicho of fs.readdirSync(dirTemplates)) {
    const dirNicho = path.join(dirTemplates, nicho);
    if (!fs.statSync(dirNicho).isDirectory()) continue;
    for (const nombre of fs.readdirSync(dirNicho)) {
      const dir = path.join(dirNicho, nombre);
      const pkgArchivo = path.join(dir, "package.json");
      if (!fs.existsSync(pkgArchivo)) continue;
      const pkg = JSON.parse(fs.readFileSync(pkgArchivo, "utf8"));
      const g = pkg.galeria ?? {};
      if (!pkg.galeria) {
        console.warn(`[galería] ${nombre}: falta el campo «galeria» en package.json`);
      }
      const tieneCapturas = fs.existsSync(path.join(CAPTURAS, nombre, "escritorio.webp"));
      if (!(anadidos as Record<string, string>)[nombre]) {
        console.warn(`[galería] ${nombre}: sin fecha de alta en lib/anadidos.json. Ejecuta: pnpm --filter galeria capturas ${nombre}`);
      }
      if (!tieneCapturas) {
        console.warn(`[galería] ${nombre}: sin capturas. Ejecuta: pnpm --filter galeria capturas ${nombre}`);
      }
      lista.push({
        nombre,
        nicho,
        nichoNombre: nichoNombre(nicho),
        apodo: g.apodo ?? nombre,
        tipo: g.tipo ?? "proyecto",
        idea: g.idea ?? "",
        linea: nombre.includes("premium") ? "premium" : "estandar",
        generacion: fs.existsSync(path.join(dir, "components/base")) ? "nueva" : "primera",
        clienteReal: fs.existsSync(path.join(dir, "CLIENTE-REAL.md")),
        resumen: resumenClienteReal(path.join(dir, "CLIENTE-REAL.md")),
        ruta: `templates/${nicho}/${nombre}`,
        fecha: fechas[nombre]?.fecha ?? null,
        anadido: (anadidos as Record<string, string>)[nombre] ?? fechas[nombre]?.fecha ?? "2026-01-01",
        capturas: tieneCapturas
          ? {
              escritorio: `/capturas/${nombre}/escritorio.webp`,
              movil: `/capturas/${nombre}/movil.webp`,
              escritorioCompleta: `/capturas/${nombre}/escritorio-completa.jpg`,
              movilCompleta: `/capturas/${nombre}/movil-completa.jpg`,
              altoEscritorio: fechas[nombre]?.altoEscritorio ?? 4000,
              altoMovil: fechas[nombre]?.altoMovil ?? 8000,
            }
          : null,
      });
    }
  }

  lista.sort((a, b) => {
    const na = ORDEN_NICHOS.indexOf(a.nicho);
    const nb = ORDEN_NICHOS.indexOf(b.nicho);
    if (na !== nb) return (na < 0 ? 99 : na) - (nb < 0 ? 99 : nb);
    return numero(a.nombre) - numero(b.nombre);
  });
  cache = lista;
  return lista;
}
