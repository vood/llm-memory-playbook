import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const ignoredDirectories = new Set([".git", ".build", "node_modules"]);
const textExtensions = new Set([".md", ".yml", ".yaml", ".json", ".mjs", ".js", ".css", ".html"]);
const failures = [];

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(fullPath)));
    if (entry.isFile()) files.push(fullPath);
  }
  return files;
}

function isExternal(target) {
  return /^(?:https?:|mailto:|#)/i.test(target);
}

const files = await walk(root);
const textFiles = files.filter((file) => textExtensions.has(path.extname(file).toLowerCase()));

for (const file of textFiles) {
  const relative = path.relative(root, file);
  const content = await fs.readFile(file, "utf8");

  if (/[\u2013\u2014]/u.test(content)) failures.push(`${relative}: contains a Unicode dash`);
  if (relative !== "scripts/validate-publication.mjs" && /lorem ipsum|title here|column label|data point/iu.test(content)) {
    failures.push(`${relative}: contains placeholder copy`);
  }
  if (/(?:ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/u.test(content)) {
    failures.push(`${relative}: resembles a credential or private key`);
  }

  if (path.extname(file).toLowerCase() !== ".md") continue;
  const links = [...content.matchAll(/\[[^\]]*\]\(([^)]+)\)/gu)].map((match) => match[1]);
  for (const rawTarget of links) {
    const target = rawTarget.split("#", 1)[0];
    if (!target || isExternal(rawTarget)) continue;
    const decoded = decodeURIComponent(target);
    const resolved = path.resolve(path.dirname(file), decoded);
    try {
      await fs.access(resolved);
    } catch {
      failures.push(`${relative}: missing local link ${rawTarget}`);
    }
  }
}

const required = [
  "README.md",
  "README.ru.md",
  "docs/index.html",
  "docs/guide-index.md",
  "docs/ru/guide-index.md",
  "docs/references.md",
  "deck/llm-memory-playbook.pptx",
  "deck/llm-memory-playbook.pdf",
  "deck/montage.png",
  "deck/models-memory-brain.pptx",
  "deck/models-memory-brain.pdf",
  "deck/montage-overview-en.png",
  "deck/models-memory-brain-ru.pptx",
  "deck/models-memory-brain-ru.pdf",
  "deck/montage-overview-ru.png",
  "template/company-brain/AGENTS.md",
  "examples/fictitious-hvac-company/README.md",
];

for (const item of required) {
  try {
    await fs.access(path.join(root, item));
  } catch {
    failures.push(`Missing required artifact: ${item}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated ${textFiles.length} text files and ${required.length} required artifacts.`);
}
