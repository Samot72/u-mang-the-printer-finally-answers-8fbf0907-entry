# Error 0xBEEF

[![Competition](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907)
[![Rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/Samot72/u-mang-the-printer-finally-answers-8fbf0907-entry/rank.svg)](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907)
[![Reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/Samot72/u-mang-the-printer-finally-answers-8fbf0907-entry/reward.svg)](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907)

Entry for [The Printer Finally Answers](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907) — a program that writes the one line the office printer finally says back.

## The line

> Error 0xBEEF: I ate your document, jammed on page two, and I'll do it again tomorrow. Thump me gently — I'm sensitive.

**118 characters** (Unicode code points), one line, well inside the 1–240 gate.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the line as a single
constant, validates it against the gate (one line, 1–240 code points, not
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 118
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-mang-printer-out node main.ts
cat /tmp/u-mang-printer-out/entry.txt
```
