import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

interface Diagnostic {
  code: string;
  filename: string;
}

const oxlint = fileURLToPath(new URL("bin/oxlint", import.meta.resolve("oxlint/package.json")));

function lint(config: string): string[] {
  const { stdout } = spawnSync(process.execPath, [oxlint, "--config", config, "--format", "json", "src"], {
    cwd: `${import.meta.dirname}/fixture`,
    encoding: "utf8",
  });
  const { diagnostics } = JSON.parse(stdout) as { diagnostics: Diagnostic[] };
  return diagnostics.map(({ code, filename }) => `${filename} ${code}`).sort();
}

describe("presets", () => {
  it("node runs type-aware rules, and vitest rules only on test files", () => {
    expect(lint("oxlint.config.ts")).toEqual([
      "src/math.test.ts eslint(no-empty-function)",
      "src/math.test.ts vitest(expect-expect)",
      "src/math.test.ts vitest(no-focused-tests)",
      "src/promise.ts typescript(no-floating-promises)",
      "src/promise.ts typescript(require-await)",
    ]);
  });

  it("react adds the rules of hooks", () => {
    expect(lint("oxlint.react.config.ts")).toContain(
      "src/Counter.tsx react-hooks(rules-of-hooks)",
    );
  });
});
