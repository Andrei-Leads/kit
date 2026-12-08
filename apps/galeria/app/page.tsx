import { Galeria } from "@/components/galeria";
import { plantillas } from "@/lib/plantillas";

// Componente de servidor: lee templates/*/* en el build y pasa los datos a la galería (cliente).
export default function Page() {
  return <Galeria plantillas={plantillas()} />;
}
