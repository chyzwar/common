import type { OxlintOverride } from "oxlint";

import stylistic from "@stylistic/eslint-plugin";

/**
 * Double quotes, semicolons, two spaces. A list stays on one line or puts every item on its own.
 */
export default {
  files: ["**/*.ts", "**/*.tsx"],
  rules: {
    ...stylistic.configs.customize({ quotes: "double", semi: true }).rules,
    // Its fix turns the spaces in `>Count: {count} pcs<` into `{" "}` lines
    "@stylistic/jsx-one-expression-per-line": "off",
    // Values may be aligned in a column
    "@stylistic/key-spacing": ["error", { mode: "minimum" }],
    "@stylistic/no-multi-spaces": ["error", { exceptions: { Property: true }, ignoreEOLComments: true }],
    "@stylistic/operator-linebreak": "off",
  },
} satisfies OxlintOverride;
