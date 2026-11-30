// Donut Duel: The 1 kg High-Protein Recipe
// Writes the complete donut recipe for 1 kg high-protein flour to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN DONUT — pillowy, golden, never greasy.

INGREDIENTS: 1 kg bread flour (12-13% protein), 11 g instant yeast, 150 g sugar, 12 g salt, 4 eggs (~200 g), 480 ml warm milk (38C), 100 g soft butter, 2 tsp vanilla, oil for frying.

MIX: Whisk dry ingredients. Add eggs, milk, vanilla; mix to a shaggy dough. Rest 15 min — this autolyse tames strong gluten. Knead 10 min; knead in butter 5 min more, to windowpane.

PROOF: Cover, rise 60-75 min at 26C until doubled. Roll to 1.5 cm, cut 8 cm rings, rest 30-40 min until puffy and light.

FRY: Oil at 175C, 60-75 sec per side, deep golden. Drain on a rack.

TOPPINGS: (1) Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla. (2) Cinnamon sugar: 150 g sugar + 2 tsp cinnamon, tossed warm.

TIPS: (1) Hold oil at 175C — cooler soaks in grease, hotter burns outside, raw inside. (2) Don't over-proof: a dent that springs back slowly means fry now. (3) Fry in small batches; let the oil climb back to 175C between batches.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${join(outDir, "entry.txt")}`);
