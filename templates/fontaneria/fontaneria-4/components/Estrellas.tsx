/** Estrella de 5 puntas en una caja de 24 × 24. */
const PUNTOS = "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2";

/** Un giro pequeño distinto por estrella, como si se hubieran marcado a mano en el parte. */
const GIRO = [-4, 3, -2, 4, -3];

/** Una estrella marcada a mano: relleno amarillo de rotulador y contorno de tinta; vacía, a trazos. Decorativa. */
export function Estrella({ llena = true, tamano = 18, giro = 0 }: { llena?: boolean; tamano?: number; giro?: number }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 24 24" aria-hidden="true" className="flex-none" style={giro ? { rotate: `${giro}deg` } : undefined}>
      <polygon
        points={PUNTOS}
        strokeWidth={1.5}
        strokeLinejoin="round"
        fill={llena ? "var(--color-estrella)" : "none"}
        stroke={llena ? "var(--color-texto)" : "var(--color-cota)"}
        strokeDasharray={llena ? undefined : "2.5 2"}
      />
    </svg>
  );
}

/**
 * Puntuación de una reseña como 5 estrellas marcadas a mano en el parte (Ysst, 9/12/2026: «las reseñas
 * tienen que parecer reseñas»; sustituye a las casillas del encargo). `role="img"` con la nota en texto.
 */
export function Estrellas({ puntuacion, tamano = 20 }: { puntuacion: number; tamano?: number }) {
  const llenas = Math.max(0, Math.min(5, Math.round(puntuacion)));
  return (
    <span role="img" aria-label={`${puntuacion} de 5 estrellas`} className="inline-flex gap-[3px]">
      {[1, 2, 3, 4, 5].map((k) => (
        <Estrella key={k} llena={k <= llenas} tamano={tamano} giro={GIRO[k - 1]} />
      ))}
    </span>
  );
}
