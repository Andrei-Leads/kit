"use client";

import { lazy, Suspense, useState, type ReactNode } from "react";

// El mapa (maplibre-gl, ~250 KB) se descarga solo al pulsar el botón: hasta entonces, la imagen fija.
const MapaMaplibre = lazy(() => import("./MapaMaplibre"));

type Props = { lat: number; lng: number; nombre: string; children: ReactNode };

/**
 * Mapa del pie en dos tiempos: primero la imagen fija (sin peticiones a terceros); al pulsar «Ver mapa
 * interactivo», el mapa de mapcn con teselas de OpenFreeMap (esa petición envía la IP del visitante a
 * OpenFreeMap; sin cookies).
 */
export function MapaInteractivo({ lat, lng, nombre, children }: Props) {
  const [abierto, setAbierto] = useState(false);
  if (abierto) {
    return (
      <Suspense fallback={children}>
        <MapaMaplibre lat={lat} lng={lng} nombre={nombre} />
      </Suspense>
    );
  }
  return (
    <div className="relative size-full">
      {children}
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="absolute top-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-superficie px-4 text-[15px] font-semibold shadow-suave hover:bg-fondo"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
        Ver mapa interactivo
      </button>
    </div>
  );
}
