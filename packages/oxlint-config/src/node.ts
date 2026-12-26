import type { OxlintConfig } from "oxlint";

import { fileURLToPath } from "node:url";

import eslint from "./rules/eslint.js";
import stylistic from "./rules/stylistic.js";
import typescript from "./rules/typescript.js";
import untyped from "./rules/untyped.js";
import vitest from "./rules/vitest.js";

export default {
  plugins: ["eslint", "typescript", "unicorn", "oxc"],
  // Resolved from here, so a project does not have to install the plugin itself
  jsPlugins: [{ name: "@stylistic", specifier: fileURLToPath(import.meta.resolve("@stylistic/eslint-plugin")) }],
  categories: {
    correctness: "error",
  },
  options: {
    typeAware: true,
  },
  rules: {
    ...eslint,
    ...typescript,
  },
  overrides: [
    stylistic,
    untyped,
    {
      // An import statement turns an ambient declaration file into a module
      files: ["**/*.d.ts"],
      rules: { "typescript/consistent-type-imports": "off" },
    },
    vitest,
  ],
} satisfies OxlintConfig;
