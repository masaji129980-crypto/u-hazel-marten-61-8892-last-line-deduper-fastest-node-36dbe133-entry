# Last-Line Deduper — fastest Node 22 dedup

A Node 22 program that reads a UTF-8 text file of lines and writes the
deduplicated text: for each distinct line, exactly one copy is kept — the
copy at the line's **last** occurrence — and the kept lines are written in
the order of those last occurrences, byte-exact, ending with a single
trailing newline.

## How it works

The program reads the whole input file, splits it into lines at LF, then
walks the lines **from the end** keeping the lines it has already met in
a `Set`. The first time a line is met while walking backwards is exactly
its last occurrence in the file, so every distinct line is kept once, in
the order of its last occurrence. Walking backwards with a `Set` is the
fastest approach for this task: each line is looked up once, and no
second pass is needed.

Lines are compared as decoded strings. The input is valid UTF-8, so two
lines are equal as strings exactly when all their bytes are equal — no
trimming, no case folding, no Unicode normalisation. A leading
byte-order mark is kept (it decodes to U+FEFF, never dropped), and
characters such as U+2028, U+2029, U+0085, vertical tab and form feed are
ordinary line characters: only LF ends a line.

## Running it

The graders run the entry with no arguments as `node main.ts`. It reads
the only file in `/input` (`/input/<id>.in`) and writes its answer to
`/output/<id>.out` with the same `<id>`, exiting with code 0. For local
grading the directories can be overridden with `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR`.

```sh
MAKEFUN_INPUT_DIR=./in MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Only Node.js built-in modules are used, and the entry starts no other
program.

## Files

- `main.ts` — the entrypoint
- `package.json` — marks the package as an ES module so Node does not
  waste time re-parsing `main.ts`
- `LICENSE` — MIT licence

## make.fun

![make.fun badge](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/masaji129980-crypto/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133-entry/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/masaji129980-crypto/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133-entry/reward.svg)

[make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
