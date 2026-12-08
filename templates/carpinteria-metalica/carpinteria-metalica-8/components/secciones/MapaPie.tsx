import Image from "next/image";
import { direccionLinea, urlComoLlegar, type SiteConfig } from "@andrei-leads/core";

import { MapaInteractivo } from "@/components/cliente/MapaInteractivo";

type Props = {
  nombre: string;
  contacto: Pick<SiteConfig["contacto"], "direccion" | "coordenadas" | "fichaGoogle">;
  /** Imagen fija del mapa (OpenStreetMap), centrada en `coordenadas`; sin ella, un recuadro con la chincheta. */
  mapa?: string;
};

const BASE = "inline-flex min-h-11 items-center justify-center rounded-full border-[1.5px] px-4 text-[15px] font-semibold no-underline";
const BOTON = `${BASE} border-texto bg-superficie hover:bg-fondo`;
const PRINCIPAL = `${BASE} border-primario bg-primario text-sobre-primario hover:opacity-90`;

/**
 * Mapa del pie (solo con `contacto.coordenadas`): imagen fija del mapa servida desde la propia web
 * (sin iframes, sin cookies ni peticiones a terceros al cargar; sin imagen, un recuadro liso) con una
 * chincheta en el punto exacto y botones para abrirlo en la app de mapas del visitante. Tocar el mapa
 * abre la ficha de Google; «Ver mapa interactivo» carga mapcn (components/cliente/MapaInteractivo.tsx).
 */
export function MapaPie({ nombre, contacto, mapa }: Props) {
  const { coordenadas, direccion, fichaGoogle } = contacto;
  if (!coordenadas) return null;
  const { lat, lng } = coordenadas;
  const google = fichaGoogle ?? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const apple = `https://maps.apple.com/?ll=${lat},${lng}&q=${encodeURIComponent(nombre)}`;
  const waze = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
  return (
    <section aria-labelledby="titulo-mapa" className="mx-auto mt-10 max-w-[1180px]">
      <h2 id="titulo-mapa" className="mb-3 text-[13px] font-semibold tracking-[0.08em] text-texto-suave uppercase">
        Dónde estamos
      </h2>
      <div className="grid overflow-hidden rounded-tarjeta bg-superficie lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="relative aspect-[5/3] overflow-hidden lg:aspect-auto lg:min-h-[300px]">
          <MapaInteractivo lat={lat} lng={lng} nombre={nombre}>
            <a href={google} target="_blank" rel="noopener" className="absolute inset-0 block">
              {mapa ? (
                <Image
                  src={mapa}
                  alt={`Mapa: ${nombre} en ${direccionLinea(direccion)}. Abrir en Google Maps`}
                  fill
                  sizes="(min-width: 1024px) 780px, 100vw"
                  quality={85}
                  className="object-cover"
                />
              ) : (
                <span className="absolute inset-0 bg-alterna">
                  <span className="sr-only">Abrir {nombre} en Google Maps</span>
                </span>
              )}
              {/* Chincheta: la punta cae en el centro exacto del mapa (las coordenadas). */}
              <span aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full drop-shadow-[0_3px_4px_rgb(42_32_25/0.35)]">
                <svg viewBox="0 0 32 44" className="h-11 w-8">
                  <path d="M16 0C7.2 0 0 7 0 15.7 0 27.5 16 44 16 44s16-16.5 16-28.3C32 7 24.8 0 16 0Z" fill="var(--color-primario)" />
                  <circle cx="16" cy="15.5" r="6" fill="var(--color-superficie)" />
                </svg>
              </span>
              {mapa && <span className="absolute right-2 bottom-2 rounded bg-superficie/90 px-1.5 py-0.5 text-[11px] text-texto-suave">© OpenStreetMap</span>}
            </a>
          </MapaInteractivo>
        </div>
        <div className="flex flex-col justify-center gap-4 p-[clamp(20px,3vw,32px)]">
          <p className="font-titulo text-xl leading-[1.25] font-medium">
            {direccion.calle}
            <br />
            <span className="text-base font-normal text-texto-suave">
              {direccion.cp} {direccion.ciudad}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={urlComoLlegar(contacto)} target="_blank" rel="noopener" className={PRINCIPAL}>
              Cómo llegar
            </a>
            <a href={google} target="_blank" rel="noopener" className={BOTON}>
              Google Maps
            </a>
            <a href={apple} target="_blank" rel="noopener" className={BOTON}>
              Apple Maps
            </a>
            <a href={waze} target="_blank" rel="noopener" className={BOTON}>
              Waze
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
