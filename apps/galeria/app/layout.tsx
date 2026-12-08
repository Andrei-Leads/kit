import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

// next/font descarga las fuentes en el build y las sirve desde la propia web.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: { default: "Galería de templates · kit", template: "%s · Galería del kit" },
  description: "Todos los templates del kit de Andrei Leads, para elegir uno al empezar una web.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        {children}
        <Toaster position="bottom-right" theme="light" />
      </body>
    </html>
  );
}
