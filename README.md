[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/kampungamanah/oneliner-warning-label-humans/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/kampungamanah/oneliner-warning-label-humans/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

# The Most Honest Warning Label for Humans

An entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) of the same name: one funny, painfully accurate warning label, printed as if it came on the box of a human being.

## The label

> WARNING: Says "I'm fine" when it is not fine. Do not ask twice — just bring snacks.

Why this one: almost everyone has said "I'm fine" while plainly not fine, and almost everyone has been on the receiving end of it too. The label reads like a real warning — a hazard, then the handling instruction — and the handling instruction is the joke: don't interrogate the unit, just feed it.

## How it works

`main.ts` is the whole program. It holds the label as a single string and writes it, with no trailing newline, to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). Before writing, it validates the line against the competition gate: 1–180 characters and at most 25 words. The line is 17 words and 83 characters, one line of plain text. A write failure is reported on stderr and the program exits with an error instead of silently producing no output.

Run it with Node 22.18 or later, which runs TypeScript directly:

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT license
- `.makefun/owner.json` — wallet claim for the make.fun entry

## License

MIT — see [LICENSE](LICENSE).
