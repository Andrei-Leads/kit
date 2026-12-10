"use client";

import { guardarConsentimiento, useConsentimiento } from "./consentimiento-cliente";

export type IdiomaAviso = "es" | "ca";

const TEXTOS = {
  es: {
    titulo: "Cookies del mapa",
    texto: "Esta web muestra un mapa de Google Maps, que instala cookies de Google. ¿Las aceptas? Puedes cambiarlo cuando quieras en la",
    politica: "política de cookies",
    aceptar: "Aceptar",
    rechazar: "Rechazar",
    preferencias: "Cambiar preferencias de cookies",
    estadoSi: "Ahora mismo: aceptadas (el mapa de Google se carga solo).",
    estadoNo: "Ahora mismo: rechazadas (el mapa solo se carga si pulsas «Ver mapa»).",
    estadoNada: "Ahora mismo: sin decidir.",
  },
  ca: {
    titulo: "Galetes del mapa",
    texto: "Aquest web mostra un mapa de Google Maps, que instal·la galetes de Google. Les acceptes? Pots canviar-ho quan vulguis a la",
    politica: "política de galetes",
    aceptar: "Acceptar",
    rechazar: "Rebutjar",
    preferencias: "Canviar les preferències de galetes",
    estadoSi: "Ara mateix: acceptades (el mapa de Google es carrega sol).",
    estadoNo: "Ara mateix: rebutjades (el mapa només es carrega si prems «Veure el mapa»).",
    estadoNada: "Ara mateix: sense decidir.",
  },
};

// Mismo tamaño y peso para aceptar y rechazar: la AEPD pide que rechazar sea igual de fácil.
const BOTON = "inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-5 font-semibold sm:flex-none";

type Props = { idioma: IdiomaAviso; className?: string };

export function AvisoCookiesCliente({ idioma, className }: Props) {
  const estado = useConsentimiento();
  if (estado !== null) return null; // undefined (aún sin leer) o ya decidido
  const t = TEXTOS[idioma];
  return (
    <div
      role="region"
      aria-label={t.titulo}
      className={
        className ??
        "fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-2xl rounded-2xl bg-[#18181b] p-4 text-[15px] leading-snug text-white shadow-[0_10px_40px_rgb(0_0_0/0.35)] sm:p-5"
      }
    >
      <p className="m-0">
        {t.texto}{" "}
        <a href="/cookies" className="underline underline-offset-2">
          {t.politica}
        </a>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => guardarConsentimiento(false)} className={`${BOTON} border-[1.5px] border-white text-white hover:bg-white/10`}>
          {t.rechazar}
        </button>
        <button type="button" onClick={() => guardarConsentimiento(true)} className={`${BOTON} border-[1.5px] border-white bg-white text-[#18181b] hover:bg-white/90`}>
          {t.aceptar}
        </button>
      </div>
    </div>
  );
}

/** Para la política de cookies: muestra la elección actual y la borra para que el aviso vuelva a salir. */
export function PreferenciasCookies({ idioma = "es" }: { idioma?: IdiomaAviso }) {
  const estado = useConsentimiento();
  const t = TEXTOS[idioma];
  return (
    <p>
      {estado === true ? t.estadoSi : estado === false ? t.estadoNo : t.estadoNada}{" "}
      <button type="button" onClick={() => guardarConsentimiento(null)} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-2">
        {t.preferencias}
      </button>
    </p>
  );
}
