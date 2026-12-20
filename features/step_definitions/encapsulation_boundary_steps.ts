import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

const EXPECTED_PACKAGES = [
  { dir: "contracts", name: "@edujournal/contracts" },
  { dir: "core", name: "@edujournal/core" },
  { dir: "feature-appointment", name: "@edujournal/feature-appointment" },
  { dir: "feature-booking", name: "@edujournal/feature-booking" },
  { dir: "feature-clinic", name: "@edujournal/feature-clinic" },
  { dir: "feature-finance", name: "@edujournal/feature-finance" },
  { dir: "feature-i18n", name: "@edujournal/feature-i18n" },
  { dir: "feature-journal", name: "@edujournal/feature-journal" },
  { dir: "feature-landing", name: "@edujournal/feature-landing" },
  { dir: "feature-management", name: "@edujournal/feature-management" },
  { dir: "feature-psychotraumatology", name: "@edujournal/feature-psychotraumatology" },
  { dir: "feature-user", name: "@edujournal/feature-user" },
];

let packageViolations: string[] = [];
let lintViolations: string[] = [];

Given("the frontend workspace packages are configured under packages\\/", function () {
  packageViolations = [];
  lintViolations = [];
});

When(
  "verifying workspace package exports, DeepReadonly DTO contracts, and ESLint boundary rules",
  function () {
    const frontendDir = process.cwd();
    const packagesDir = path.join(frontendDir, "packages");

    if (!fs.existsSync(packagesDir)) {
      packageViolations.push(`Missing packages/ directory at ${packagesDir}`);
    } else {
      for (const spec of EXPECTED_PACKAGES) {
        const pkgDir = path.join(packagesDir, spec.dir);
        const pkgJsonPath = path.join(pkgDir, "package.json");
        if (!fs.existsSync(pkgJsonPath)) {
          packageViolations.push(`Missing package.json for ${spec.name} at ${pkgJsonPath}`);
          continue;
        }
        const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8"));
        if (pkgJson.name !== spec.name) {
          packageViolations.push(
            `Expected package name ${spec.name} in ${spec.dir}/package.json, found ${pkgJson.name}`
          );
        }
        if (!pkgJson.exports || typeof pkgJson.exports !== "object" || !pkgJson.exports["."]) {
          packageViolations.push(
            `Package ${spec.name} must define strict package.json "exports" with "." entry point`
          );
        } else {
          for (const key of Object.keys(pkgJson.exports)) {
            if (key.includes("*")) {
              packageViolations.push(
                `Package ${spec.name} must not use wildcard export "${key}"`
              );
            }
          }
        }
      }

      const contractsIndexPath = path.join(packagesDir, "contracts", "src", "index.ts");
      if (!fs.existsSync(contractsIndexPath)) {
        packageViolations.push(`Missing @edujournal/contracts entry point at ${contractsIndexPath}`);
      } else {
        const contractsSrc = fs.readFileSync(contractsIndexPath, "utf8");
        if (!/export\s+type\s+DeepReadonly\b/.test(contractsSrc)) {
          packageViolations.push("@edujournal/contracts must export DeepReadonly<T>");
        }
      }
    }

    const eslintConfigPath = path.join(frontendDir, "eslint.config.mjs");
    if (!fs.existsSync(eslintConfigPath)) {
      lintViolations.push("Missing frontend/eslint.config.mjs");
    } else {
      const eslintSrc = fs.readFileSync(eslintConfigPath, "utf8");
      if (!eslintSrc.includes("no-restricted-imports")) {
        lintViolations.push(
          "frontend/eslint.config.mjs must enforce layered slice boundaries via no-restricted-imports"
        );
      }
    }

    const eslintBin = path.join(frontendDir, "node_modules", "eslint", "bin", "eslint.js");
    if (fs.existsSync(eslintBin)) {
      try {
        execFileSync(process.execPath, [eslintBin, "."], {
          cwd: frontendDir,
          stdio: "pipe",
          encoding: "utf8",
        });
      } catch (err: unknown) {
        const error = err as { stdout?: string; stderr?: string; message?: string };
        const output = [error.stdout, error.stderr, error.message].filter(Boolean).join("\n").trim();
        lintViolations.push(`ESLint failed:\n${output.slice(0, 1200)}`);
      }
    } else {
      lintViolations.push(`ESLint binary not found at ${eslintBin}`);
    }
  }
);

Then(
  "every frontend workspace package should expose strict package.json exports entry points",
  function () {
    expect(
      packageViolations,
      `Frontend package boundary violations:\n - ${packageViolations.join("\n - ")}`
    ).toEqual([]);
  }
);

Then("the frontend ESLint architectural boundary gate should pass with zero errors", function () {
  expect(
    lintViolations,
    `Frontend ESLint boundary gate violations:\n - ${lintViolations.join("\n - ")}`
  ).toEqual([]);
});
