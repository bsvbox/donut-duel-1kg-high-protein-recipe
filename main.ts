import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One complete donut recipe for 1 kg of high-protein flour.
// Deterministic: no input, no network, no randomness, no clock.
// Writes exactly one UTF-8 text (964 characters) to /output/entry.txt. No input, no network, no clock.
const RECIPE: string = `1 KG HIGH-PROTEIN DONUTS (24 pcs)

Dough: 1 kg high-protein flour, 11 g instant yeast, 120 g sugar, 2 eggs (100 g), 450 ml warm milk, 80 g butter, 15 g salt.

Mix flour, yeast, sugar, salt. Add eggs, milk; knead 10-12 min until smooth and elastic. Work in butter; knead 5 min more to windowpane.

Proof 1: cover, rest 60-90 min until doubled. Punch down, roll 1.5 cm, cut rings.

Proof 2: rest 30-45 min until puffy. Poke: springs back slowly = ready to fry.

Fry at 170-175 C, 60-90 sec per side, until deep golden. Drain on a wire rack.

Glaze 1 - Classic sugar: 200 g icing sugar + 3 tbsp milk + vanilla; dip warm donuts.
Glaze 2 - Chocolate nut: 150 g dark chocolate + 1 tbsp oil, melted; dip, add crushed peanuts.

Anti-fail tips: 1) Use a thermometer: below 165 C donuts soak oil; above 180 C they burn outside, raw inside. 2) Never add flour to sticky dough; knead on until gluten forms. 3) Do not over-proof rise 2: a poke that collapses means fry at once.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of /output; never remove the folder itself.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
