import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Worker de maplibre-gl servido desde la web (código de terceros ya compilado).
    "public/vendor/**",
    // Mapa de mapcn copiado tal cual (código de terceros).
    "components/ui/map.tsx",
  ]),
]);

export default eslintConfig;
