import type { OxlintConfig } from "oxlint";

import node from "./node.js";

export default {
  ...node,
  plugins: [...node.plugins, "react", "jsx-a11y"],
  rules: {
    ...node.rules,
    "react/rules-of-hooks": "error",
    // Components take a `role` or `autoFocus` prop of their own
    "jsx-a11y/aria-role": ["error", { ignoreNonDOM: true }],
    "jsx-a11y/no-autofocus": ["error", { ignoreNonDOM: true }],
    "jsx-a11y/prefer-tag-over-role": "off",
    // TanStack Router redirects and 404s by throwing these
    "typescript/only-throw-error": ["error", {
      allow: [{ from: "package", package: "@tanstack/router-core", name: ["Redirect", "NotFoundError"] }],
    }],
  },
} satisfies OxlintConfig;
