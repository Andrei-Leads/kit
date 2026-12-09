import { cn } from "@/lib/utils";

/* Iconos en SVG en línea (sin librería). Todos decorativos: aria-hidden. */

type Props = { className?: string };

const BASE = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function IconoTelefono({ className }: Props) {
  return (
    <svg {...BASE} className={cn("size-5 flex-none", className)}>
      <path d="M5 4h3.5l1.6 4-2.2 1.4a11 11 0 0 0 6.7 6.7l1.4-2.2 4 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

/** Bocadillo de conversación (WhatsApp sin la marca). */
export function IconoWhatsapp({ className }: Props) {
  return (
    <svg {...BASE} className={cn("size-5 flex-none", className)} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function IconoFlecha({ className }: Props) {
  return (
    <svg {...BASE} className={cn("size-5 flex-none", className)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconoExterno({ className }: Props) {
  return (
    <svg {...BASE} className={cn("size-4 flex-none", className)}>
      <path d="M8 16 16 8M9 8h7v7" />
    </svg>
  );
}

export function IconoCheck({ className }: Props) {
  return (
    <svg {...BASE} strokeWidth={2.4} className={cn("size-5 flex-none", className)}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconoMenu({ className }: Props) {
  return (
    <svg {...BASE} className={cn("size-5 flex-none", className)}>
      <path d="M5 9h14M5 15h14" />
    </svg>
  );
}

export function IconoCerrar({ className }: Props) {
  return (
    <svg {...BASE} className={cn("size-5 flex-none", className)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/** Cinco estrellas en color texto (el primario del cliente, p. ej. #facc15, no llega a 3:1). El texto para el lector lo pone quien lo usa. */
export function Estrellas({ puntuacion, className }: { puntuacion: number; className?: string }) {
  const llenas = Math.round(puntuacion);
  return (
    <span aria-hidden="true" className={cn("inline-flex gap-0.5 text-texto", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-4" fill={i < llenas ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.6}>
          <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8Z" />
        </svg>
      ))}
    </span>
  );
}
