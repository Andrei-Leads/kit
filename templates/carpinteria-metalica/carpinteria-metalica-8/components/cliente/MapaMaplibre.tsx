"use client";

import { Map, MapControls, MapMarker, MarkerContent } from "@/components/ui/map";

// Teselas vectoriales de OpenFreeMap: sin clave ni cookies (datos de OpenStreetMap).
const ESTILO = "https://tiles.openfreemap.org/styles/positron";

export default function MapaMaplibre({ lat, lng, nombre }: { lat: number; lng: number; nombre: string }) {
  return (
    <div className="absolute inset-0">
      <Map center={[lng, lat]} zoom={16} theme="light" styles={{ light: ESTILO, dark: ESTILO }} cooperativeGestures attributionControl={{ compact: true }}>
        <MapMarker longitude={lng} latitude={lat}>
          <MarkerContent>
            <span role="img" aria-label={nombre} className="block -translate-y-1/2 drop-shadow-[0_3px_4px_rgb(42_32_25/0.35)]">
              <svg viewBox="0 0 32 44" className="h-11 w-8">
                <path d="M16 0C7.2 0 0 7 0 15.7 0 27.5 16 44 16 44s16-16.5 16-28.3C32 7 24.8 0 16 0Z" fill="var(--color-primario)" />
                <circle cx="16" cy="15.5" r="6" fill="var(--color-superficie)" />
              </svg>
            </span>
          </MarkerContent>
        </MapMarker>
        <MapControls position="bottom-right" showZoom showFullscreen />
      </Map>
    </div>
  );
}
