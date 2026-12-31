import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("Required Tier 3 & Global Rule artifacts exist", () => {
  const requiredFiles = [
    "spec.md",
    "README.md",
    ".env.example",
    ".gitignore",
    "wrangler.jsonc",
    "open-next.config.ts",
    "database/schema.sql",
    ".github/workflows/ci.yml",
    "docs/Client_Manual.pdf",
    "docs/Presentation_and_Architecture.pdf",
  ];

  for (const rel of requiredFiles) {
    assert.equal(
      fs.existsSync(path.join(root, rel)),
      true,
      `Missing required file: ${rel}`
    );
  }
});

test(".gitignore excludes sensitive files (.env and *.db)", () => {
  const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
  assert.match(gitignore, /\.env\*/);
  assert.match(gitignore, /\*\.db/);
});

test("translations.ts contains balanced English and Bengali sections", () => {
  const translations = fs.readFileSync(
    path.join(root, "src/data/translations.ts"),
    "utf8"
  );
  assert.match(translations, /en:\s*\{/);
  assert.match(translations, /bn:\s*\{/);
  assert.match(translations, /headlineEcho:/);
  assert.match(translations, /headlineSolid:/);
});
