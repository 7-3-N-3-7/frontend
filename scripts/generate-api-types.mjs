import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, "..");
const DEFAULT_SPEC_PATH = path.resolve(FRONTEND_DIR, "../specs/openapi/openapi.json");
const OUTPUT_PATH = path.resolve(FRONTEND_DIR, "src/generated/api-types.ts");
const HEADER_PREFIX = "// @openapi-sha256:";

function normalizeNewlines(text) {
  return text.replace(/\r\n/g, "\n");
}

function computeNormalizedSha256(text) {
  return crypto
    .createHash("sha256")
    .update(normalizeNewlines(text), "utf8")
    .digest("hex");
}

async function buildGeneratedTypes(specPath) {
  if (!fs.existsSync(specPath)) {
    throw new Error(`OpenAPI specification not found at: ${specPath}`);
  }
  const rawSpec = normalizeNewlines(fs.readFileSync(specPath, "utf8"));
  const specHash = computeNormalizedSha256(rawSpec);
  const ast = await openapiTS(pathToFileURL(specPath), {
    exportType: true,
  });
  const body = normalizeNewlines(astToString(ast)).trimStart();
  const banner = [
    "/* eslint-disable */",
    "// Auto-generated from Spring Boot OpenAPI (springdoc-openapi). Do not edit manually.",
    `${HEADER_PREFIX} ${specHash}`,
    "",
  ].join("\n");

  const fullContent = `${banner}${body.endsWith("\n") ? body : `${body}\n`}`;
  return { specHash, fullContent };
}

async function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes("--check");
  const positionalArgs = args.filter((arg) => !arg.startsWith("--"));
  const specPath = positionalArgs[0]
    ? path.resolve(process.cwd(), positionalArgs[0])
    : DEFAULT_SPEC_PATH;

  const { specHash, fullContent } = await buildGeneratedTypes(specPath);

  if (checkOnly) {
    if (!fs.existsSync(OUTPUT_PATH)) {
      console.error(`Generated API types missing at: ${OUTPUT_PATH}`);
      process.exit(1);
    }
    const existing = normalizeNewlines(fs.readFileSync(OUTPUT_PATH, "utf8"));
    const headerMatch = existing.match(/^\/\/ @openapi-sha256:\s*([a-f0-9]+)/m);
    const existingHash = headerMatch ? headerMatch[1] : null;
    if (existingHash !== specHash || existing !== fullContent) {
      console.error(
        `OpenAPI TypeScript contract drift detected.\nExpected SHA-256: ${specHash}\nFound SHA-256:    ${existingHash ?? "missing"}\nRun: npm run generate:api-types`
      );
      process.exit(1);
    }
    console.log(`OpenAPI TypeScript types are in sync (sha256: ${specHash}).`);
    return;
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, fullContent, "utf8");
  console.log(`Generated ${OUTPUT_PATH} (sha256: ${specHash}).`);
}

await main();
