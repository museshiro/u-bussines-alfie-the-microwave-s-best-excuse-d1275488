import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rotated your soup for two minutes and the only thing that got warm was my light bulb.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} is outside the 1-280 character gate`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Best-effort local copy beside the program for inspection. The grader
// sandbox mounts the working directory read-only, so this must never fail
// the run: any error here is swallowed and the /output write above stands.
try {
  writeFileSync("entry.txt", LINE, "utf8");
} catch {
  // Working directory is read-only in the grading sandbox; ignore.
}
