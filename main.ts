// Last-Line Deduper: keep each distinct line's LAST occurrence, in order
// of those last occurrences. Walk the lines from the end, remembering the
// lines already seen in a Set, so the first time a line is met walking
// backwards is exactly its last occurrence in the file.
//
// Input:  /input/<id>.in  (the only file in /input; MAKEFUN_INPUT_DIR
//         overrides the directory when set, for local grading)
// Output: /output/<id>.out (MAKEFUN_OUTPUT_DIR overrides, same id)
//
// Lines end at LF only. The file is valid UTF-8 and ends with one LF;
// Buffer.toString('utf8') keeps a leading byte-order mark as U+FEFF, so
// no byte is ever dropped or folded. Output is byte-exact: every kept
// line with its own bytes, ended by one LF, the last one too.

import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (inputName === undefined) {
  throw new Error("no .in file found in " + inputDir);
}
const id = inputName.slice(0, -".in".length);
const text = fs.readFileSync(path.join(inputDir, inputName), "utf8");

// The file ends with one LF, so splitting leaves one empty tail piece
// that is not a line; drop it.
const lines = text.split("\n");
lines.pop();

const seen = new Set<string>();
const kept: string[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  // One Set lookup per line instead of two: add() inserts only when the
  // line is new, so a size change means this is its last occurrence.
  const before = seen.size;
  seen.add(line);
  if (seen.size !== before) {
    kept.push(line);
  }
}
kept.reverse();
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + ".out"), kept.join("\n") + "\n", "utf8");
