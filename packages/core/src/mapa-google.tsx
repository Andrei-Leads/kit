/*
 * Mapa de Google Maps con carga al pulsar (desde 0.9.0).
 *
 * El iframe de Google (`google.com/maps?…&output=embed`, sin clave de API)
 * pone cookies de Google, así que no se carga solo: primero se ve un recuadro
 * con la dirección y el botón «Ver mapa». Al pulsarlo, el visitante acepta
 * cargar Google Maps y se monta el iframe. Así la política de cookies sigue
 * siendo verdad sin banner. Sin JavaScript, queda el enlace «Abrir en Google
 * Maps» (una navegación normal, sin iframe).
 *
 * Componente de servidor: calcula las URL y solo pasa textos a la parte de
 * cliente (no `config` entero). Con `mapa.google: false`, no pinta nada.
 */
import type { ReactNode } from "react";

import type { SiteConfig } from "./site-config";
import { direccionLinea } from "./formato";
import { MapaGoogleCliente } from "./mapa-google-cliente";

type Contacto = SiteConfig["contacto"];

/** Qué busca el mapa: las coordenadas si las hay; si no, la dirección completa. */
function consulta({ coordenadas, direccion }: Pick<Contacto, "coordenadas" | "direccion">): string {
  if (coordenadas) return `${coordenadas.lat},${coordenadas.lng}`;
  const { calle, cp, ciudad, provincia } = direccion;
  return `${calle}, ${cp} ${ciudad}, ${provincia}`;
}

/** URL del iframe de Google Maps (sin clave de API), con zoom de calle. */
export function urlMapaGoogle(contacto: Pick<Contacto, "coordenadas" | "direccion">, idioma: "es" | "ca" = "es"): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(consulta(contacto))}&z=16&hl=${idioma}&output=embed`;
}

/** URL para abrir el sitio en Google Maps: la ficha de Google si existe. */
export function urlAbrirGoogleMaps(contacto: Pick<Contacto, "coordenadas" | "direccion" | "fichaGoogle">): string {
  return (
    contacto.fichaGoogle ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta(contacto))}`
  );
}

type Props = {
  config: SiteConfig;
  /**
   * Clases del recuadro: tamaño, radio, borde… Sustituyen a las de por defecto
   * (`aspect-[4/3] sm:aspect-video rounded-xl`), así que incluye el tamaño.
   */
  className?: string;
  /** Clases del botón «Ver mapa». Por defecto, `bg-primario` y `text-sobre-primario`. */
  classNameBoton?: string;
  /** Texto del botón. Por defecto, «Ver mapa» («Veure el mapa» en catalán). */
  textoBoton?: string;
  /** Idioma de los textos del recuadro y del mapa: `es` (por defecto) o `ca`. */
  idioma?: "es" | "ca";
  /**
   * Vista previa propia antes del clic (por ejemplo, una imagen fija del mapa
   * servida desde la web). Ocupa el recuadro; el botón va encima, arriba a la
   * izquierda, y el aviso de cookies abajo. Sin ella, un recuadro liso con la
   * chincheta y la dirección.
   */
  children?: ReactNode;
};

export function MapaGoogle({ config, className, classNameBoton, textoBoton, idioma = "es", children }: Props) {
  if (!config.mapa.google) return null;
  const { contacto, negocio } = config;
  return (
    <MapaGoogleCliente
      src={urlMapaGoogle(contacto, idioma)}
      abrir={urlAbrirGoogleMaps(contacto)}
      titulo={`Mapa: ${negocio.nombre}, ${direccionLinea(contacto.direccion)}`}
      idioma={idioma}
      direccion={direccionLinea(contacto.direccion)}
      className={className}
      classNameBoton={classNameBoton}
      textoBoton={textoBoton}
    >
      {children}
    </MapaGoogleCliente>
  );
}
