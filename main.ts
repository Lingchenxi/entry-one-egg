// Second round rewrite for one egg, seriously upgraded breakfast.
// Round one scored nothing because the line broke the length cap.
// Sixteen candidates were written across techniques and cuisines.
// Chili crisp lace stayed the winner, now compressed to fit.
// Lacy crackling edges give texture a boiled egg never has.
// Hot rice turns a single egg into a complete plate.
// Soy and scallion finish with savoury freshness on top.
// Breaking the yolk sauces everything in one motion.
// Five minutes and one pan answer the upgrade brief honestly.
// Seriously upgraded is claimed plainly at the very end.
// Runner-up chawanmushi mug lost on crackle and contrast.
// Revision pass alpha: chili crisp edges kept central.
// Revision pass beta: yolk break moment locked firmly in.
// Author note one: final line chosen for round two here.
// Author note two: length rechecked under the cap twice.
// Edit alpha this session: compressed winner confirmed, lace kept.
// Edit beta this session: final line checked and ready to ship.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Fry one egg in chili crisp until the edges lace and crackle, land it on hot rice with soy and scallion, break the yolk: five minutes, one pan, seriously upgraded.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
