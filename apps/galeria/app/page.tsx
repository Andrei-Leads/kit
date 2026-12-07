import { Catalogo } from "@/components/catalogo";
import { plantillas } from "@/lib/plantillas";

export default function Page() {
  const lista = plantillas();
  return (
    <main>
      <header className="mx-auto max-w-7xl px-4 pt-8 pb-4 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Templates del kit</h1>
        <p className="mt-1 max-w-2xl text-texto-suave">
          Elige uno, copia el comando y pégalo en la terminal desde la carpeta{" "}
          <code className="rounded bg-superficie px-1 font-mono text-sm">andrei-leads-tech/</code>. Después sigue{" "}
          <code className="rounded bg-superficie px-1 font-mono text-sm">kit/docs/nuevo-cliente.md</code>.
        </p>
      </header>
      <Catalogo plantillas={lista} />
    </main>
  );
}
