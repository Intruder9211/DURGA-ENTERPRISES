// Workaround for a Next.js static-export bug on Windows.
//
// Next names segment-prefetch files by replacing "/" with "." in the segment
// path (see node_modules/next/dist/export/index.js, convertSegmentPathToStaticExportFilename),
// but on Windows the path uses "\" so it writes e.g. out/about/__next.about/__PAGE__.txt
// instead of out/about/__next.about.__PAGE__.txt. The client router requests the
// flat name, so every <Link> prefetch 404s. This flattens those folders.
// On Linux/macOS builds there is nothing to fix and this is a no-op.
import { promises as fs } from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
let moved = 0;

async function listFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const p = path.join(dir, e.name);
      return e.isDirectory() ? listFiles(p) : [p];
    })
  );
  return files.flat();
}

async function walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const file of await listFiles(full)) {
        const rel = path.relative(full, file).split(path.sep).join(".");
        await fs.rename(file, path.join(dir, `${e.name}.${rel}`));
        moved++;
      }
      await fs.rm(full, { recursive: true, force: true });
    } else if (e.name !== "_next") {
      await walk(full);
    }
  }
}

try {
  await fs.access(OUT);
} catch {
  console.log(`[fix-export-segments] ${OUT} not found, skipping`);
  process.exit(0);
}
await walk(OUT);
console.log(`[fix-export-segments] flattened ${moved} segment file(s)`);
