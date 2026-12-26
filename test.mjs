import assert from "node:assert/strict";
import { BOXES, COLOURS, CONDITIONS, DEFECTS, LANG, SITES, listing } from "./docs/listing.js";
for (const [l, w] of Object.entries(LANG)) for (const [set, keys] of [[w.colours, COLOURS], [w.cond, CONDITIONS], [w.box, BOXES], [w.defects, DEFECTS]]) { assert.deepEqual(Object.keys(set), keys, l); assert(keys.every((k) => set[k]), l); }
const d = { brand: "Nike", model: "Dunk Low Retro", code: "dd1391-100", colour: "white", colour2: "black", eu: "42.5", us: "9", uk: "8", cm: "27", cond: "veryGood", box: "noBox", defects: ["creases"], ship: 2, photos: true };
assert.equal(listing(d, "en", "vinted").title, "Nike Dunk Low Retro white / black DD1391-100 EU 42.5");
assert.equal(listing(d, "en", "wallapop").title, "Nike Dunk Low Retro DD1391-100 EU 42.5");
assert.match(listing(d, "de", "ebay").text, /Größe: EU 42.5 \/ US 9 \/ UK 8 \/ 27 cm[\s\S]*Mängel: Falten im Obermaterial\.[\s\S]*innerhalb von 2 Werktagen/);
for (const l of Object.keys(LANG)) for (const s of Object.keys(SITES)) {
  const x = listing({ ...d, model: "Air Jordan 1 Retro High OG Very Long Name Of A Special Collaboration Release With Friends And Family Only 2026" }, l, s);
  assert(x.title.length <= SITES[s].title && x.title.endsWith("EU 42.5"), x.title); assert(!x.tooLong);
}
assert.equal(listing({}, "en", "vinted").title + listing({}, "en", "vinted").text, ""); // nothing that the seller did not say
assert.equal(listing({ clean: true }, "en", "ebay").text, "No defects that I know of.");
console.log("ok");
