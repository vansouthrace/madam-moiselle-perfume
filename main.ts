import { mkdirSync, writeFileSync } from "node:fs";

// One short DIY recipe for an inspired-by Madam Moiselle recreation,
// built from the public note pyramid: citrus top, floral heart, warm base.
// Proportions use the classic 18/32/50 top/heart/base split of the 3ml oil
// phase in a 15ml EDP. Gate: 1-280 chars (a recipe, not one sentence).
const entry = "Madam Moiselle DIY 15ml: 3ml oils (top 18% citrus/blossom, heart 32% rose/jasmine/ylang/mimosa, base 50% patchouli/musk/vanilla/vetiver/tonka/opoponax) + 12ml alcohol. Rest 21 days, filter, patch-test, never on broken skin.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
