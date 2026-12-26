import type { OxlintOverride } from "oxlint";

/**
 * Plain JavaScript sits outside every tsconfig, so whatever it imports is `any`,
 * and tools such as Metro and Babel load their config as CommonJS.
 */
export default {
  files: ["**/*.js", "**/*.cjs", "**/*.mjs"],
  rules: {
    "typescript/no-require-imports": "off",
    "typescript/no-unsafe-argument": "off",
    "typescript/no-unsafe-assignment": "off",
    "typescript/no-unsafe-call": "off",
    "typescript/no-unsafe-member-access": "off",
    "typescript/no-unsafe-return": "off",
    "typescript/no-var-requires": "off",
    "typescript/restrict-plus-operands": "off",
  },
} satisfies OxlintOverride;
