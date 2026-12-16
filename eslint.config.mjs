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
    // Site client autonome (projet Next séparé)
    "chezsophie/**",
    // Thème WordPress (PHP + JS navigateur, hors projet Next)
    "chezsophie-wp/**",
    "drax-wp/**",
    // Outils et socles du skill /artichaud-maquette (scripts Node, thème WordPress, bibliothèques minifiées)
    ".claude/**",
  ]),
]);

export default eslintConfig;
