"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { BotonCopiar } from "@/components/boton-copiar";
import { comandoCopia, ETIQUETA_TIPO, type Plantilla, type Tipo } from "@/lib/plantillas-tipos";

type Vista = "escritorio" | "movil";

function Chip({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={`h-8 shrink-0 rounded-full border px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco ${
        activo
          ? "border-texto bg-texto text-fondo"
          : "border-borde bg-fondo text-texto-suave hover:border-texto-suave hover:text-texto"
      }`}
    >
      {children}
    </button>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={titulo} className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
      <span className="w-14 shrink-0 text-xs font-medium uppercase tracking-wide text-texto-suave">{titulo}</span>
      {children}
    </div>
  );
}

export function Catalogo({ plantillas }: { plantillas: Plantilla[] }) {
  const [nicho, setNicho] = useState<string | null>(null);
  const [tipo, setTipo] = useState<Tipo | null>(null);
  const [premium, setPremium] = useState<boolean | null>(null);
  const [vista, setVista] = useState<Vista>("escritorio");

  const nichos = useMemo(() => {
    const m = new Map<string, { nombre: string; total: number }>();
    for (const p of plantillas) {
      const n = m.get(p.nicho) ?? { nombre: p.nichoNombre, total: 0 };
      n.total++;
      m.set(p.nicho, n);
    }
    return [...m.entries()];
  }, [plantillas]);

  const tipos = useMemo(() => [...new Set(plantillas.map((p) => p.tipo))], [plantillas]);

  const visibles = plantillas.filter(
    (p) =>
      (!nicho || p.nicho === nicho) &&
      (!tipo || p.tipo === tipo) &&
      (premium === null || (p.linea === "premium") === premium),
  );

  const hayFiltros = nicho || tipo || premium !== null;

  return (
    <>
      <div className="sticky top-0 z-10 border-b border-borde bg-fondo/95 backdrop-blur supports-[backdrop-filter]:bg-fondo/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 sm:px-6">
          <Grupo titulo="Nicho">
            <Chip activo={!nicho} onClick={() => setNicho(null)}>
              Todos
            </Chip>
            {nichos.map(([id, n]) => (
              <Chip key={id} activo={nicho === id} onClick={() => setNicho(nicho === id ? null : id)}>
                {n.nombre} <span className="tabular-nums opacity-60">{n.total}</span>
              </Chip>
            ))}
          </Grupo>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Grupo titulo="Tipo">
                <Chip activo={!tipo} onClick={() => setTipo(null)}>
                  Todos
                </Chip>
                {tipos.map((t) => (
                  <Chip key={t} activo={tipo === t} onClick={() => setTipo(tipo === t ? null : t)}>
                    {ETIQUETA_TIPO[t]}
                  </Chip>
                ))}
              </Grupo>
              <Grupo titulo="Línea">
                <Chip activo={premium === null} onClick={() => setPremium(null)}>
                  Todas
                </Chip>
                <Chip activo={premium === false} onClick={() => setPremium(premium === false ? null : false)}>
                  Estándar
                </Chip>
                <Chip activo={premium === true} onClick={() => setPremium(premium === true ? null : true)}>
                  Premium
                </Chip>
              </Grupo>
            </div>
            <div role="group" aria-label="Vista" className="flex rounded-md border border-borde p-0.5 text-sm">
              {(["escritorio", "movil"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={vista === v}
                  onClick={() => setVista(v)}
                  className={`h-7 rounded px-3 transition-colors focus-visible:outline-2 focus-visible:outline-foco ${
                    vista === v ? "bg-texto text-fondo" : "text-texto-suave hover:text-texto"
                  }`}
                >
                  {v === "escritorio" ? "Escritorio" : "Móvil"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <p className="mb-4 text-sm text-texto-suave" aria-live="polite">
          {visibles.length === plantillas.length
            ? `${plantillas.length} templates`
            : `${visibles.length} de ${plantillas.length} templates`}
          {hayFiltros && (
            <button
              type="button"
              onClick={() => {
                setNicho(null);
                setTipo(null);
                setPremium(null);
              }}
              className="ml-3 underline underline-offset-2 hover:text-texto"
            >
              Quitar filtros
            </button>
          )}
        </p>

        {visibles.length === 0 ? (
          <p className="rounded-lg border border-dashed border-borde p-10 text-center text-texto-suave">
            Ningún template cumple estos filtros.
          </p>
        ) : (
          <ul
            className={`grid gap-6 ${
              vista === "escritorio"
                ? "sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
            }`}
          >
            {visibles.map((p) => (
              <Tarjeta key={p.nombre} p={p} vista={vista} />
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

function Tarjeta({ p, vista }: { p: Plantilla; vista: Vista }) {
  const movil = vista === "movil";
  return (
    <li className="group flex flex-col overflow-hidden rounded-lg border border-borde bg-fondo">
      <Link
        href={`/plantillas/${p.nombre}`}
        className="relative block overflow-hidden border-b border-borde bg-superficie focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foco"
        style={{ aspectRatio: movil ? "390 / 844" : "1280 / 800" }}
      >
        {p.capturas ? (
          <Image
            src={movil ? p.capturas.movil : p.capturas.escritorio}
            alt={`Portada de ${p.nombre} «${p.apodo}» en ${movil ? "móvil" : "escritorio"}`}
            width={movil ? 780 : 1280}
            height={movil ? 1688 : 800}
            sizes={movil ? "(min-width: 1024px) 20vw, 50vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
          />
        ) : (
          <span className="flex h-full items-center justify-center p-4 text-center text-sm text-texto-suave">
            Sin capturas todavía
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
          <h2 className="font-semibold text-texto">
            <Link href={`/plantillas/${p.nombre}`} className="hover:underline">
              «{p.apodo}»
            </Link>
          </h2>
          <span className="font-mono text-xs text-texto-suave">{p.nombre}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Etiqueta>{p.nichoNombre}</Etiqueta>
          <Etiqueta>{ETIQUETA_TIPO[p.tipo]}</Etiqueta>
          {p.linea === "premium" && <Etiqueta fuerte>Premium</Etiqueta>}
          {p.generacion === "primera" && <Etiqueta>Primera generación</Etiqueta>}
        </div>
        {!movil && p.idea && <p className="text-sm leading-snug text-texto-suave">{p.idea}</p>}
        {!movil && (
          <div className="mt-auto flex gap-2 pt-2">
            <BotonCopiar texto={comandoCopia(p)} />
            <Link
              href={`/plantillas/${p.nombre}`}
              className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-texto hover:bg-superficie focus-visible:outline-2 focus-visible:outline-foco"
            >
              Ver entera →
            </Link>
          </div>
        )}
      </div>
    </li>
  );
}

export function Etiqueta({ children, fuerte }: { children: React.ReactNode; fuerte?: boolean }) {
  return (
    <span
      className={`rounded px-1.5 py-0.5 text-xs ${
        fuerte ? "bg-acento text-sobre-acento" : "bg-superficie text-texto-suave"
      }`}
    >
      {children}
    </span>
  );
}
