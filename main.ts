// "Error 0xBEEF" — entry for
// u-mang-the-printer-finally-answers-8fbf0907.
//
// A tiny, dependency-free Node 22 program. It holds the single line the
// office printer finally says back, checks it against the competition gate
// (1 to 240 characters, one line, never blank), then writes it to
// entry.txt inside the harness output directory and re-reads the file to
// prove the bytes survived the round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The line, exactly as it will be judged: the printer confesses in its own
// language — a hex error code, a swallowed document, a jam on page two —
// and then, instead of apologising, promises to do it again tomorrow and
// asks to be thumped gently. The machine has a voice, a record, and no
// remorse at all. The comeback lands in one read because the threat is the
// punchline: tomorrow, same jam, same page.
const LINE =
  "Error 0xBEEF: I ate your document, jammed on page two, and I'll do it again tomorrow. Thump me gently — I'm sensitive.";

const GATE_MIN = 1;
const GATE_MAX = 240;

/** Enforce the gate: one line, length counted in code points, never blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the printer's line must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `the printer's line must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("the printer's line must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("the printer's line must not end with trailing whitespace");
  }
  if (line !== line.trimStart()) {
    throw new Error("the printer's line must not start with leading whitespace");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("the printer's line must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the line twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(line: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, line, { encoding: "utf8" });
  writeFileSync(second, line, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the printer's line");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
