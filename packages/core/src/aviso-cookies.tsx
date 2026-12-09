/*
 * Aviso de cookies (desde 0.9.0). Componente de servidor: con `mapa.google`
 * monta la parte de cliente; sin cookies de terceros, no pinta nada. Va una
 * vez en el <body> del layout, junto a <Analitica />.
 *
 * Solo sale si el visitante no ha decidido (o su decisión tiene más de 13
 * meses). Hasta que acepte, ningún mapa de Google se carga solo.
 */
import type { SiteConfig } from "./site-config";
import { AvisoCookiesCliente, type IdiomaAviso } from "./aviso-cookies-cliente";

type Props = {
  config: SiteConfig;
  idioma?: IdiomaAviso;
  /** Clases del aviso; sustituyen a las de por defecto (barra oscura flotante abajo). */
  className?: string;
};

export function AvisoCookies({ config, idioma = "es", className }: Props) {
  if (!config.mapa.google) return null;
  return <AvisoCookiesCliente idioma={idioma} className={className} />;
}
