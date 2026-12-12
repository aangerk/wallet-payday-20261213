# Your Wallet the Day After Payday: One Honest Line

[![make.fun · u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/aangerk/wallet-payday-20261213/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/aangerk/wallet-payday-20261213/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

The honest thing a wallet would say the day after payday, in one line of at
most 200 characters. See the bounty:
https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22

## The entry (184 characters)

> One day after payday, your wallet here: I'm down to $4.17 — rent took $950, Steam took $59 for games you'll never play, and that wedding envelope was $200, not the $50 you pinky-swore.

## Why this line

- **Wallet voice, first person:** it introduces itself — "your wallet here" —
  then reports the balance like a shop closing early: down to $4.17, one day
  after being paid.
- **Three exact drains, named:** $950 rent, a $59 Steam sale for games that
  will never be played, and a $200 wedding envelope. Every charge has a
  number and a culprit, as the brief asks.
- **The broken promise:** the envelope was supposed to be $50 — "pinky-swore" —
  so the wallet is not just broke, it was misled by its own owner. That
  betrayal is the joke's sting.
- **No generic broke line:** nothing about being poor in the abstract; it is
  this payday, this rent, this sale, and this cousin's wedding.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is 1–200 characters.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 184 characters (186 bytes UTF-8), inside the 1–200
  character gate, with no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
