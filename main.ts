/* Lying on the Evidence — a resolution broken four minutes into the year. */
const fs = require("fs");
const path = require("path");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const line = "My resolution was no doomscrolling in bed; at 12:04 a.m. on Jan 1 I was reading 400 pillow reviews while lying on the evidence.";
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
