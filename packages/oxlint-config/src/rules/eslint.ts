import type { DummyRuleMap } from "oxlint";

/**
 * ESLint core rules @chyzwar/eslint-config enables that sit outside oxlint's
 * correctness category: the rest of eslint:recommended and the core rules
 * typescript-eslint's `all` extends.
 */
export default {
  "no-case-declarations": "error",
  "no-empty": "error",
  "no-fallthrough": "error",
  "no-prototype-builtins": "error",
  "no-regex-spaces": "error",
  "no-unexpected-multiline": "error",
  "no-useless-assignment": "error",
  "no-var": "error",
  "prefer-const": "error",
  "prefer-rest-params": "error",
  "prefer-spread": "error",
  "preserve-caught-error": "error",

  "class-methods-use-this": "error",
  "default-param-last": "error",
  "max-params": ["error", { max: 5 }],
  "no-array-constructor": "error",
  "no-empty-function": "error",
  "no-loop-func": "error",
  "no-shadow": ["error", {
    ignoreTypeValueShadow: true,
    ignoreFunctionTypeParameterNameValueShadow: true,
  }],
  // Function declarations are hoisted, so callers may sit above their helpers;
  // type definitions may be used before they are declared
  "no-use-before-define": ["error", { functions: false, typedefs: false }],
  "no-useless-constructor": "error",
  "prefer-destructuring": "error",
} satisfies DummyRuleMap;
