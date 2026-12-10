import { BotonLlamada, BotonWhatsApp, telefonoVisible } from "@andrei-leads/core";

import { cn } from "@/lib/utils";

type Props = {
  telefono: string;
  /** Sin `whatsapp`, solo sale Llamar (y el menú en la combinada). */
  whatsapp?: string;
  /** Mensaje precargado (el mensaje general en todas las páginas). */
  mensaje: string;
  /**
   * "dos": dos botones. "combinada": [Menú] [Llamar] [WhatsApp], solo urgencias
   * (el menú abre el `MenuPopover` con `id={idMenu}` y `sinBoton`).
   */
  variante: "dos" | "combinada";
  /** Botón principal a la izquierda: "llamar" (urgencias, obra técnica) o "whatsapp" (proyecto). */
  primero?: "llamar" | "whatsapp";
  /** Texto visible del botón de llamada («Llamar ahora» o «Llamar 24 h»). */
  textoLlamar?: string;
  idMenu?: string;
  className?: string;
};

const BOTON =
  "foco flex min-h-14 items-center justify-center gap-2 rounded-boton px-3 text-[1.0625rem] font-bold whitespace-nowrap no-underline transition-transform duration-100 active:scale-[.98] motion-reduce:transition-none";

function IconoTelefono() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconoMensaje() {
  return (
    <svg width="18" height="18" aria-hidden="true" className="flex-none" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/**
 * Pieza base del registro (kit/registry/base/BarraMovil.tsx). Barra fija abajo
 * en móvil. Usa `BotonLlamada` y `BotonWhatsApp` de core. Deja sitio con el área
 * segura del iPhone; el template reserva su altura al final del `<body>`.
 *
 * Reestilada en fontaneria-2 (revisión de CTAs v2): barra blanca con sombra
 * suave hacia arriba y dos píldoras de 56 px en proporción 1,25 : 1 («Llamar
 * ahora» relleno | «Escribir» con contorno y «por WhatsApp» para el lector de
 * pantalla). Oculta desde 960 px (`lg`), donde la cabecera lleva los dos botones.
 * Sin animación de entrada: el botón de llamada está visible desde el primer pintado.
 * Va en un `<nav aria-label="Contacto rápido">` para que sea un punto de referencia.
 *
 * Tokens: --color-primario, --color-sobre-primario, --color-fondo,
 * --color-texto, --color-borde, --color-foco, --radius-boton.
 */
export function BarraMovil({
  telefono,
  whatsapp,
  mensaje,
  variante,
  primero = "llamar",
  textoLlamar = "Llamar ahora",
  idMenu = "menu",
  className,
}: Props) {
  const llamar = (
    <BotonLlamada
      key="llamar"
      telefono={telefono}
      className={cn(BOTON, "flex-[1.25] bg-primario text-sobre-primario tabular-nums")}
    >
      <IconoTelefono />
      <span>{textoLlamar}</span>
      <span className="sr-only"> al {telefonoVisible(telefono)}</span>
    </BotonLlamada>
  );
  const wa = whatsapp && (
    <BotonWhatsApp
      key="wa"
      numero={whatsapp}
      mensaje={mensaje}
      className={cn(BOTON, "flex-1 border-2 border-texto bg-fondo text-texto")}
    >
      <IconoMensaje />
      <span>Escribir</span>
      <span className="sr-only"> por WhatsApp</span>
    </BotonWhatsApp>
  );
  const botones = primero === "llamar" ? [llamar, wa] : [wa, llamar];

  return (
    <nav
      aria-label="Contacto rápido"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-borde bg-fondo px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-barra lg:hidden",
        className,
      )}
    >
      {variante === "combinada" && (
        <button type="button" popoverTarget={idMenu} className={cn(BOTON, "flex-none border border-borde bg-fondo text-texto")}>
          Menú
        </button>
      )}
      {botones}
    </nav>
  );
}
