import type { OxlintOverride } from "oxlint";

/**
 * eslint-plugin-jest's recommended set as @chyzwar/eslint-config runs it,
 * through oxlint's native vitest plugin.
 */
export default {
  files: ["**/*.test.ts", "**/*.test.tsx"],
  plugins: ["vitest"],
  rules: {
    "vitest/expect-expect": "warn",
    "vitest/no-alias-methods": "error",
    "vitest/no-commented-out-tests": "warn",
    // Table-driven tests branch on the outcome a row expects
    "vitest/no-conditional-expect": "off",
    "vitest/no-disabled-tests": "warn",
    "vitest/no-focused-tests": "error",
    "vitest/no-identical-title": "error",
    "vitest/no-interpolation-in-snapshots": "error",
    "vitest/no-mocks-import": "error",
    "vitest/no-standalone-expect": "error",
    "vitest/no-test-prefixes": "error",
    "vitest/prefer-to-have-length": "warn",
    "vitest/valid-describe-callback": "error",
    // Vitest's expect takes an optional message
    "vitest/valid-expect": ["error", { maxArgs: 2 }],
    "vitest/valid-expect-in-promise": "error",
    "vitest/valid-title": "error",
    // Outside the jest set, and untyped mocks are fine in tests
    "vitest/require-mock-type-parameters": "off",
    "vitest/require-to-throw-message": "off",
    // `typeof import("./module")` types vi.importActual and vi.mock factories
    "typescript/consistent-type-imports": ["error", { disallowTypeAnnotations: false }],
    // Noop mocks
    "no-empty-function": "off",
  },
} satisfies OxlintOverride;
