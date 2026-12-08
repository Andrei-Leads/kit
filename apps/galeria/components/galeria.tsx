"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  Folder,
  ImageIcon,
  MousePointer2,
  PanelLeft,
  Pin,
  Search,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { comandoCopia, ETIQUETA_TIPO, type Plantilla, type Tipo } from "@/lib/plantillas-tipos";

const REPO = "https://github.com/Andrei-Leads/kit";
const RETRASO_VISTAZO = 80;
const DIAS_NUEVO = 14;
const RECIENTES = 10;
const CARPETA_RECIENTES = "__recientes";

const COLOR_TIPO: Record<Tipo, string> = {
  urgencias: "bg-tipo-urgencias",
  proyecto: "bg-tipo-proyecto",
  tienda: "bg-tipo-tienda",
};

type Vista = "escritorio" | "movil" | "ambos";

const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const fechaVisible = (s: string | null) => (s ? s.split("-").reverse().join("/") : "");

function numero(nombre: string) {
  const m = nombre.match(/(\d+)$/);
  return m ? Number(m[1]) : 0;
}

const porNumero = (a: Plantilla, b: Plantilla) =>
  Number(a.linea === "premium") - Number(b.linea === "premium") || numero(a.nombre) - numero(b.nombre);

// Precarga la primera pantalla en cuanto el ratón o el foco llegan a la fila.
const precargadas = new Set<string>();
function precargar(p?: Plantilla) {
  if (!p?.capturas) return;
  for (const src of [p.capturas.escritorio, p.capturas.movil]) {
    if (precargadas.has(src)) continue;
    precargadas.add(src);
    new Image().src = src;
  }
}

// ── Árbol ────────────────────────────────────────────────────────────────

type Carpeta = { id: string; nombre: string; total: number; items: Plantilla[]; recientes?: boolean };

type ArbolProps = {
  prefijo: string;
  carpetas: Carpeta[];
  abiertas: Record<string, boolean>;
  alternar: (id: string, abierta?: boolean) => void;
  fijado: string | null;
  vistazo: string | null;
  buscando: boolean;
  esNuevo: (p: Plantilla) => boolean;
  onEntrar: (nombre: string) => void;
  onSalir: () => void;
  onFoco: (nombre: string) => void;
  onBlur: (nombre: string) => void;
  onFijar: (nombre: string) => void;
  onSoltar: () => void;
};

function Arbol(props: ArbolProps) {
  const { prefijo, carpetas, abiertas, alternar, fijado, vistazo, esNuevo } = props;

  // Orden visible de las filas, para moverse con las flechas.
  const orden: { id: string; carpeta: string; esCarpeta: boolean }[] = [];
  for (const c of carpetas) {
    orden.push({ id: `${prefijo}f-${c.id}`, carpeta: c.id, esCarpeta: true });
    if (abiertas[c.id]) {
      for (const p of c.items) orden.push({ id: `${prefijo}l-${c.id}-${p.nombre}`, carpeta: c.id, esCarpeta: false });
    }
  }

  const enfocar = (id?: string) => {
    if (id) document.getElementById(id)?.focus();
  };

  const teclas = (id: string, carpeta: string, esCarpeta: boolean) => (e: React.KeyboardEvent) => {
    const i = orden.findIndex((o) => o.id === id);
    switch (e.key) {
      case "ArrowDown":
        enfocar(orden[i + 1]?.id);
        break;
      case "ArrowUp":
        enfocar(orden[i - 1]?.id);
        break;
      case "Home":
        enfocar(orden[0]?.id);
        break;
      case "End":
        enfocar(orden.at(-1)?.id);
        break;
      case "ArrowRight":
        if (esCarpeta) {
          if (!abiertas[carpeta]) alternar(carpeta, true);
          else enfocar(orden[i + 1]?.id);
        }
        break;
      case "ArrowLeft":
        if (esCarpeta) {
          if (abiertas[carpeta]) alternar(carpeta, false);
        } else enfocar(`${prefijo}f-${carpeta}`);
        break;
      case "Escape":
        props.onSoltar();
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  return (
    <div role="tree" aria-label="Templates por nicho" className="flex flex-col gap-0.5">
      {carpetas.map((c) => {
        const abierta = !!abiertas[c.id];
        const idCarpeta = `${prefijo}f-${c.id}`;
        return (
          <Collapsible key={c.id} open={abierta} onOpenChange={(o) => alternar(c.id, o)}>
            <CollapsibleTrigger
              id={idCarpeta}
              role="treeitem"
              aria-level={1}
              aria-expanded={abierta}
              onKeyDown={teclas(idCarpeta, c.id, true)}
              className="flex h-10 w-full items-center gap-2 rounded-md px-2 text-left text-[14.5px] font-semibold hover:bg-fila-hover"
            >
              <ChevronRight
                aria-hidden
                className={cn(
                  "size-4 shrink-0 text-muted-foreground transition-transform duration-150 motion-reduce:transition-none",
                  abierta && "rotate-90",
                )}
              />
              {c.recientes ? (
                <Clock aria-hidden className="size-[17px] shrink-0 text-muted-foreground" />
              ) : (
                <Folder
                  aria-hidden
                  className={cn("size-[17px] shrink-0 text-muted-foreground", abierta && "fill-hueco")}
                />
              )}
              <span className="min-w-0 flex-1 truncate">{c.nombre}</span>
              <span className="font-mono text-xs font-normal text-muted-foreground">
                {props.buscando && !c.recientes ? `${c.items.length} / ${c.total}` : c.total}
              </span>
            </CollapsibleTrigger>
            <CollapsibleContent role="group">
              {c.items.map((p) => {
                const id = `${prefijo}l-${c.id}-${p.nombre}`;
                const sel = fijado === p.nombre;
                const hov = vistazo === p.nombre && !sel;
                return (
                  <div key={p.nombre} className="pl-[15px]">
                    <button
                      type="button"
                      id={id}
                      role="treeitem"
                      aria-level={2}
                      aria-selected={sel}
                      onClick={() => props.onFijar(p.nombre)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && props.onEntrar(p.nombre)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && props.onSalir()}
                      onFocus={(e) => {
                        if (e.currentTarget.matches(":focus-visible")) props.onFoco(p.nombre);
                      }}
                      onBlur={() => props.onBlur(p.nombre)}
                      onKeyDown={teclas(id, c.id, false)}
                      className={cn(
                        "flex min-h-11 w-full items-center gap-2.5 rounded-r-md border-l border-trazo py-1 pr-2 pl-3.5 text-left hover:bg-fila-hover",
                        sel && "bg-sel hover:bg-sel",
                        hov && "bg-fila-hover",
                      )}
                    >
                      <span
                        title={ETIQUETA_TIPO[p.tipo]}
                        className={cn("size-2 shrink-0 rounded-full", COLOR_TIPO[p.tipo])}
                      />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span
                          className={cn(
                            "truncate text-[14.5px]",
                            sel ? "font-semibold text-sel-tinta" : "font-medium text-foreground",
                          )}
                        >
                          {p.apodo}
                        </span>
                        <span className="truncate font-mono text-[11.5px] text-muted-foreground">
                          {p.nombre}
                          <span className="sr-only"> · {ETIQUETA_TIPO[p.tipo]}</span>
                        </span>
                      </span>
                      {esNuevo(p) && (
                        <span className="shrink-0 rounded bg-nuevo px-1.5 py-px text-[11px] font-semibold text-nuevo-tinta">
                          Nuevo
                        </span>
                      )}
                      {p.linea === "premium" && (
                        <span className="shrink-0 rounded bg-foreground px-1.5 py-px text-[11px] font-medium text-lienzo">
                          Premium
                        </span>
                      )}
                      {p.generacion === "primera" && (
                        <span className="shrink-0 rounded border border-trazo px-1.5 text-[11px] text-muted-foreground">
                          1.ª gen.
                        </span>
                      )}
                      {sel && <Pin aria-label="Fijado" role="img" className="size-3.5 shrink-0 text-sel-icono" />}
                    </button>
                  </div>
                );
              })}
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </div>
  );
}

// ── Barra lateral (escritorio y panel del móvil) ─────────────────────────

type LateralProps = Omit<ArbolProps, "buscando"> & {
  total: number;
  q: string;
  setQ: (q: string) => void;
  buscarRef?: React.Ref<HTMLInputElement>;
  expandirTodo: () => void;
  contraerTodo: () => void;
  cerrar?: () => void;
};

function Lateral({ buscarRef, total, q, setQ, expandirTodo, contraerTodo, cerrar, ...arbol }: LateralProps) {
  const { carpetas, prefijo } = arbol;
  const buscando = q.trim().length > 0;
  return (
    <>
      <div className="flex flex-col gap-3 border-b px-4 pt-[18px] pb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-[15px] font-semibold tracking-tight whitespace-nowrap">Templates del kit</h2>
          <span className="rounded-full bg-hueco px-[7px] py-px font-mono text-xs text-tinta-3">{total}</span>
          <span className="flex-1" />
          <Button variant="ghost" size="icon" aria-label="Expandir todo" title="Expandir todo" onClick={expandirTodo}>
            <ChevronsUpDown />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Contraer todo" title="Contraer todo" onClick={contraerTodo}>
            <ChevronsDownUp />
          </Button>
          {cerrar && (
            <Button variant="ghost" size="icon-lg" aria-label="Cerrar" onClick={cerrar}>
              <X className="size-[18px]" />
            </Button>
          )}
        </div>
        <div className="relative">
          <label htmlFor={`${prefijo}buscar`} className="sr-only">
            Buscar templates
          </label>
          <Search aria-hidden className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-[#78716c]" />
          <Input
            id={`${prefijo}buscar`}
            ref={buscarRef}
            type="search"
            placeholder="Buscar por apodo, nombre o idea"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-9 rounded-lg border-input bg-background px-[34px] text-sm [&::-webkit-search-cancel-button]:appearance-none"
          />
          <kbd className="pointer-events-none absolute top-2 right-2 rounded border border-trazo bg-lienzo px-[5px] font-mono text-[11px] leading-[18px] text-muted-foreground">
            /
          </kbd>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pt-2 pb-6">
        {carpetas.length > 0 ? (
          <Arbol {...arbol} buscando={buscando} />
        ) : (
          <div className="flex flex-col items-start gap-2.5 px-3 py-7">
            <p className="font-semibold">Ningún template coincide</p>
            <p className="text-[13px] text-muted-foreground">
              No hay resultados para «{q}». Prueba con el apodo, el nombre técnico o una palabra de la idea.
            </p>
            <Button variant="outline" onClick={() => setQ("")} className="h-[34px] bg-background px-3 text-[13px]">
              Limpiar búsqueda
            </Button>
          </div>
        )}
      </div>
      <div className="hidden border-t px-4 py-2.5 text-xs text-muted-foreground md:block">
        ↑↓ moverse · ↵ fijar · → ← abrir carpeta · Esc soltar
      </div>
    </>
  );
}

// ── Componente principal ─────────────────────────────────────────────────

export function Galeria({ plantillas }: { plantillas: Plantilla[] }) {
  const [fijado, setFijado] = useState<string | null>(null);
  const [vistazo, setVistazo] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [vista, setVista] = useState<Vista>("escritorio");
  const [abiertasManual, setAbiertasManual] = useState<Record<string, boolean>>({});
  const [verMas, setVerMas] = useState(false);
  const [panel, setPanel] = useState(false);
  // «Nuevo» depende de hoy: se calcula en el navegador para no congelarlo en el build.
  const [hoy, setHoy] = useState<number | null>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const buscarRef = useRef<HTMLInputElement>(null);

  const porNombre = useMemo(() => new Map(plantillas.map((p) => [p.nombre, p])), [plantillas]);

  // El fijado vive en la URL (?t=); /plantillas/<nombre> redirige aquí (next.config.ts).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leer la URL y la fecha solo existe en el navegador
    setHoy(Date.now());
    const t = new URLSearchParams(window.location.search).get("t");
    if (t && porNombre.has(t)) setFijado(t);
  }, [porNombre]);

  const cambiarFijado = useCallback((nombre: string | null) => {
    setFijado(nombre);
    setVistazo(null);
    setVerMas(false);
    const url = new URL(window.location.href);
    if (nombre) url.searchParams.set("t", nombre);
    else url.searchParams.delete("t");
    window.history.replaceState(null, "", url);
  }, []);

  const esNuevo = useCallback(
    (p: Plantilla) => hoy !== null && (hoy - new Date(`${p.anadido}T00:00:00`).getTime()) / 864e5 <= DIAS_NUEVO,
    [hoy],
  );

  // Carpetas: «Recientes» + un nicho por carpeta, en el orden de los datos.
  const qn = normalizar(q.trim());
  const buscando = qn.length > 0;
  const carpetas = useMemo<Carpeta[]>(() => {
    const coincide = (p: Plantilla) => !qn || normalizar(`${p.apodo} ${p.nombre} ${p.idea}`).includes(qn);
    const lista: Carpeta[] = [];
    if (!buscando) {
      const recientes = [...plantillas]
        .sort((a, b) => b.anadido.localeCompare(a.anadido) || numero(b.nombre) - numero(a.nombre))
        .slice(0, RECIENTES);
      lista.push({ id: CARPETA_RECIENTES, nombre: "Recientes", total: recientes.length, items: recientes, recientes: true });
    }
    const nichos: { id: string; nombre: string }[] = [];
    for (const p of plantillas) if (!nichos.some((n) => n.id === p.nicho)) nichos.push({ id: p.nicho, nombre: p.nichoNombre });
    for (const n of nichos) {
      const todos = plantillas.filter((p) => p.nicho === n.id);
      const items = todos.filter(coincide).sort(porNumero);
      if (buscando && items.length === 0) continue;
      lista.push({ id: n.id, nombre: n.nombre, total: todos.length, items });
    }
    return lista;
  }, [plantillas, qn, buscando]);

  const pFijado = fijado ? (porNombre.get(fijado) ?? null) : null;
  const pVistazo = vistazo ? (porNombre.get(vistazo) ?? null) : null;

  // Abiertas: lo que el usuario abrió o cerró; si no, por defecto (buscando: todas; si no, la del fijado).
  const abiertas = useMemo(() => {
    const o: Record<string, boolean> = {};
    for (const c of carpetas) {
      const porDefecto = c.recientes ? false : buscando || pFijado?.nicho === c.id;
      o[c.id] = abiertasManual[c.id] ?? porDefecto;
    }
    return o;
  }, [carpetas, abiertasManual, buscando, pFijado]);

  const alternar = useCallback(
    (id: string, abierta?: boolean) =>
      setAbiertasManual((prev) => ({ ...prev, [id]: abierta ?? !(prev[id] ?? false) })),
    [],
  );
  const todas = (valor: boolean) => {
    const o: Record<string, boolean> = {};
    for (const c of carpetas) o[c.id] = valor;
    setAbiertasManual(o);
  };
  const buscar = (valor: string) => {
    setQ(valor);
    setAbiertasManual({});
  };

  // Vistazo con intención: ~80 ms antes de cambiar, para no parpadear al recorrer el árbol.
  const programar = (valor: string | null) => {
    if (temporizador.current) clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setVistazo(valor), RETRASO_VISTAZO);
  };
  useEffect(() => () => {
    if (temporizador.current) clearTimeout(temporizador.current);
  }, []);

  const mostrado = pVistazo ?? pFijado;
  const esVistazo = !!pVistazo && pVistazo.nombre !== fijado;
  const completa = !!mostrado && !esVistazo && !!mostrado.capturas;

  // Precarga: la primera pantalla del que está en vistazo; la página entera solo al fijar.
  useEffect(() => {
    if (areaRef.current) areaRef.current.scrollTop = 0;
  }, [mostrado?.nombre, completa]);

  // Esc suelta el fijado; «/» enfoca el buscador.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const enCampo = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
      if (e.key === "/" && !enCampo) {
        e.preventDefault();
        buscarRef.current?.focus();
      } else if (e.key === "Escape" && !enCampo && !panel) {
        cambiarFijado(null);
      }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [cambiarFijado, panel]);

  const copiar = (texto: string) => {
    navigator.clipboard?.writeText(texto).catch(() => {});
    toast("Comando copiado");
  };

  const propsArbol = {
    carpetas,
    abiertas,
    alternar,
    fijado,
    vistazo,
    esNuevo,
    onEntrar: (n: string) => {
      precargar(porNombre.get(n));
      programar(n);
    },
    onSalir: () => programar(null),
    onFoco: (n: string) => {
      precargar(porNombre.get(n));
      if (temporizador.current) clearTimeout(temporizador.current);
      setVistazo(n);
    },
    onBlur: (n: string) => setVistazo((v) => (v === n ? null : v)),
    onSoltar: () => cambiarFijado(null),
    total: plantillas.length,
    q,
    setQ: buscar,
    expandirTodo: () => todas(true),
    contraerTodo: () => todas(false),
  };

  const nichos = carpetas.filter((c) => !c.recientes);

  return (
    <div className="relative flex h-dvh min-h-[600px] overflow-hidden bg-lienzo text-sm leading-[1.45]">
      {/* Escritorio: barra lateral fija */}
      <aside aria-label="Templates" className="hidden h-full w-80 shrink-0 flex-col border-r bg-sidebar md:flex">
        <Lateral
          {...propsArbol}
          prefijo="e-"
          buscarRef={buscarRef}
          onFijar={(n) => cambiarFijado(fijado === n ? null : n)}
        />
      </aside>

      {/* Móvil: la lista va en un panel */}
      <Sheet open={panel} onOpenChange={setPanel}>
        <SheetContent side="left" showCloseButton={false} className="gap-0 bg-sidebar p-0 data-[side=left]:w-[340px] data-[side=left]:max-w-[88%] md:hidden">
          <SheetTitle className="sr-only">Lista de templates</SheetTitle>
          <Lateral
            {...propsArbol}
            prefijo="m-"
            cerrar={() => setPanel(false)}
            onFijar={(n) => {
              cambiarFijado(n);
              setPanel(false);
            }}
          />
        </SheetContent>
      </Sheet>

      <main className="flex min-w-0 flex-1 flex-col bg-background">
        <div className="flex h-14 shrink-0 items-center gap-2.5 border-b bg-muted pr-3 pl-4 md:hidden">
          <span className="text-[15px] font-semibold">Templates del kit</span>
          <span className="rounded-full bg-hueco px-[7px] py-px font-mono text-xs text-tinta-3">{plantillas.length}</span>
          <span className="flex-1" />
          <Button variant="outline" onClick={() => setPanel(true)} className="h-10 rounded-lg px-3 font-medium">
            <PanelLeft />
            Lista
          </Button>
        </div>

        {mostrado ? (
          <Vista_
            p={mostrado}
            esVistazo={esVistazo}
            pFijado={pFijado}
            esNuevo={esNuevo(mostrado)}
            completa={completa}
            vista={vista}
            setVista={setVista}
            verMas={verMas}
            setVerMas={setVerMas}
            copiar={copiar}
            areaRef={areaRef}
          />
        ) : (
          <Vacio
            nichos={nichos.map((c) => ({ id: c.id, nombre: c.nombre, total: c.total }))}
            abrir={(id) => {
              alternar(id, true);
              if (window.matchMedia("(max-width: 767px)").matches) setPanel(true);
              else setTimeout(() => document.getElementById(`e-f-${id}`)?.focus(), 0);
            }}
          />
        )}
      </main>

      {mostrado && !panel && (
        <Button
          onClick={() => setPanel(true)}
          className="absolute bottom-5 left-1/2 z-10 h-12 -translate-x-1/2 gap-2 rounded-full bg-foreground px-5 text-lienzo shadow-[0_8px_24px_rgba(0,0,0,.25)] hover:bg-foreground/90 md:hidden"
        >
          <PanelLeft />
          Ver templates
        </Button>
      )}
    </div>
  );
}

// ── Previsualización ─────────────────────────────────────────────────────

function Vista_({
  p,
  esVistazo,
  pFijado,
  esNuevo,
  completa,
  vista,
  setVista,
  verMas,
  setVerMas,
  copiar,
  areaRef,
}: {
  p: Plantilla;
  esVistazo: boolean;
  pFijado: Plantilla | null;
  esNuevo: boolean;
  completa: boolean;
  vista: Vista;
  setVista: (v: Vista) => void;
  verMas: boolean;
  setVerMas: (v: boolean) => void;
  copiar: (t: string) => void;
  areaRef: React.RefObject<HTMLDivElement | null>;
}) {
  const cmd = comandoCopia(p);
  const c = p.capturas;
  const verE = vista !== "movil";
  const verM = vista !== "escritorio";
  let alcance = "";
  if (c) {
    alcance = esVistazo
      ? "Primera pantalla · haz clic en el árbol para fijarlo y ver la página entera"
      : `Página completa · escritorio 1280 × ${c.altoEscritorio.toLocaleString("es-ES")} px · móvil 390 × ${c.altoMovil.toLocaleString("es-ES")} px`;
  }
  const etiqueta = completa ? "Página completa" : "Portada";

  return (
    <>
      <header className="shrink-0 border-b px-4 py-3.5 md:px-6 md:pt-[18px] md:pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={cn(
              "inline-flex h-6 items-center gap-[5px] rounded-full px-[9px] text-xs font-semibold",
              esVistazo ? "bg-vistazo text-vistazo-tinta" : "bg-fijado text-fijado-tinta",
            )}
          >
            {esVistazo ? <Eye aria-hidden className="size-[13px]" /> : <Pin aria-hidden className="size-[13px]" />}
            {esVistazo ? "Vistazo" : "Fijado"}
          </span>
          <span className="text-[13px] text-muted-foreground">
            {p.nichoNombre} <span aria-hidden>/</span> <span className="font-mono">{p.nombre}</span>
          </span>
          {esVistazo && pFijado && (
            <span className="text-[12.5px] text-muted-foreground">· al quitar el ratón vuelve «{pFijado.apodo}»</span>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-baseline gap-3">
          <h1 className="text-2xl leading-[1.15] font-[650] tracking-[-0.02em] md:text-[30px]">{p.apodo}</h1>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-[5px] rounded-full border border-trazo px-2 py-px text-xs text-tinta-3">
              <span className={cn("size-[7px] rounded-full", COLOR_TIPO[p.tipo])} />
              {ETIQUETA_TIPO[p.tipo]}
            </span>
            {p.linea === "premium" && (
              <span className="rounded-full bg-foreground px-2 py-px text-xs text-lienzo">Premium</span>
            )}
            {p.generacion === "primera" && (
              <span className="rounded-full border border-trazo px-2 py-px text-xs text-muted-foreground">1.ª generación</span>
            )}
            {esNuevo && (
              <span className="rounded-full bg-nuevo px-2 py-px text-xs font-semibold text-nuevo-tinta">Nuevo</span>
            )}
            <span className="text-xs text-muted-foreground">Añadido el {fechaVisible(p.anadido)}</span>
          </div>
        </div>
        {p.idea && <p className="mt-1.5 text-[15px] text-tinta-2">{p.idea}</p>}
        {p.resumen ? (
          <div className="mt-2 flex max-w-[860px] items-start gap-2">
            <p className={cn("flex-1 text-[13px] text-muted-foreground", !verMas && "line-clamp-2")}>
              <span className="font-semibold text-tinta-3">CLIENTE-REAL.md · </span>
              {p.resumen}
            </p>
            <button
              type="button"
              aria-expanded={verMas}
              onClick={() => setVerMas(!verMas)}
              className="shrink-0 rounded px-1.5 text-[13px] text-sel-icono hover:bg-muted"
            >
              {verMas ? "Ver menos" : "Ver más"}
            </button>
          </div>
        ) : (
          p.generacion === "primera" && (
            <p className="mt-2 text-[13px] text-muted-foreground">Sin CLIENTE-REAL.md: es de la primera generación.</p>
          )
        )}
        <div
          className={cn(
            "mt-3.5 flex flex-wrap items-center gap-2 transition-opacity duration-150 motion-reduce:transition-none",
            esVistazo && "pointer-events-none opacity-45",
          )}
          aria-disabled={esVistazo}
        >
          <code className="flex h-9 min-w-0 flex-[1_1_360px] items-center overflow-x-auto rounded-lg border bg-muted px-3 font-mono text-[12.5px] whitespace-nowrap text-tinta-2 [font-variant-ligatures:none]">
            {cmd}
          </code>
          <Button disabled={esVistazo} onClick={() => copiar(cmd)} className="h-9 rounded-lg px-3.5">
            <Copy />
            Copiar comando
          </Button>
          <Button
            variant="outline"
            tabIndex={esVistazo ? -1 : 0}
            className="h-9 rounded-lg border-input px-3"
            nativeButton={false}
            render={<a href={`${REPO}/tree/main/${p.ruta}`} target="_blank" rel="noreferrer" />}
          >
            Código en GitHub
            <ExternalLink />
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </Button>
          {p.clienteReal && (
            <Button
              variant="outline"
              tabIndex={esVistazo ? -1 : 0}
              className="h-9 rounded-lg border-input px-3"
              nativeButton={false}
              render={<a href={`${REPO}/blob/main/${p.ruta}/CLIENTE-REAL.md`} target="_blank" rel="noreferrer" />}
            >
              CLIENTE-REAL.md
              <ExternalLink />
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </Button>
          )}
        </div>
      </header>

      <div className="flex shrink-0 flex-wrap items-center gap-3 border-b bg-lienzo px-4 py-2.5 md:px-6">
        <Tabs value={vista} onValueChange={(v) => setVista(v as Vista)}>
          <TabsList aria-label="Vista" className="bg-hueco">
            <TabsTrigger value="escritorio" className="px-3.5">
              Escritorio
            </TabsTrigger>
            <TabsTrigger value="movil" className="px-3.5">
              Móvil
            </TabsTrigger>
            <TabsTrigger value="ambos" className="hidden px-3.5 md:inline-flex">
              Ambos
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <span className="text-[12.5px] text-muted-foreground">{alcance}</span>
      </div>

      <div ref={areaRef} className="min-h-0 flex-1 overflow-auto bg-hueco p-4 md:p-6">
        {c ? (
          <div key={`${p.nombre}-${completa}`} className="aparecer flex items-start justify-center gap-6">
            {verE && (
              // eslint-disable-next-line @next/next/no-img-element -- capturas ya optimizadas; tamaños variables
              <img
                src={completa ? c.escritorioCompleta : c.escritorio}
                alt={`${etiqueta} de ${p.nombre} «${p.apodo}» en escritorio`}
                width={1280}
                height={completa ? c.altoEscritorio : 800}
                fetchPriority="high"
                className={cn(
                  "block h-auto w-full max-w-[1280px] min-w-0 flex-1 rounded-md bg-background shadow-[0_1px_2px_rgba(0,0,0,.08),0_8px_24px_rgba(0,0,0,.08)]",
                  vista === "ambos" && "max-md:hidden",
                )}
              />
            )}
            {verM && (
              // eslint-disable-next-line @next/next/no-img-element -- capturas ya optimizadas; tamaños variables
              <img
                src={completa ? c.movilCompleta : c.movil}
                alt={`${etiqueta} de ${p.nombre} «${p.apodo}» en móvil`}
                width={390}
                height={completa ? c.altoMovil : 844}
                className={cn(
                  "block h-auto max-w-full shrink-0 rounded-md bg-background shadow-[0_1px_2px_rgba(0,0,0,.08),0_8px_24px_rgba(0,0,0,.08)]",
                  vista === "ambos" ? "w-[300px]" : "w-[390px]",
                )}
              />
            )}
          </div>
        ) : (
          <div className="mx-auto my-12 flex max-w-[560px] flex-col gap-3 rounded-xl border-2 border-dashed border-trazo-fuerte bg-lienzo p-8">
            <ImageIcon aria-hidden className="size-7 text-muted-foreground" />
            <p className="text-base font-semibold">Aún no hay capturas de {p.nombre}</p>
            <p className="text-muted-foreground">
              Ejecútalo desde la raíz de kit: compila el template, lo arranca y lo fotografía en escritorio y móvil.
            </p>
            <div className="flex flex-wrap gap-2">
              <code className="flex h-9 flex-[1_1_260px] items-center rounded-lg border bg-background px-3 font-mono text-[12.5px]">
                pnpm --filter galeria capturas {p.nombre}
              </code>
              <Button
                variant="outline"
                className="h-9 rounded-lg border-input bg-background px-3"
                onClick={() => copiar(`pnpm --filter galeria capturas ${p.nombre}`)}
              >
                Copiar
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-wrap gap-4 border-t bg-lienzo px-4 py-2 text-xs text-muted-foreground md:px-6">
        {p.fecha && <span>Capturas del {fechaVisible(p.fecha)}, con datos de ejemplo</span>}
        <span className="font-mono">{pFijado ? `/?t=${pFijado.nombre}` : "Sin fijar"}</span>
      </div>
    </>
  );
}

// ── Estado vacío ─────────────────────────────────────────────────────────

function Vacio({
  nichos,
  abrir,
}: {
  nichos: { id: string; nombre: string; total: number }[];
  abrir: (id: string) => void;
}) {
  return (
    <div className="flex flex-1 items-center justify-center bg-lienzo p-8">
      <div className="flex max-w-[560px] flex-col gap-4">
        <MousePointer2 aria-hidden className="size-7 text-muted-foreground" />
        <h1 className="text-[22px] font-semibold tracking-tight">
          Pasa el ratón por un template para verlo. Haz clic para dejarlo fijo.
        </h1>
        <p className="text-muted-foreground">
          Con el teclado: flechas para recorrer el árbol, Intro para fijar, Esc para soltar. Escribe / para buscar.
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {nichos.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => abrir(n.id)}
              className="flex h-12 items-center gap-2.5 rounded-lg border bg-background px-3.5 text-left hover:bg-muted"
            >
              <Folder aria-hidden className="size-4 text-muted-foreground" />
              <span className="flex-1 font-medium">{n.nombre}</span>
              <span className="font-mono text-xs text-muted-foreground">{n.total}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
