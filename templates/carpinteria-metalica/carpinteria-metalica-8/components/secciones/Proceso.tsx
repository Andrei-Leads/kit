import type { CSSProperties } from "react";
import type { Paso } from "@andrei-leads/core";

type Props = { pasos: readonly Paso[] };

/**
 * Proceso (encargo §6.6): cada paso dibuja un trazo hasta el siguiente círculo. En escritorio, una
 * curva suave que sale y llega a la altura del centro de los círculos (alterna arriba y abajo); en
 * móvil, una línea vertical por el centro de los círculos. Ninguna sobra tras el último paso. Sobre `alterna`, con radios grandes arriba (empalma con las garantías).
 */
export function Proceso({ pasos }: Props) {
  if (pasos.length === 0) return null;
  return (
    <section aria-labelledby="titulo-proceso" className="seccion rounded-t-[clamp(36px,6vw,80px)] bg-alterna">
      <div className="contenedor">
        <div className="mb-[clamp(36px,5vw,64px)] flex flex-col gap-3">
          <p className="antetitulo">Cómo trabajamos</p>
          <h2 id="titulo-proceso" className="h2">
            Así trabajamos, paso a paso
          </h2>
        </div>
        <div className="relative">
          <ol
            style={{ "--pasos": pasos.length } as CSSProperties}
            className="relative flex flex-col gap-7 lg:grid lg:grid-cols-[repeat(var(--pasos),minmax(0,1fr))] lg:gap-6"
          >
            {pasos.map((p, i) => (
              <li key={p.titulo} className="relative flex items-start gap-[18px] lg:flex-col lg:gap-3.5">
                {i < pasos.length - 1 && <Conector abajo={i % 2 === 1} />}
                <span
                  aria-hidden="true"
                  className="flex size-14 flex-none items-center justify-center rounded-full bg-primario font-titulo text-[22px] font-medium text-sobre-primario shadow-[0_0_0_6px_var(--color-alterna)] lg:size-16 lg:text-[26px]"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1 pt-1.5 lg:gap-3.5 lg:pt-0">
                  <h3 className="font-titulo text-[21px] leading-[1.2] font-medium lg:text-[22px] lg:leading-[1.15]">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {p.titulo}
                  </h3>
                  <p className="text-base leading-[1.5] text-texto-suave lg:leading-[1.55]">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/**
 * Trazo del paso i al i+1, medido desde el propio <li>. Escritorio: círculo de 64 px y hueco de
 * columna de 24 px (`lg:gap-6`); deja 8 px a cada lado del círculo. Móvil: círculo de 56 px y hueco
 * de 28 px (`gap-7`); la línea va del borde inferior de un círculo al superior del siguiente.
 */
function Conector({ abajo }: { abajo: boolean }) {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 64"
        preserveAspectRatio="none"
        className="absolute top-0 left-[72px] hidden h-16 w-[calc(100%-56px)] lg:block"
      >
        <path
          d={abajo ? "M0 32 C 30 56, 70 56, 100 32" : "M0 32 C 30 8, 70 8, 100 32"}
          fill="none"
          stroke="var(--color-acento)"
          strokeWidth="2"
          strokeDasharray="6 8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 2 100" preserveAspectRatio="none" className="absolute top-16 -bottom-5 left-[27px] w-0.5 lg:hidden">
        <path d="M1 0 V100" fill="none" stroke="var(--color-acento)" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
