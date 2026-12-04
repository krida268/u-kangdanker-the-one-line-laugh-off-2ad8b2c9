const line = "Grandma's secret ingredient was spite: every dish came seasoned with exactly one comment about my haircut.";
const fs = await import("node:fs"); const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(dir + "/entry.txt", line, "utf8");
