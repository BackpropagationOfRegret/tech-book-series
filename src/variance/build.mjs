import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "node-tectonic";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "../..");
const texFile = path.join(here, "main.tex");
const buildDir = path.join(here, "build");
const outputDir = path.join(projectRoot, "output");
const builtPdf = path.join(buildDir, "main.pdf");
const publishedPdf = path.join(outputDir, "variance.pdf");

await mkdir(buildDir, { recursive: true });
await mkdir(outputDir, { recursive: true });

const latexDir = path.join(projectRoot, "src/latex");
const texinputs = [latexDir, process.env.TEXINPUTS ?? ""].filter(Boolean).join(":");

const result = await compile({
  texFile,
  outputDir: buildDir,
  cwd: here,
  bundle: "https://data1.fullyjustified.net/tlextras-2022.0r0.tar",
  timeout: 600_000,
  env: {
    ...process.env,
    TEXINPUTS: `${texinputs}:`,
  },
  onStderr: (chunk) => process.stderr.write(chunk),
});

if (!result.success) {
  const details = [result.failure?.message, result.stderr].filter(Boolean).join("\n");
  throw new Error(`Не удалось собрать PDF.\n${details}`);
}

await copyFile(builtPdf, publishedPdf);
console.log(`PDF: ${publishedPdf}`);
