/** Iconos de trazo de 2 px (entrega de Claude Design). Decorativos: el texto va al lado. */
const TRAZO = { fill: "none", stroke: "currentColor", strokeWidth: 2 } as const;

export function IconoWhatsapp({ tamano = 20 }: { tamano?: number }) {
  return (
    <svg width={tamano} height={tamano} {...TRAZO} aria-hidden="true" className="flex-none" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function IconoTelefono({ tamano = 18 }: { tamano?: number }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 24 24" {...TRAZO} aria-hidden="true" className="flex-none">
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" />
    </svg>
  );
}

export function IconoMenu() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" className="flex-none">
      <path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** Pieza genérica para la tarjeta de servicio sin foto (lista cerrada; por defecto, la puerta). */
export type Pieza = "puerta" | "silla" | "tarima" | "ventana";

/** Elige la pieza por palabras del título del servicio. Sin coincidencia, la puerta. */
export function piezaDelServicio(titulo: string): Pieza {
  const t = titulo.toLowerCase();
  if (/ventan/.test(t)) return "ventana";
  if (/tarima|parquet|suelo|acuchill/.test(t)) return "tarima";
  if (/mueble|silla|c[oó]moda|mesa|armario|carcoma|enea/.test(t)) return "silla";
  return "puerta";
}

export function IconoPieza({ pieza }: { pieza: Pieza }) {
  return (
    <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {pieza === "puerta" && (
        <>
          <rect x="18" y="6" width="28" height="52" rx="2" />
          <rect x="23" y="12" width="18" height="16" rx="1" />
          <rect x="23" y="34" width="18" height="18" rx="1" />
          <circle cx="42" cy="31" r="1.5" />
        </>
      )}
      {pieza === "silla" && <path d="M22 6v52M42 30v28M22 30h22M22 12h12M22 20h12" />}
      {pieza === "tarima" && <path d="M6 18h52M6 30h52M6 42h52M6 54h52M26 18v12M44 30v12M18 42v12" />}
      {pieza === "ventana" && (
        <>
          <rect x="12" y="8" width="40" height="48" rx="2" />
          <path d="M32 8v48M12 32h40" />
        </>
      )}
    </svg>
  );
}

/** Estrellas de texto: `llenas` en foco y el resto huecas. Decorativas: la nota va en texto. */
export function Estrellas({ puntuacion }: { puntuacion: number }) {
  const n = Math.round(puntuacion);
  return (
    <span aria-hidden="true" className="tracking-[2px] text-foco">
      {"★".repeat(n)}
      {"☆".repeat(5 - n)}
    </span>
  );
}
