import type { Metadata } from "next";
import { PoliticaPrivacidad, metadatosPagina } from "@andrei-leads/core";

import { LecturaLegal } from "@/components/secciones/LecturaLegal";
import config from "@/site.config";

export const metadata: Metadata = metadatosPagina(config, { ruta: "/privacidad", titulo: "Política de privacidad", indexable: false });

export default function Page() {
  return (
    <LecturaLegal ruta="/privacidad" texto="Política de privacidad">
      <PoliticaPrivacidad config={config} />
      {/* Propio de este template: el mapa interactivo del pie (components/cliente/MapaInteractivo.tsx). */}
      {config.contacto.coordenadas && (
        <section className="mx-auto max-w-3xl space-y-4 px-6 pb-16 leading-relaxed">
          <h2 className="pt-4 text-xl font-semibold">Mapa interactivo</h2>
          <p>
            El mapa del pie es una imagen guardada en esta web. Solo si pulsas «Ver mapa interactivo», tu navegador descarga el mapa desde
            OpenFreeMap (tiles.openfreemap.org), que recibe tu dirección IP para poder enviártelo. No usa cookies. Si no lo pulsas, no se
            hace ninguna petición a OpenFreeMap.
          </p>
        </section>
      )}
    </LecturaLegal>
  );
}
