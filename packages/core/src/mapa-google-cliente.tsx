"use client";

/*
 * Parte de cliente de <MapaGoogle />: el iframe si el visitante aceptó las
 * cookies (en el aviso o con «Ver mapa»); si no, el recuadro con el botón.
 * Pulsar «Ver mapa» también guarda el consentimiento. Solo recibe textos, URL
 * y la vista previa (ya renderizada en el servidor).
 */
import { type ReactNode } from "react";

import { guardarConsentimiento, useConsentimiento } from "./consentimiento-cliente";

type Props = {
  src: string;
  abrir: string;
  titulo: string;
  direccion: string;
  className?: string;
  classNameBoton?: string;
  textoBoton?: string;
  idioma: "es" | "ca";
  children?: ReactNode;
};

const TEXTOS = {
  es: {
    boton: "Ver mapa",
    aviso: "Al pulsar se carga Google Maps, que puede usar cookies de Google",
    avisoBoton: (b: string) => `Al pulsar «${b}» se carga Google Maps, que puede usar cookies de Google`,
    masInfo: "más información",
    tambien: "También puedes",
    abrir: "abrirlo en Google Maps",
  },
  ca: {
    boton: "Veure el mapa",
    aviso: "En prémer, es carrega Google Maps, que pot fer servir galetes de Google",
    avisoBoton: (b: string) => `En prémer «${b}», es carrega Google Maps, que pot fer servir galetes de Google`,
    masInfo: "més informació",
    tambien: "També pots",
    abrir: "obrir-lo a Google Maps",
  },
};

const BOTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primario px-5 font-semibold text-sobre-primario shadow-md hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

function Chincheta({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

export function MapaGoogleCliente({ src, abrir, titulo, direccion, className, classNameBoton, textoBoton, idioma, children }: Props) {
  // Con las cookies aceptadas (aviso o «Ver mapa» en cualquier visita), el mapa se carga solo.
  const cargado = useConsentimiento() === true;
  const t = TEXTOS[idioma];
  const textoDelBoton = textoBoton ?? t.boton;
  const recuadro = `relative w-full overflow-hidden ${className ?? "aspect-[4/3] rounded-xl sm:aspect-video"}`;

  if (cargado) {
    return (
      <div className={recuadro}>
        <iframe
          src={src}
          title={titulo}
          className="absolute inset-0 h-full w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }

  const boton = (
    <button type="button" onClick={() => guardarConsentimiento(true)} className={classNameBoton ?? BOTON}>
      <Chincheta className="size-4" />
      {textoDelBoton}
    </button>
  );
  const enlaceCookies = (
    <a href="/cookies" className="underline">
      {t.masInfo}
    </a>
  );
  const enlaceAbrir = (
    <a href={abrir} target="_blank" rel="noopener noreferrer" className="underline">
      {t.abrir}
    </a>
  );

  if (children) {
    return (
      <div className={recuadro}>
        {children}
        <div className="absolute top-3 left-3">{boton}</div>
        <p className="absolute inset-x-0 bottom-0 m-0 bg-black/65 px-3 py-1.5 text-xs leading-snug text-white">
          {t.avisoBoton(textoDelBoton)} ({enlaceCookies}).
        </p>
      </div>
    );
  }

  return (
    // Sin `absolute` en el contenido: si no cabe en la proporción (móvil estrecho), el recuadro crece.
    <div className={`${recuadro} flex bg-[color-mix(in_srgb,currentColor_6%,transparent)]`}>
      <div className="flex w-full flex-col items-center justify-center gap-3 p-5 text-center">
        <Chincheta className="h-9 w-9 text-primario" />
        <p className="m-0 max-w-[36ch] leading-snug font-semibold">{direccion}</p>
        {boton}
        <p className="m-0 max-w-[46ch] text-sm leading-snug opacity-75">
          {t.aviso} ({enlaceCookies}). {t.tambien} {enlaceAbrir}.
        </p>
      </div>
    </div>
  );
}
