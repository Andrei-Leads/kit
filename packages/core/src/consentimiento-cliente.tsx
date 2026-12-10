"use client";

/*
 * Consentimiento de cookies de terceros (desde 0.9.0). Hoy solo hay uno: el
 * mapa de Google Maps (Google pone sus cookies al cargar el iframe).
 *
 * La elección se guarda en `localStorage` (clave `consentimiento-cookies`)
 * con su fecha: es almacenamiento técnico para recordar la decisión, exento de
 * consentimiento. Caduca a los 13 meses (AEPD: renovar como mucho cada 24) y
 * entonces se vuelve a preguntar. El aviso, el mapa y el botón de /cookies
 * leen el mismo estado y se enteran al momento de un cambio (evento propio y
 * `storage` para otras pestañas).
 */
import { useSyncExternalStore } from "react";

const CLAVE = "consentimiento-cookies";
const EVENTO = "consentimiento-cookies";
const CADUCA_MS = 13 * 30 * 24 * 60 * 60 * 1000;

/** `null` = sin decidir (o aún sin leer, en el servidor); `true` aceptado; `false` rechazado. */
export type EstadoConsentimiento = boolean | null;

function leer(): EstadoConsentimiento {
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    if (!crudo) return null;
    const { google, fecha } = JSON.parse(crudo) as { google?: unknown; fecha?: unknown };
    if (typeof google !== "boolean" || typeof fecha !== "string") return null;
    if (Date.now() - Date.parse(fecha) > CADUCA_MS) return null;
    return google;
  } catch {
    return null;
  }
}

export function guardarConsentimiento(google: boolean | null) {
  try {
    if (google === null) window.localStorage.removeItem(CLAVE);
    else window.localStorage.setItem(CLAVE, JSON.stringify({ google, fecha: new Date().toISOString() }));
  } catch {
    // Sin almacenamiento (modo privado estricto): la elección vale solo para esta página.
  }
  memoria = google;
  window.dispatchEvent(new Event(EVENTO));
}

let memoria: EstadoConsentimiento | undefined;

function suscribir(avisar: () => void) {
  const alCambiar = () => {
    memoria = undefined;
    avisar();
  };
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", alCambiar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", alCambiar);
  };
}

function instantanea(): EstadoConsentimiento {
  if (memoria === undefined) memoria = leer();
  return memoria;
}

/** Estado del consentimiento. En el servidor y en la hidratación, `undefined` (aún no se sabe). */
export function useConsentimiento(): EstadoConsentimiento | undefined {
  return useSyncExternalStore(suscribir, instantanea, () => undefined);
}
