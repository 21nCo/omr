import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

describe("phase 00 repository contract", () => {
  it("keeps .conduct outside the repository contract", () => {
    const ignoredPath = ".conduct/omr-ignore-probe";
    const result = spawnSync("git", ["check-ignore", "--no-index", ignoredPath], {
      cwd: repositoryRoot,
      encoding: "utf8",
    });
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim()).toBe(ignoredPath);
  });
});
