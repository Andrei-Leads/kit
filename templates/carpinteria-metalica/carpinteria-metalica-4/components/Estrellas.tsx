/** Estrella de 5 puntas en una caja de 24 × 24. */
const PUNTOS = "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2";

/** Una estrella a línea de plano: llena en amarillo con contorno de tinta, o vacía con contorno de borde. Decorativa. */
export function Estrella({ llena = true, tamano = 18 }: { llena?: boolean; tamano?: number }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 24 24" aria-hidden="true" className="flex-none">
      <polygon
        points={PUNTOS}
        strokeWidth={1.25}
        strokeLinejoin="miter"
        fill={llena ? "var(--color-estrella)" : "none"}
        stroke={llena ? "var(--color-texto)" : "var(--color-borde)"}
      />
    </svg>
  );
}

/**
 * Puntuación de una reseña como 5 estrellas (Ysst, 9/12/2026: «las reseñas tienen que parecer
 * reseñas»): amarillas, dibujadas a línea como el resto del plano. `role="img"` con la nota en texto.
 */
export function Estrellas({ puntuacion, tamano = 20 }: { puntuacion: number; tamano?: number }) {
  const llenas = Math.max(0, Math.min(5, Math.round(puntuacion)));
  return (
    <span role="img" aria-label={`${puntuacion} de 5 estrellas`} className="inline-flex gap-1">
      {[1, 2, 3, 4, 5].map((k) => (
        <Estrella key={k} llena={k <= llenas} tamano={tamano} />
      ))}
    </span>
  );
}
