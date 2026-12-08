/**
 * Imagen fija del mapa del pie (OpenStreetMap), generada con `scripts/mapa-estatico.py <lat> <lng>`.
 * Sin imagen (`undefined`), el pie muestra un recuadro con la chincheta y «Ver mapa interactivo».
 * El mapa solo sale si `contacto.coordenadas` existe.
 */
export const MAPA_ESTATICO: string | undefined = "/ejemplo/mapa.webp";
