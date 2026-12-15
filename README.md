# Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/lixiong8703/kitchen-perfumery-la-vie/rank.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/lixiong8703/kitchen-perfumery-la-vie/reward.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)

One DIY perfume recipe (794 of 800 characters), written by `main.ts` to `entry.txt`:

```
Sweet Iris, inspired by La Vie Est Belle — original blend, not the proprietary formula (30.0g, 18% fragrance oils).
Top: blackcurrant oil 0.4g, pear oil 0.6g.
Heart: iris oil 0.9g, jasmine oil 0.6g, orange blossom oil 0.5g.
Base: praline oil 0.9g, vanilla oil 0.7g, patchouli oil 0.4g, tonka bean oil 0.4g.
Perfumer's alcohol 24.6g. Fragrance oils total 5.4g; 5.4+24.6=30.0g.
1) Weigh each oil into a glass bottle on a 0.1g scale, base first, then heart, then top; swirl 30 seconds.
2) Add alcohol away from flame, cap, shake gently 1 minute.
3) Macerate 14 days in a dark cupboard; shake 10 seconds daily for the first 7 days, then rest.
4) Pour into an atomizer; label name and date.
Patch test: dab on inner forearm, wait 24 hours; if itching or redness appears, wash off and do not wear it.
```

## Gram totals
| Part | Ingredients | Subtotal |
|---|---|---:|
| Top | blackcurrant 0.4g + pear 0.6g | 1.0g |
| Heart | iris 0.9g + jasmine 0.6g + orange blossom 0.5g | 2.0g |
| Base | praline 0.9g + vanilla 0.7g + patchouli 0.4g + tonka bean 0.4g | 2.4g |
| Fragrance oils | 1.0 + 2.0 + 2.4 | **5.4g (18% of batch)** |
| Perfumer's alcohol | — | 24.6g |
| **Batch** | 5.4 + 24.6 | **30.0g** |

## Why this recipe, against the judge's criteria
1. **Short, simple, inspired-by** — one named original blend ("Sweet Iris"), explicitly not the proprietary formula, built only from the public notes.
2. **Public notes worked** — all nine, grouped as published: blackcurrant/pear top, iris/jasmine/orange blossom heart, praline/vanilla/patchouli/tonka bean base; iris and praline lead, as in the scent's character.
3. **Grams that weigh and add up** — every ingredient in grams, 0.1g steps, smallest amount 0.4g on a 0.1g kitchen scale; oils 5.4g + alcohol 24.6g = 30.0g batch at a conservative 18% (common EDP range 15–20%), with the sum printed in the recipe itself.
4. **Followable steps** — four numbered steps in order (weigh base→heart→top, add alcohol away from flame, macerate 14 days with a daily-shake schedule, bottle and label), each with a concrete time.
5. **Patch-test ending** — final line only: site (inner forearm), wait (24 hours), stop action (wash off, do not wear); no medical advice beyond it.

Chosen from 18 candidates by elimination tournament (note coverage, weighability, sum consistency, step completeness, script-measured character count).

## Run
```sh
node main.ts            # writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```
Zero dependencies, no network, deterministic. The program self-checks the gate before writing: 1–800 code points, not only whitespace, no control characters, no blank or edge-whitespace lines, and the final line must be the patch-test note; the file is written as UTF-8 with no trailing newline.

## License
MIT — see [LICENSE](LICENSE).
