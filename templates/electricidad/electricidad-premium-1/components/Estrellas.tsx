/** Estrella de 5 puntas en una caja de 24 × 24. */
const PUNTOS = "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2";

/** Una estrella amarilla con un halo suave, como una luz encendida sobre el negro; vacía, apagada. Decorativa. */
export function Estrella({ llena = true, tamano = 16 }: { llena?: boolean; tamano?: number }) {
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="flex-none overflow-visible"
      style={llena ? { filter: "drop-shadow(0 0 6px var(--color-estrella-halo))" } : undefined}
    >
      <polygon points={PUNTOS} strokeLinejoin="round" strokeWidth={1} fill={llena ? "var(--color-estrella)" : "var(--color-borde)"} stroke={llena ? "var(--color-estrella)" : "var(--color-borde)"} />
    </svg>
  );
}

/**
 * Puntuación de una reseña como 5 estrellas «encendidas» (Ysst, 9/12/2026: «las reseñas tienen que
 * parecer reseñas»). `role="img"` con la nota en texto.
 */
export function Estrellas({ puntuacion, tamano = 16, className }: { puntuacion: number; tamano?: number; className?: string }) {
  const llenas = Math.max(0, Math.min(5, Math.round(puntuacion)));
  return (
    <span role="img" aria-label={`${puntuacion} de 5 estrellas`} className={`inline-flex gap-1 ${className ?? ""}`}>
      {[1, 2, 3, 4, 5].map((k) => (
        <Estrella key={k} llena={k <= llenas} tamano={tamano} />
      ))}
    </span>
  );
}
