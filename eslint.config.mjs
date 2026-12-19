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
    // Operational/infra scripts outside the Next.js app (CommonJS by design):
    "infra/**",
    "install.js",
    "install-postgis.js",
    "apply-geo-migrations.js",
    "list-containers.js",
    "test_*.js",
    "integration-tests.ts",
  ]),
]);

export default eslintConfig;
