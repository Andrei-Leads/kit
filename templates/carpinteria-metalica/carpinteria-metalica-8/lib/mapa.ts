/**
 * Imagen fija del mapa del pie (OpenStreetMap), generada con `scripts/mapa-estatico.py <lat> <lng>`.
 * Es la vista previa del mapa de Google (<MapaGoogle /> de core), que solo se carga al pulsar «Ver mapa».
 * Sin imagen (`undefined`) o sin `contacto.coordenadas`, el recuadro liso de core con la dirección.
 */
export const MAPA_ESTATICO: string | undefined = "/ejemplo/mapa.webp";
