import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BotonCopiar } from "@/components/boton-copiar";
import { Etiqueta } from "@/components/catalogo";
import { plantillas } from "@/lib/plantillas";
import { comandoCopia, ETIQUETA_TIPO } from "@/lib/plantillas-tipos";

const REPO = "https://github.com/Andrei-Leads/kit/tree/main";

export function generateStaticParams() {
  return plantillas().map((p) => ({ nombre: p.nombre }));
}

export async function generateMetadata({ params }: PageProps<"/plantillas/[nombre]">): Promise<Metadata> {
  const { nombre } = await params;
  const p = plantillas().find((x) => x.nombre === nombre);
  return p ? { title: `${p.nombre} «${p.apodo}»` } : {};
}

export default async function Page({ params }: PageProps<"/plantillas/[nombre]">) {
  const { nombre } = await params;
  const lista = plantillas();
  const i = lista.findIndex((x) => x.nombre === nombre);
  if (i < 0) notFound();
  const p = lista[i];
  const anterior = lista[i - 1];
  const siguiente = lista[i + 1];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <nav className="flex items-center justify-between gap-4 text-sm">
        <Link href="/" className="text-texto-suave hover:text-texto">
          ← Todos los templates
        </Link>
        <div className="flex gap-4">
          {anterior && (
            <Link href={`/plantillas/${anterior.nombre}`} className="text-texto-suave hover:text-texto">
              ← {anterior.nombre}
            </Link>
          )}
          {siguiente && (
            <Link href={`/plantillas/${siguiente.nombre}`} className="text-texto-suave hover:text-texto">
              {siguiente.nombre} →
            </Link>
          )}
        </div>
      </nav>

      <header className="mt-6 grid gap-6 border-b border-borde pb-6 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-sm text-texto-suave">{p.nombre}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">«{p.apodo}»</h1>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Etiqueta>{p.nichoNombre}</Etiqueta>
            <Etiqueta>{ETIQUETA_TIPO[p.tipo]}</Etiqueta>
            {p.linea === "premium" && <Etiqueta fuerte>Premium</Etiqueta>}
            {p.generacion === "primera" && <Etiqueta>Primera generación</Etiqueta>}
          </div>
          {p.idea && <p className="mt-4 max-w-3xl font-medium">{p.idea}</p>}
          {p.resumen && <p className="mt-2 max-w-3xl text-texto-suave">{p.resumen}</p>}
        </div>
        <div className="flex flex-col gap-3 lg:w-96">
          <code className="block overflow-x-auto rounded-md bg-superficie px-3 py-2 font-mono text-xs whitespace-nowrap">
            {comandoCopia(p)}
          </code>
          <div className="flex flex-wrap gap-2">
            <BotonCopiar texto={comandoCopia(p)} />
            <a
              href={`${REPO}/${p.ruta}`}
              className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium hover:bg-superficie"
            >
              Código en GitHub ↗
            </a>
            {p.clienteReal && (
              <a
                href={`${REPO}/${p.ruta}/CLIENTE-REAL.md`}
                className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium hover:bg-superficie"
              >
                CLIENTE-REAL.md ↗
              </a>
            )}
          </div>
          {p.fecha && (
            <p className="text-xs text-texto-suave">
              Capturas del {p.fecha.split("-").reverse().join("/")}, con los datos de ejemplo del template.
            </p>
          )}
        </div>
      </header>

      {p.capturas ? (
        <div className="mt-6 grid items-start gap-6 md:grid-cols-[1fr_280px]">
          <figure className="overflow-hidden rounded-lg border border-borde">
            <figcaption className="border-b border-borde bg-superficie px-3 py-1.5 text-xs text-texto-suave">
              Escritorio · 1280 px · página de inicio entera
            </figcaption>
            <Image
              src={p.capturas.escritorioCompleta}
              alt={`Página de inicio de ${p.nombre} en escritorio`}
              width={1280}
              height={p.capturas.altoEscritorio}
              preload
              className="h-auto w-full"
            />
          </figure>
          <figure className="overflow-hidden rounded-lg border border-borde md:sticky md:top-4">
            <figcaption className="border-b border-borde bg-superficie px-3 py-1.5 text-xs text-texto-suave">
              Móvil · 390 px
            </figcaption>
            <div className="md:max-h-[calc(100dvh-4rem)] md:overflow-y-auto">
              <Image
                src={p.capturas.movilCompleta}
                alt={`Página de inicio de ${p.nombre} en móvil`}
                width={390}
                height={p.capturas.altoMovil}
                className="h-auto w-full"
              />
            </div>
          </figure>
        </div>
      ) : (
        <p className="mt-6 rounded-lg border border-dashed border-borde p-10 text-center text-texto-suave">
          Este template aún no tiene capturas. Desde <code className="font-mono">kit/</code>:{" "}
          <code className="font-mono">pnpm --filter galeria capturas {p.nombre}</code>
        </p>
      )}
    </main>
  );
}
