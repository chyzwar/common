# CLAUDE.md

Guidance for agents working in this repository.

## What this is

`@chyzwar/common` — a private Yarn 4 (workspaces) + Lerna-Lite monorepo of reusable, npm-published
dev configs and tooling. ESM-only (`"type": "module"`), Node 26, TypeScript 6 (typescript-eslint supports < 6.1), ESLint 10, Vitest 5.

Changes here ship to **every downstream consumer** (e.g. the Sancho monorepo pins
`@chyzwar/eslint-config`, `@chyzwar/runner`, `@chyzwar/tsconfig`). Treat rule/config changes as
quasi-breaking: land them deliberately and release a new version via Lerna so consumers opt in.

## Packages (`packages/*`)

- `@chyzwar/eslint-config` — flat ESLint config. Entry points `./node` and `./react`; rule overrides
  live in `packages/eslint-config/rules/*.js` (`typescript.js`, `eslint.js`, `stylistic.js`,
  `esm.js`, `jest.js`). Layered on top of `eslint.configs.recommended` + `typescript-eslint`
  (`all` + `strictTypeChecked`), then the local `rules/` overrides win.
- `@chyzwar/oxlint-config` — oxlint presets mirroring the ESLint ones with native oxc rules, plus
  `@stylistic` as the only `jsPlugins` entry. Entry points `./node` and `./react`, written in TypeScript
  and built to `lib/` because consumers import them from `oxlint.config.ts`; rule lists in
  `src/rules/*.ts`. `test/` lints a fixture through the built presets, so it also catches rules oxlint
  renames.
- `@chyzwar/biome-config` — shared Biome config.
- `@chyzwar/tsconfig` — shared `tsconfig` bases.
- `@chyzwar/runner` — task runner (the one Sancho's `runner.config.ts` drives via `bun`).
- `@chyzwar/sea` — Node.js SEA (single-executable) builder.

## Commands

```bash
yarn install
yarn lint        # eslint . --cache  (the repo dogfoods @chyzwar/eslint-config)
yarn lint:fix
yarn build       # tsc --build (TS packages; eslint-config's .js rule files need no build)
yarn test        # vitest --run
yarn lerna ...   # versioning / publish via lerna-lite
```

Conventional commits enforced (commitlint + husky pre-commit `lint-staged`).

## Publishing

CI publishes on every merged PR (rebase merge only): lerna-lite versions the changed packages from
conventional commits, then publishes from git through npm trusted publishing (OIDC, no token).

Each package needs a GitHub Actions trusted publisher on npmjs.com (package → Settings): repo
`chyzwar/common`, workflow `publish.yaml`, no environment, "Allow npm publish" ticked. npm expires a new
trusted publisher 48 hours after creation unless a CI publish uses it; once one has published, it no
longer expires. A publish by hand does not count.

A new package, or a recreated trusted publisher:

1. Publish the first version by hand (`npm publish --access public` in the package): npm only lets you
   configure a trusted publisher for a package that exists.
2. Add the trusted publisher.
3. Within 48 hours run the Publish workflow by hand: `gh workflow run publish.yaml` (or Actions → Publish
   → Run workflow).
4. Check that the package's settings page says Valid, not "Pending validation".

## ESLint philosophy: truthy/falsy over defensive null checks

The config deliberately favors concise truthy/falsy expressions. To change this, edit
`packages/eslint-config/rules/typescript.js`:

- `@typescript-eslint/strict-boolean-expressions`: **`["error", { allowNullableBoolean,
  allowNullableString, allowNullableNumber, allowNullableEnum: true }]`** — nullable
  string/number/boolean/enum stay falsy-friendly (no verbose guards), but always-truthy conditions
  (bare object, array, `Promise` → forgot `await`, function → forgot `()`) and `any`/`unknown` are
  still flagged — those are virtually always bugs.
- `@typescript-eslint/prefer-nullish-coalescing`: **`["error", { ignoreTernaryTests: true }]`** —
  allows `a ? a : b` / `!x ? y : x` truthy-falsy conditionals while still flagging `||` that should
  be `??`.

Net effect: truthy/falsy tests on nullable and primitive values are free (`if (value)`, `a ? a : b`,
`a ?? b`); the linter only pushes back on conditions that are always true (bare object / array /
Promise / function) or untyped (`any` / `unknown`) — i.e. a forgotten `await` / `()` / `.length`.
