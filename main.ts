const { mkdirSync, readFileSync, writeFileSync } = await import("node:fs");
const { join } = await import("node:path");

const quip = "I told my phone I needed space, so it showed me 4,000 photos of us together.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...quip].length;
if (chars < 1 || chars > 200 || quip.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars} chars`);
}

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dest, { recursive: true });
const outPath = join(dest, "entry.txt");
writeFileSync(outPath, quip, "utf8");

// Read back and compare raw bytes so a mangled write never ships.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(quip, "utf8"))) {
  throw new Error("entry.txt does not match the line byte for byte");
}
