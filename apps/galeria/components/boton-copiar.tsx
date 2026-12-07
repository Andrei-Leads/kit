"use client";

import { useState } from "react";

export function BotonCopiar({ texto, etiqueta = "Copiar comando" }: { texto: string; etiqueta?: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1600);
    } catch {
      window.prompt("Copia el comando:", texto);
    }
  }

  return (
    <button
      type="button"
      onClick={copiar}
      title={texto}
      className="inline-flex h-9 items-center justify-center rounded-md border border-borde bg-fondo px-3 text-sm font-medium text-texto transition-colors hover:bg-superficie active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
    >
      <span aria-live="polite">{copiado ? "Copiado ✓" : etiqueta}</span>
    </button>
  );
}
