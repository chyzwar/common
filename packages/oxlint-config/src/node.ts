import type { OxlintConfig } from "oxlint";

import eslint from "./rules/eslint.js";
import typescript from "./rules/typescript.js";
import vitest from "./rules/vitest.js";

export default {
  plugins: ["eslint", "typescript", "unicorn", "oxc"],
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
  overrides: [vitest],
} satisfies OxlintConfig;
