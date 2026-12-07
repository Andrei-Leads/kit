import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Galería de templates · kit", template: "%s · Galería del kit" },
  description: "Todos los templates del kit de Andrei Leads, para elegir uno al empezar una web.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
