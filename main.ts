// One Pound, One Perfect Banana Cake — make.fun program entry.
// Writes the finished recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the grader mounts its output directory there; /output when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE-POUND BANANA CAKE

1 lb (454 g) each: flour, butter, sugar, eggs (~9), very ripe bananas, mashed. Plus 2 tsp baking powder, 1 tsp bicarb, 1 tsp salt, 2 tsp vanilla.

1. Oven 175°C (350°F); butter and flour a 10-inch Bundt tin.
2. Beat butter and sugar 4 min till pale, fluffy.
3. Beat in eggs one by one, then vanilla and banana.
4. Fold in flour, baking powder, bicarb, salt in 2 goes; stop at no dry streaks.
5. Bake 60–70 min: skewer clean, top springs back.
6. Cool 15 min in tin, turn out.

Warm: caramelised-banana aroma, golden, damp, tender crumb, buttery edges.

VARIATIONS: (1) Chocolate-walnut: fold in 150 g choc chips and 100 g toasted walnuts. (2) Brown-butter caramel: brown the butter first, swap half the sugar for brown, drizzle caramel.

TIPS: (1) Moist crumb: black-speckled bananas; stop once flour is in. (2) Even rise: room-temperature ingredients, middle shelf, don't open before 45 min. (3) Banana flavour: riper is stronger; top with a sliced banana to caramelise.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The competition gate accepts 1–1000 characters of UTF-8 text; refuse
// to write anything outside it rather than submit an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry is ${RECIPE.length} characters, outside the 1–1000 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
