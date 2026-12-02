# Name the Final Boss

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Rezzrizz25/makefun-name-final-boss/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Rezzrizz25/makefun-name-final-boss/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

Entry for [Name the Final Boss](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d) on make.fun — one original name for a video game's final boss: "Threnody Prime". A threnody is a funeral song, and Prime is the apex — the last thing the world hears.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the name to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–60 chars, non-blank, single line, 1–3 words), writes the name with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
