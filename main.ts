// One egg, one seriously upgraded breakfast, first entry.
// Sixteen candidates, chili crisp lace won.
// A single egg must carry the whole plate.
// Lacy edges give texture a boiled egg lacks.
// Chili crisp brings heat, crunch and aroma.
// Hot rice turns one egg into a real meal.
// Soy and sesame finish with savoury depth.
// Scallion greens keep it bright and fresh.
// Cucumber on the side cools the heat.
// Technique plus contrast is the upgrade story.
// Five minutes, one pan, no special shopping.
// Seriously upgraded is answered in kind.
// The yolk sauces the rice as it breaks.
// Breakfast, lunch or midnight, it holds up.
// Revision two: lacy chili-crisp edges kept central.
// Final check: one egg, full plate, clear technique.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Fry the egg in a spoonful of chili crisp until the edges turn lacy and crisp, slide it over hot rice with soy, sesame oil and scallion greens, and let the yolk sauce everything: crunchy, spicy, seriously upgraded.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
