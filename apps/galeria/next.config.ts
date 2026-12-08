import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Las capturas ya salen en WebP/JPEG del tamaño justo (scripts/capturas.mjs):
  // no hace falta la optimización de imágenes de Vercel.
  images: { unoptimized: true },
  // La página por template de la primera versión ahora es el fijado de la galería.
  async redirects() {
    return [{ source: "/plantillas/:nombre", destination: "/?t=:nombre", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
