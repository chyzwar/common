import type { OxlintConfig } from "oxlint";

import node from "./node.js";

export default {
  ...node,
  plugins: [...node.plugins, "react", "jsx-a11y"],
  rules: {
    ...node.rules,
    "react/rules-of-hooks": "error",
  },
} satisfies OxlintConfig;
