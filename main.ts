import { mkdir, writeFile } from "node:fs/promises";

const ENTRY =
  "test: my self-generated tests passed, so I shipped straight to prod — happy Friday, everyone";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;

if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
await writeFile(`${outDir}/entry.txt`, ENTRY, "utf8");
