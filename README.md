# One Pound, One Perfect Banana Cake

[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/c/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/Xyzar29/one-pound-banana-cake/rank.svg)](https://make.fun/c/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/Xyzar29/one-pound-banana-cake/reward.svg)](https://make.fun/c/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

Entry for the make.fun competition
[One Pound, One Perfect Banana Cake](https://make.fun/c/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5):
a classic banana cake built on one pound each of flour, butter, sugar,
eggs and very ripe bananas, written so a first-time baker can follow it
without guessing.

## What it does

`main.ts` writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(`/output/entry.txt` when the variable is unset). The text is 995
characters — inside the competition's 1–1000 character gate — and holds:

- every amount in pounds and grams (1 lb = 454 g each of flour, butter,
  sugar, eggs and very ripe bananas),
- six ordered steps with an oven temperature (175°C / 350°F), a pan
  (10-inch Bundt tin), timings and doneness signs,
- two variations (chocolate-walnut, brown-butter caramel) and three
  fail-proof tips (moist crumb, even rise, banana flavour that comes
  through).

## Run it

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"
```

Requires Node 22 or later. No dependencies, no network, no secrets.
