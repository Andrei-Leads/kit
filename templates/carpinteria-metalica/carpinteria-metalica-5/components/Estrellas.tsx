import { cn } from "@/lib/utils";

/** Estrella fina, de puntas largas (radio interior 0,42), en una caja de 24 × 24: más afilada que la de siempre, como los perfiles. */
const PUNTOS = "12 2.6 14.47 9.2 21.51 9.51 15.99 13.9 17.88 20.69 12 16.8 6.12 20.69 8.01 13.9 2.49 9.51 9.53 9.2";

/** Una estrella dorada (o apagada). Decorativa. */
export function Estrella({ llena = true, tamano = 14 }: { llena?: boolean; tamano?: number }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 24 24" aria-hidden="true" className="flex-none">
      <polygon points={PUNTOS} fill={llena ? "var(--color-estrella)" : "var(--color-filete-apagado)"} />
    </svg>
  );
}

/**
 * Puntuación de una reseña como 5 estrellas finas en amarillo dorado sobre el negro (Ysst, 9/12/2026:
 * «las reseñas tienen que parecer reseñas»; sustituye a los filetes del encargo). Decorativa: quien la
 * usa pone la nota en texto (`sr-only`).
 */
export function Estrellas({ puntuacion, tamano = 14, className }: { puntuacion: number; tamano?: number; className?: string }) {
  const llenas = Math.max(0, Math.min(5, Math.round(puntuacion)));
  return (
    <span aria-hidden="true" className={cn("inline-flex flex-none gap-[3px]", className)}>
      {[1, 2, 3, 4, 5].map((k) => (
        <Estrella key={k} llena={k <= llenas} tamano={tamano} />
      ))}
    </span>
  );
}
