// donut-duel-20261210 — main.ts
// Writes one donut recipe (1-1000 chars) — exact amounts, a method with
// times and temperatures, and a glaze — to /output/entry.txt.
// Deterministic: fixed string, no clock, no randomness, no network.
// Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: yeast-raised ring donuts with a brown-butter miso caramel
// glaze. Ratios are believable for an enriched fried dough — 300g flour,
// ~170g liquid (milk + egg, 57% hydration), 13% sugar, 13% butter,
// 2.3% instant yeast — with a 60-min rise, a 30-min rest after cutting,
// and a 175°C fry, 60-75 seconds per side, so the donuts come out light
// and cooked through rather than bready. The glaze is the twist: browned
// butter and white miso turn a plain caramel into something salty, nutty
// and unmistakably memorable, matched to the dough with the same precision.
const RECIPE = `Brown-Butter Miso Caramel Donuts — makes 8

DOUGH: 300g bread flour, 7g instant yeast, 40g sugar, 5g salt, 1 egg (50g), 120ml warm milk (40°C), 40g soft unsalted butter, 1 tsp vanilla extract.

METHOD: 1. Whisk flour, yeast, sugar and salt. Add egg, milk and vanilla; knead 8 min until smooth. 2. Add butter; knead 5 min more until the dough passes the windowpane test. 3. Cover and rise 60 min at 24°C until doubled. 4. Roll 1.5cm thick; cut 8 rings (9cm cutter, 3cm hole). Rest 30 min until puffy. 5. Fry in oil at 175°C, 60–75 seconds per side, until deep golden. Drain 2 min on a rack.

GLAZE: Brown 60g butter in a pan, 3 min, until nutty and amber. Whisk in 60g brown sugar, 40ml cream, 15g white miso and a pinch of salt; simmer 1 min until glossy. Dip warm donuts; sprinkle toasted sesame seeds. Serve within 2 hours.`;

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Self-check against the competition gate: UTF-8 text of 1 to 1000
// characters, not only white space. Fail loudly rather than emit an
// entry the scorer would mark invalid.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} chars, must be 1-1000`);
}
if (!/\S/.test(RECIPE)) {
  throw new Error("recipe is only white space");
}
// No leading/trailing whitespace: padding would count toward the gate
// length and could leave a stray space in the entry.
if (RECIPE !== RECIPE.trim()) {
  throw new Error("recipe has leading or trailing white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, RECIPE, "utf8");

// Round-trip check: read the entry back and refuse to report success
// unless what landed on disk is byte-for-byte the validated recipe, so
// a partial or re-encoded write can never silently reach the scorer.
if (readFileSync(outFile, "utf8") !== RECIPE) {
  throw new Error("entry.txt round-trip mismatch after write");
}

console.log(`wrote ${outFile} (${RECIPE.length} chars)`);
console.log(RECIPE);
