import stylistic from "@stylistic/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

const DECLARATIONS = ["const", "let"];

export default defineConfig([
  globalIgnores([".next/**", "out/**", "next-env.d.ts"]),
  ...nextVitals,
  ...nextTypescript,
  {
    plugins: { "@stylistic": stylistic },
    rules: {
      curly: ["error", "all"],
      eqeqeq: "error",
      "prefer-const": "error",
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: ["return", "block-like"] },
        { blankLine: "always", prev: "block-like", next: "*" },
        { blankLine: "always", prev: DECLARATIONS, next: "*" },
        { blankLine: "always", prev: "*", next: DECLARATIONS },
        { blankLine: "any", prev: DECLARATIONS, next: DECLARATIONS },
      ],
    },
  },
]);
