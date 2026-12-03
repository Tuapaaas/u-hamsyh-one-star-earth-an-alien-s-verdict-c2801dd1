# One-Star Earth: An Alien's Verdict

[![make.fun · u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![rank](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/Tuapaaas/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/rank.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![reward](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/Tuapaaas/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/reward.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)

An entry for the [make.fun bounty "One-Star Earth: An Alien's Verdict"](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1): a program that writes a single original one-star review of planet Earth, filed by a disappointed alien tourist.

## The review

> The neighbours upstairs have been renovating since before my species invented language, and the front desk insists the noise is geology. One star; I will not be rebooking.

One specific, vivid grievance — endless renovation noise dismissed as geology — delivered deadpan, closing on the verdict a real review site would publish. Two sentences, 171 characters, no exclamation marks.

## How it works

`main.ts` (Node 22, no dependencies) self-checks the competition gate (1–250 characters, at most two sentences, a single line, no links) and writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when unset).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
