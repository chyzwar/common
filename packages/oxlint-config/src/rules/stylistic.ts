import type { OxlintOverride } from "oxlint";

import stylistic from "@stylistic/eslint-plugin";

/**
 * Double quotes, semicolons, two spaces; line breaks stay as written.
 * On @stylistic 5: version 6 deprecates the bracket spacing rules for `list-style`, which moves line breaks.
 */
export default {
  files: ["**/*.ts", "**/*.tsx"],
  rules: {
    ...stylistic.configs.customize({ quotes: "double", semi: true }).rules,
    // Its fix drops the space in `>Count: {count}<`
    "@stylistic/jsx-one-expression-per-line": "off",
    // Values may be aligned in a column
    "@stylistic/key-spacing": ["error", { mode: "minimum" }],
    "@stylistic/operator-linebreak": "off",
  },
} satisfies OxlintOverride;
