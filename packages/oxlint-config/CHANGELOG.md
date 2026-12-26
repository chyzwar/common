# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.3.0](https://github.com/chyzwar/common/compare/%40chyzwar%2Foxlint-config%400.2.2...%40chyzwar%2Foxlint-config%400.3.0) (2026-12-26)

### ⚠ BREAKING CHANGES

* **oxlint-config:** both presets now run [@stylistic](https://github.com/stylistic) on TypeScript files (double
  quotes, semicolons, two spaces). A project formatted by oxfmt has to pick one.

### Features

* **oxlint-config:** format with [@stylistic](https://github.com/stylistic) and move shared project overrides into the presets ([e0947d7](https://github.com/chyzwar/common/commit/e0947d7a17eb7d32f131f6df10dd3fedff4395ff)) - by @chyzwar
* **oxlint-config:** run [@stylistic](https://github.com/stylistic) 6 with its list-style rule ([80bebd5](https://github.com/chyzwar/common/commit/80bebd513ee0d67b8536b3134b2995fc05831c55)) - by @chyzwar

## [0.2.2](https://github.com/chyzwar/common/compare/%40chyzwar%2Foxlint-config%400.2.1...%40chyzwar%2Foxlint-config%400.2.2) (2026-12-08)

### Bug Fixes

* **oxlint-config:** point the repository link at the package folder ([7a42376](https://github.com/chyzwar/common/commit/7a423769caf1183d7cb4a7dc3b1f7180e6a57f98)) - by @chyzwar

## [0.2.1](https://github.com/chyzwar/common/compare/%40chyzwar%2Foxlint-config%400.2.0...%40chyzwar%2Foxlint-config%400.2.1) (2026-12-08)

**Note:** Version bump only for package @chyzwar/oxlint-config

## 0.2.0 (2026-12-08)

### Features

* **oxlint-config:** add oxlint presets mirroring the ESLint ones ([6838903](https://github.com/chyzwar/common/commit/6838903a3ad384f7e6500715774d3219f7ac5d80)) - by @chyzwar
* **oxlint-config:** relax four rules measured on a real codebase ([b134efa](https://github.com/chyzwar/common/commit/b134efa2ac114d239ed878b7a7c3c4b6f4845bac)) - by @chyzwar
* **oxlint-config:** turn off require-await, which contradicts promise-function-async ([e0c03d8](https://github.com/chyzwar/common/commit/e0c03d87736214321aaf57de13c77e971c6600a6)) - by @chyzwar

### Bug Fixes

* **oxlint-config:** accept oxlint 1.96 as a peer ([b570adc](https://github.com/chyzwar/common/commit/b570adc4aaff4491bc2f4a1ad45c52b816c3fd72)) - by @chyzwar
