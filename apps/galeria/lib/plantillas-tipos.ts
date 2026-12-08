// Tipos y ayudantes sin `fs`: los usan también los componentes de cliente.

export type Tipo = "urgencias" | "proyecto" | "tienda";
export type Linea = "estandar" | "premium";
export type Generacion = "nueva" | "primera";

export type Plantilla = {
  nombre: string;
  nicho: string;
  nichoNombre: string;
  apodo: string;
  tipo: Tipo;
  idea: string;
  linea: Linea;
  generacion: Generacion;
  clienteReal: boolean;
  resumen: string | null;
  ruta: string;
  fecha: string | null;
  /** Fecha (AAAA-MM-DD) en que el template entró en el kit: lib/anadidos.json. */
  anadido: string;
  capturas: {
    escritorio: string;
    movil: string;
    escritorioCompleta: string;
    movilCompleta: string;
    altoEscritorio: number;
    altoMovil: number;
  } | null;
};

export function comandoCopia(p: Plantilla) {
  return `cp -r kit/${p.ruta} webs/demos/web-<cliente>`;
}

export const ETIQUETA_TIPO: Record<Tipo, string> = {
  urgencias: "Urgencias",
  proyecto: "Proyecto",
  tienda: "Tienda",
};
