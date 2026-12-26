# @chyzwar/oxlint-config

Oxlint presets that mirror `@chyzwar/eslint-config`: oxc's native rules, plus `@stylistic` for formatting.

## Presets

- `@chyzwar/oxlint-config/node` - Node.js applications
- `@chyzwar/oxlint-config/react` - React applications: `node` plus the `react` (hooks included) and `jsx-a11y` plugins

Both presets include:

- oxlint's `correctness` category, the counterpart of ESLint recommended
- every typescript rule oxlint implements (typescript-eslint `all` + `strictTypeChecked`), with the same exceptions as the ESLint preset
- type-aware linting through `oxlint-tsgolint`
- eslint-plugin-jest's recommended set on `*.test.ts(x)`, through oxlint's `vitest` plugin
- `@stylistic` on `*.ts(x)`: double quotes, semicolons, two spaces. A list stays on one line or puts every item on its own, and values may be aligned in a column. The plugin comes with the preset
- `any` allowed in plain JavaScript, which sits outside every tsconfig

Differences from `@chyzwar/eslint-config`:

- `no-use-before-define` allows calling function declarations above their definition (`functions: false`)
- `init-declarations` is off, and so are two rules that contradict others in typescript-eslint's `all`: `typescript/non-nullable-type-assertion-style` (against `no-non-null-assertion`) and `typescript/require-await` (against `promise-function-async`)
- test files allow `typeof import("./module")` annotations, empty functions, conditional expects and `toThrow()` without a message
- `typescript/no-unsafe-class-instance-assignment` is off: plain objects may stand in for class instances
- `react` allows components a `role` or `autoFocus` prop of their own, and throwing TanStack Router's `redirect()` and `notFound()`

Not carried over: `naming-convention`, `typedef`, `no-type-alias`, which oxlint does not implement.

## Installation

```sh
yarn add -D oxlint oxlint-tsgolint @chyzwar/oxlint-config
```

`oxlint.config.ts` needs Node 22.18 or later (native type stripping).

## Usage

```ts
// oxlint.config.ts
import { defineConfig } from "oxlint";
import node from "@chyzwar/oxlint-config/node";

export default defineConfig({
  extends: [node],
  ignorePatterns: [".yarn/**", "src/generated/**"],
});
```

`extends` carries `rules`, `plugins`, `overrides` and `options`. `ignorePatterns`, `settings`, `env` and `globals` belong in the project's own config. Ignore tracked bundles such as `.yarn/releases/`: type-aware linting puts files outside every tsconfig into one inferred program, and a minified bundle there costs seconds.
