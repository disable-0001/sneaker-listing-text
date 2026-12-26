# Sneaker listing text generator for Vinted, Wallapop and eBay

Type the facts of a pair and copy a title and a description. Open the page: [English](https://disable-0001.github.io/sneaker-listing-text/), [Deutsch](https://disable-0001.github.io/sneaker-listing-text/de/), [Français](https://disable-0001.github.io/sneaker-listing-text/fr/), [Español](https://disable-0001.github.io/sneaker-listing-text/es/), [Italiano](https://disable-0001.github.io/sneaker-listing-text/it/), [Nederlands](https://disable-0001.github.io/sneaker-listing-text/nl/), [Polski](https://disable-0001.github.io/sneaker-listing-text/pl/), [Português](https://disable-0001.github.io/sneaker-listing-text/pt/).

- **Eight languages for the text:** English, German, French, Spanish, Italian, Dutch, Polish and Portuguese.
- **Title length:** at most 100 characters for Vinted, 50 for Wallapop and 80 for eBay. If the title is too long, the colour leaves first and the style code second.
- **Only your facts:** the sentences are fixed. The page uses no AI, needs no account and sends nothing.

## Example

Title for Vinted: `Nike Dunk Low Retro white / black DD1391-100 EU 42.5`

```
Nike Dunk Low Retro
Style code: DD1391-100
Colour: white / black
Size: EU 42.5 / US 9 / UK 8 / 27 cm

Very good condition, worn a few times.
With the original box.
Defects: creases on the upper.

Write to me if you need more photos.
```

## Use it in your own code

`docs/listing.js` has no dependencies.

```js
import { listing } from "./docs/listing.js";
const pair = { brand: "Nike", model: "Dunk Low Retro", code: "DD1391-100", colour: "white", colour2: "black", eu: "42.5", cond: "veryGood", box: "box", defects: ["creases"], ship: 2 };
const { title, text } = listing(pair, "de", "vinted"); // language, then "vinted", "wallapop" or "ebay"
```

- Conditions: `new`, `newNoTags`, `veryGood`, `good`, `fair`. Box: `box`, `damaged`, `noBox`.
- Defects: `creases`, `sole`, `scuffs`, `stains`, `yellow`, `glue`, `insole`, `laces`.
- `node test.mjs` checks each language and each title limit. `node build.mjs` writes the pages.

A wrong or strange sentence in your language? Open an issue.

## Related pages

- [Vinted fee calculator](https://disable-0001.github.io/vinted-fee-calculator/): what the buyer pays and what you get
- [Inventory and profit spreadsheet for resellers](https://github.com/disable-0001/reseller-inventory-tracker)
- [Sell on Vinted with RestocksAIO](https://restock.gg/platforms/vinted) and [on Wallapop](https://restock.gg/platforms/wallapop)

[RestocksAIO](https://restock.gg/) made this repository. RestocksAIO is an app for resellers that lists stock on Vinted, Wallapop, eBay and other sites. It is not a partner of these sites.
