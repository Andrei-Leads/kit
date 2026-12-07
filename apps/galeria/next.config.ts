import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Las capturas ya salen en WebP/JPEG del tamaño justo (scripts/capturas.mjs):
  // no hace falta la optimización de imágenes de Vercel.
  images: { unoptimized: true },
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
