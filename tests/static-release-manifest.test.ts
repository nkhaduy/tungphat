import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("static release manifest generation", () => {
  it("uses explicitly verified Cloudflare versions and keeps dry runs read-only", () => {
    const manifestPath = "docs/production-regression-recovery/release-manifest.json";
    const previousManifest = readFileSync(manifestPath, "utf8");
    const previousProductionVersion = JSON.parse(previousManifest).productionAfterRelease.versionId;
    const outputDirectory = mkdtempSync(path.join(tmpdir(), "tungphat-static-export-"));
    writeFileSync(path.join(outputDirectory, "index.html"), "<!doctype html><title>Test</title><h1>Home</h1><meta name=\"description\" content=\"Test\"><link rel=\"canonical\" href=\"https://gotungphat.com/\">");

    try {
      const result = spawnSync(process.execPath, [
        "scripts/create-static-release-manifest.mjs",
        "--previous-production-version",
        previousProductionVersion,
        "--production-version",
        "00000000-0000-0000-0000-000000000101",
        "--production-traffic-percent",
        "100",
        "--staging-version",
        "00000000-0000-0000-0000-000000000102",
        "--staging-url",
        "https://staging.example.com",
        "--output-dir",
        outputDirectory,
        "--dry-run",
      ], { encoding: "utf8" });

      expect(result.status, result.stderr).toBe(0);
      const release = JSON.parse(result.stdout);
      expect(release.productionBeforeRelease.versionId).toBe(previousProductionVersion);
      expect(release.productionAfterRelease.versionId).toBe("00000000-0000-0000-0000-000000000101");
      expect(release.productionAfterRelease.rollbackTargetVersionId).toBe(previousProductionVersion);
      expect(release.stagingDeployment.versionId).toBe("00000000-0000-0000-0000-000000000102");
      expect(release.build.outputDirectory).toBe(path.relative(process.cwd(), outputDirectory));
      expect(readFileSync(manifestPath, "utf8")).toBe(previousManifest);
    } finally {
      rmSync(outputDirectory, { recursive: true, force: true });
    }
  });
});
