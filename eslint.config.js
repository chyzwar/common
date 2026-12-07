import nodeConfig from "@chyzwar/eslint-config/node";
import tsEslint from "typescript-eslint";

export default [
  ...nodeConfig,
  {
    ignores: [
      "**/dist/",
      "**/lib/",
      "**/bin/",
      ".yarn/",
      "node_modules/",
      "packages/oxlint-config/test/fixture/",
    ],
  },
  {
    files: [
      "packages/*/examples/**/*.{ts,tsx}",
      "packages/*/test/**/*.ts",
    ],
    ...tsEslint.configs.disableTypeChecked,
  },
  {
    files: ["packages/*/src/**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
        project: [
          "./packages/*/tsconfig.json",
        ],
      },
    },
  },
];
