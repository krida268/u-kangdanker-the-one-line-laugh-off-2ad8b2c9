const { mkdirSync, writeFileSync } = await import("node:fs"); const { join } = await import("node:path"); const quip = "My Roomba mapped the whole house, then started leaving notes at my door: 'We need to talk about the crumbs.'";
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(dest, { recursive: true }); writeFileSync(join(dest, "entry.txt"), quip, "utf8");
