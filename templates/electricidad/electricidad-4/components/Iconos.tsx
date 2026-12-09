/*
 * SVG en línea de «Cuadro». Las piezas del cuadro son <symbol> que se dibujan una sola vez
 * (SimbolosCuadro, en el layout) y se reutilizan con <use>: un solo dibujo para todos los módulos.
 * Sin rayos, chispas ni bombillas (encargo §14).
 */
const pieza = { fill: "var(--color-palanca)", stroke: "var(--color-borde)" };
const ranura = { fill: "var(--color-texto-suave)" };
const maneta = { fill: "var(--color-superficie)", stroke: "var(--color-texto)" };

/** Definiciones del cuadro: cuerpo y maneta del magnetotérmico, general y diferencial. */
export function SimbolosCuadro() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        <symbol id="cuerpo" viewBox="0 0 44 72">
          <rect x=".5" y=".5" width="43" height="71" style={pieza} />
          <rect x="14" y="16" width="16" height="40" style={ranura} />
        </symbol>
        <symbol id="maneta" viewBox="0 0 44 72">
          <rect x="14.5" y="18.5" width="15" height="19" style={maneta} />
        </symbol>
        <symbol id="general" viewBox="0 0 64 72">
          <rect x=".5" y=".5" width="63" height="71" style={pieza} />
          <rect x="14" y="12" width="36" height="40" style={ranura} />
          <rect x="16.5" y="14.5" width="31" height="17" style={maneta} />
        </symbol>
        <symbol id="diferencial" viewBox="0 0 64 72">
          <rect x=".5" y=".5" width="63" height="71" style={pieza} />
          <rect x="14" y="12" width="16" height="40" style={ranura} />
          <rect x="14.5" y="14.5" width="15" height="17" style={maneta} />
          <rect x="38.5" y="12.5" width="11" height="11" style={{ fill: "var(--color-alterna)", stroke: "var(--color-borde)" }} />
        </symbol>
      </defs>
    </svg>
  );
}

/** Un magnetotérmico (decorativo). `bajada`: la maneta abajo (el módulo «saltado»). */
export function Palanca({ className, bajada }: { className?: string; bajada?: boolean }) {
  return (
    <svg viewBox="0 0 44 72" aria-hidden="true" focusable="false" className={className}>
      <use href="#cuerpo" width="44" height="72" />
      <use href="#maneta" width="44" height="72" className={bajada ? "maneta-bajada" : "maneta"} />
    </svg>
  );
}

export function IconoTelefono({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={`flex-none fill-none stroke-current ${className}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

/** Bocadillo de «Cuéntanoslo por WhatsApp» (encargo §3). */
export function IconoBocadillo({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={`flex-none fill-none stroke-current ${className}`} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
