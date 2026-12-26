// node build.mjs: writes one page for each language and docs/sitemap.xml.
import { mkdirSync, writeFileSync } from "node:fs";
import { BOXES, COLOURS, CONDITIONS, DEFECTS, LANG, SITES, listing } from "./docs/listing.js";
const SITE = "https://disable-0001.github.io/sneaker-listing-text/", REPO = "https://github.com/disable-0001/sneaker-listing-text", R = "https://restock.gg/", P = "https://disable-0001.github.io/";
const T = {
  en: { dir: "", title: "Sneaker listing text generator for Vinted, Wallapop and eBay", h1: "Write the listing text for your sneakers",
    description: "Type the facts of your pair and copy a title and a description for Vinted, Wallapop or eBay in eight languages. Free, without AI and without an account.",
    short: "Type what you know about the pair. The page writes a title that fits the site and a description in the language of your buyer. It uses only your facts: it invents nothing, and nothing leaves your browser.",
    site: "Where do you sell?", out: "Language of the text", brand: "Brand", model: "Model", code: "Style code", colour: "Colour", colour2: "Second colour", eu: "EU size", us: "US size", uk: "UK size", cm: "Length in cm", cond: "Condition", box: "Box", ship: "Shipping", defects: "Defects that a buyer must know", note: "Your own sentence (not translated)", clean: "No defects that I know of", photos: "Offer more photos", none: "Do not say", tOut: "Title", dOut: "Description", copy: "Copy", copied: "Copied", len: "{a} of {b} characters",
    faqT: "Questions", faq: [["How long can the title be?", "This page keeps the title within 100 characters for Vinted, 50 for Wallapop and 80 for eBay, and the description within 2,000 for Vinted and 640 for Wallapop. If the title is too long, the colour leaves first and the style code second. Brand, model and size stay."], ["What belongs in a sneaker listing?", "Brand, model, style code, colour, size with its system, condition, box and each defect. The style code lets a buyer find the exact pair. A defect that you name before the sale cannot surprise the buyer after it."], ["Where do I find the style code?", "On the label of the shoe box and on the small label inside the shoe, often under the tongue. For Nike it looks like DD1391-100."], ["In which language should I write?", "In the language of the site where you list the pair. The page writes the same facts in eight languages, so you can use one pair on several sites."], ["Does the page use AI or keep my data?", "No. The sentences are fixed, and a small program puts your facts in. It runs in your browser and sends nothing."]],
    l: ["Vinted fee calculator: what does the buyer pay?", "Sell on Vinted with RestocksAIO", "Sell on Wallapop with RestocksAIO", "What does the label on the box mean?", "Convert the size between brands"], who: "Made by RestocksAIO, an app for resellers that lists stock on Vinted, Wallapop, eBay and other sites. RestocksAIO is not a partner of these sites." },
  de: { dir: "de/", title: "Anzeigentext für Sneaker: Vorlage für Vinted, Wallapop und eBay", h1: "Anzeigentext für deine Sneaker schreiben",
    description: "Angaben zum Paar eintragen und Titel und Beschreibung für Vinted, Wallapop oder eBay in acht Sprachen kopieren. Kostenlos, ohne KI und ohne Konto.",
    short: "Trage ein, was du über das Paar weißt. Die Seite schreibt einen Titel, der zur Plattform passt, und eine Beschreibung in der Sprache deiner Käufer. Sie nutzt nur deine Angaben: Nichts wird erfunden, und nichts verlässt deinen Browser.",
    site: "Wo verkaufst du?", out: "Sprache des Textes", brand: "Marke", model: "Modell", code: "Style-Code", colour: "Farbe", colour2: "Zweite Farbe", eu: "EU-Größe", us: "US-Größe", uk: "UK-Größe", cm: "Länge in cm", cond: "Zustand", box: "Karton", ship: "Versand", defects: "Mängel, die ein Käufer kennen muss", note: "Eigener Satz (wird nicht übersetzt)", clean: "Keine Mängel bekannt", photos: "Weitere Fotos anbieten", none: "Nicht angeben", tOut: "Titel", dOut: "Beschreibung", copy: "Kopieren", copied: "Kopiert", len: "{a} von {b} Zeichen",
    faqT: "Fragen", faq: [["Wie lang darf der Titel sein?", "Diese Seite hält den Titel bei höchstens 100 Zeichen für Vinted, 50 für Wallapop und 80 für eBay, die Beschreibung bei 2.000 für Vinted und 640 für Wallapop. Ist der Titel zu lang, fällt zuerst die Farbe weg, dann der Style-Code. Marke, Modell und Größe bleiben."], ["Was gehört in eine Sneaker-Anzeige?", "Marke, Modell, Style-Code, Farbe, Größe mit Größensystem, Zustand, Karton und jeder Mangel. Mit dem Style-Code findet der Käufer genau dieses Paar. Ein Mangel, den du vorher nennst, überrascht nach dem Kauf niemanden."], ["Wo steht der Style-Code?", "Auf dem Etikett des Schuhkartons und auf dem kleinen Etikett im Schuh, oft unter der Zunge. Bei Nike sieht er so aus: DD1391-100."], ["In welcher Sprache soll ich schreiben?", "In der Sprache der Seite, auf der du das Paar einstellst. Die Seite schreibt dieselben Angaben in acht Sprachen, so passt ein Paar auf mehrere Plattformen."], ["Nutzt die Seite KI oder speichert sie Daten?", "Nein. Die Sätze stehen fest, und ein kleines Programm setzt deine Angaben ein. Es läuft in deinem Browser und sendet nichts."]],
    l: ["Vinted-Gebührenrechner: Was zahlt der Käufer?", "Auf Vinted verkaufen mit RestocksAIO", "Auf Wallapop verkaufen mit RestocksAIO", "Was bedeutet das Etikett auf dem Karton?", "Größe zwischen Marken umrechnen"], who: "Von RestocksAIO, einer App für Wiederverkäufer, die Ware auf Vinted, Wallapop, eBay und weiteren Seiten einstellt. RestocksAIO ist kein Partner dieser Seiten." },
  fr: { dir: "fr/", title: "Texte d’annonce pour sneakers : modèle pour Vinted, Wallapop et eBay", h1: "Écrivez l’annonce de vos sneakers",
    description: "Saisissez les informations de la paire et copiez un titre et une description pour Vinted, Wallapop ou eBay en huit langues. Gratuit, sans IA et sans compte.",
    short: "Saisissez ce que vous savez de la paire. La page écrit un titre adapté au site et une description dans la langue de l’acheteur. Elle utilise seulement vos informations : rien n’est inventé et rien ne quitte votre navigateur.",
    site: "Où vendez-vous ?", out: "Langue du texte", brand: "Marque", model: "Modèle", code: "Référence", colour: "Couleur", colour2: "Deuxième couleur", eu: "Pointure EU", us: "Pointure US", uk: "Pointure UK", cm: "Longueur en cm", cond: "État", box: "Boîte", ship: "Envoi", defects: "Défauts que l’acheteur doit connaître", note: "Votre phrase (non traduite)", clean: "Aucun défaut connu", photos: "Proposer d’autres photos", none: "Ne pas indiquer", tOut: "Titre", dOut: "Description", copy: "Copier", copied: "Copié", len: "{a} caractères sur {b}",
    faqT: "Questions", faq: [["Quelle longueur pour le titre ?", "Cette page limite le titre à 100 caractères pour Vinted, 50 pour Wallapop et 80 pour eBay, et la description à 2 000 pour Vinted et 640 pour Wallapop. Si le titre est trop long, la couleur part en premier, puis la référence. La marque, le modèle et la pointure restent."], ["Que mettre dans une annonce de sneakers ?", "La marque, le modèle, la référence, la couleur, la pointure avec son système, l’état, la boîte et chaque défaut. La référence permet à l’acheteur de trouver la paire exacte. Un défaut annoncé avant la vente ne surprend personne après."], ["Où se trouve la référence ?", "Sur l’étiquette de la boîte et sur la petite étiquette dans la chaussure, souvent sous la languette. Chez Nike, elle ressemble à DD1391-100."], ["Dans quelle langue écrire ?", "Dans la langue du site où vous mettez la paire en vente. La page écrit les mêmes informations en huit langues : une même paire peut servir sur plusieurs sites."], ["La page utilise-t-elle l’IA ou garde-t-elle mes données ?", "Non. Les phrases sont fixes et un petit programme y place vos informations. Il fonctionne dans votre navigateur et n’envoie rien."]],
    l: ["Calculateur de frais Vinted : combien paie l’acheteur ?", "Vendre sur Vinted avec RestocksAIO", "Vendre sur Wallapop avec RestocksAIO", "Que veut dire l’étiquette de la boîte ?", "Convertir la pointure entre marques"], who: "Créé par RestocksAIO, une application pour revendeurs qui publie le stock sur Vinted, Wallapop, eBay et d’autres sites. RestocksAIO n’est pas partenaire de ces sites." },
  es: { dir: "es/", title: "Texto para vender zapatillas en Vinted, Wallapop y eBay: plantilla", h1: "Escribe el anuncio de tus zapatillas",
    description: "Escribe los datos del par y copia un título y una descripción para Vinted, Wallapop o eBay en ocho idiomas. Gratis, sin IA y sin cuenta.",
    short: "Escribe lo que sabes del par. La página crea un título que cabe en la web y una descripción en el idioma de tu comprador. Usa solo tus datos: no inventa nada y nada sale de tu navegador.",
    site: "¿Dónde vendes?", out: "Idioma del texto", brand: "Marca", model: "Modelo", code: "Referencia", colour: "Color", colour2: "Segundo color", eu: "Talla EU", us: "Talla US", uk: "Talla UK", cm: "Longitud en cm", cond: "Estado", box: "Caja", ship: "Envío", defects: "Defectos que el comprador debe conocer", note: "Tu propia frase (no se traduce)", clean: "Sin defectos conocidos", photos: "Ofrecer más fotos", none: "No indicar", tOut: "Título", dOut: "Descripción", copy: "Copiar", copied: "Copiado", len: "{a} de {b} caracteres",
    faqT: "Preguntas", faq: [["¿Qué longitud puede tener el título?", "Esta página deja el título en un máximo de 100 caracteres para Vinted, 50 para Wallapop y 80 para eBay, y la descripción en 2.000 para Vinted y 640 para Wallapop. Si el título es demasiado largo, primero sale el color y después la referencia. La marca, el modelo y la talla se quedan."], ["¿Qué debe llevar un anuncio de zapatillas?", "Marca, modelo, referencia, color, talla con su sistema, estado, caja y cada defecto. Con la referencia, el comprador encuentra el par exacto. Un defecto que cuentas antes de la venta no sorprende a nadie después."], ["¿Dónde está la referencia?", "En la etiqueta de la caja y en la etiqueta pequeña de dentro de la zapatilla, a menudo bajo la lengüeta. En Nike tiene esta forma: DD1391-100."], ["¿En qué idioma escribo?", "En el idioma de la web donde publicas el par. La página escribe los mismos datos en ocho idiomas, así puedes usar un par en varias webs."], ["¿La página usa IA o guarda mis datos?", "No. Las frases son fijas y un programa pequeño coloca tus datos. Funciona en tu navegador y no envía nada."]],
    l: ["Calculadora de comisiones de Vinted: ¿cuánto paga el comprador?", "Vender en Vinted con RestocksAIO", "Vender en Wallapop con RestocksAIO", "¿Qué significa la etiqueta de la caja?", "Convertir la talla entre marcas"], who: "Hecho por RestocksAIO, una app para revendedores que publica el stock en Vinted, Wallapop, eBay y otras webs. RestocksAIO no es socio de estas webs." },
  it: { dir: "it/", title: "Testo per vendere sneakers su Vinted, Wallapop ed eBay: modello", h1: "Scrivi l’annuncio delle tue sneakers",
    description: "Inserisci i dati del paio e copia un titolo e una descrizione per Vinted, Wallapop o eBay in otto lingue. Gratis, senza IA e senza account.",
    short: "Inserisci quello che sai del paio. La pagina scrive un titolo adatto al sito e una descrizione nella lingua di chi compra. Usa solo i tuoi dati: non inventa nulla e nulla esce dal tuo browser.",
    site: "Dove vendi?", out: "Lingua del testo", brand: "Marca", model: "Modello", code: "Codice modello", colour: "Colore", colour2: "Secondo colore", eu: "Taglia EU", us: "Taglia US", uk: "Taglia UK", cm: "Lunghezza in cm", cond: "Condizioni", box: "Scatola", ship: "Spedizione", defects: "Difetti che l’acquirente deve conoscere", note: "Una tua frase (non viene tradotta)", clean: "Nessun difetto noto", photos: "Offri altre foto", none: "Non indicare", tOut: "Titolo", dOut: "Descrizione", copy: "Copia", copied: "Copiato", len: "{a} caratteri su {b}",
    faqT: "Domande", faq: [["Quanto può essere lungo il titolo?", "Questa pagina tiene il titolo entro 100 caratteri per Vinted, 50 per Wallapop e 80 per eBay, e la descrizione entro 2.000 per Vinted e 640 per Wallapop. Se il titolo è troppo lungo, esce prima il colore e poi il codice modello. Marca, modello e taglia restano."], ["Che cosa va scritto in un annuncio di sneakers?", "Marca, modello, codice modello, colore, taglia con il suo sistema, condizioni, scatola e ogni difetto. Con il codice modello chi compra trova il paio esatto. Un difetto dichiarato prima della vendita non sorprende nessuno dopo."], ["Dove trovo il codice modello?", "Sull’etichetta della scatola e sulla piccola etichetta dentro la scarpa, spesso sotto la linguetta. Per Nike ha questa forma: DD1391-100."], ["In quale lingua devo scrivere?", "Nella lingua del sito dove pubblichi il paio. La pagina scrive gli stessi dati in otto lingue, così puoi usare un paio su più siti."], ["La pagina usa l’IA o conserva i miei dati?", "No. Le frasi sono fisse e un piccolo programma inserisce i tuoi dati. Funziona nel tuo browser e non invia nulla."]],
    l: ["Calcolatore delle commissioni Vinted: quanto paga chi compra?", "Vendere su Vinted con RestocksAIO", "Vendere su Wallapop con RestocksAIO", "Che cosa significa l’etichetta sulla scatola?", "Convertire la taglia tra marche"], who: "Creato da RestocksAIO, un’app per rivenditori che pubblica il magazzino su Vinted, Wallapop, eBay e altri siti. RestocksAIO non è partner di questi siti." },
};
const NAMES = { vinted: "Vinted", wallapop: "Wallapop", ebay: "eBay" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
for (const t of Object.values(T)) for (const s of Object.values(SITES).slice(0, 2)) if (!t.faq[0][1].includes(String(s.title)) || !t.faq[0][1].replace(/[.,\s]/g, "").includes(String(s.text))) throw new Error("limit in " + t.title);
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
const start = { brand: "Nike", model: "Dunk Low Retro", code: "DD1391-100", colour: "white", colour2: "black", eu: "42.5", us: "9", uk: "8", cm: "27", cond: "veryGood", box: "box", ship: 0, defects: ["creases"], photos: true };
for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "", w = LANG[l], local = `${R}${l === "en" ? "" : l + "/"}`, cap = (s) => s[0].toUpperCase() + s.slice(1);
  const opts = (o, on, none) => (none ? `<option value="">${esc(t.none)}</option>` : "") + Object.entries(o).map(([k, v]) => `<option value="${k}"${k === on ? " selected" : ""}>${esc(v)}</option>`).join("");
  const field = (k, extra = "") => `<label>${esc(t[k])}<input name="${k}" value="${esc(start[k] ?? "")}"${extra}></label>`, select = (k, o, none = 1) => `<label>${esc(t[k])}<select name="${k}">${opts(o, start[k] || "", none)}</select></label>`;
  const colours = Object.fromEntries(COLOURS.map((c) => [c, cap(w.colours[c])])), ships = Object.fromEntries([1, 2, 3, 5].map((n) => [n, w.l.ship[Math.min(n, 2)].replace("{n}", n)]));
  const box = (name, value, label, on) => `<label class="tick"><input type="checkbox" name="${name}"${value ? ` value="${value}"` : ""}${on ? " checked" : ""}> ${esc(cap(label))}</label>`;
  const ld = [{ "@context": "https://schema.org", "@type": "WebApplication", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, creator: { "@type": "Organization", name: "RestocksAIO", url: R } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  const first = listing(start, l, "vinted"), other = l === "it" ? "" : t.dir;
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<style>fieldset{grid-column:1/-1;border:0;padding:0;margin:0}legend{font-weight:600;font-size:.95rem;padding:0;margin-bottom:.35rem}.tick{display:flex;gap:.6rem;align-items:center;font-weight:400;padding:.3rem 0}.tick input{width:1.25rem;height:1.25rem;flex:none}.ticks{display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:0 1rem}#text{height:19rem}.out{display:grid;grid-template-columns:1fr auto;gap:.35rem 1rem;align-items:end;margin:1.5rem 0 0}.out label{grid-column:1}.out button{grid-column:2;padding:.45rem 1rem}.out input,.out textarea,.out .note{grid-column:1/-1}.out .note{margin:0}</style>
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${LANG[k].name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${LANG[k].name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false">
<label>${esc(t.site)}<select name="site">${opts(NAMES, "vinted")}</select></label>
<label>${esc(t.out)}<select name="lang">${opts(Object.fromEntries(Object.entries(LANG).map(([k, x]) => [k, x.name])), l)}</select></label>
${field("brand")}
${field("model")}
${field("code")}
${field("eu")}
${field("us")}
${field("uk")}
${field("cm")}
${select("colour", colours)}
${select("colour2", colours)}
${select("cond", w.cond)}
${select("box", w.box)}
${select("ship", ships)}
<fieldset><legend>${esc(t.defects)}</legend><div class="ticks">${DEFECTS.map((d) => box("defects", d, w.defects[d], start.defects.includes(d))).join("")}${box("clean", "", t.clean)}</div></fieldset>
<label class="wide">${esc(t.note)}<input name="note" value=""></label>
<fieldset>${box("photos", "", t.photos, 1)}</fieldset>
</form>
<div class="out"><label for="title">${esc(t.tOut)}</label><button type="button" data-for="title">${esc(t.copy)}</button><input id="title" readonly value="${esc(first.title)}"><p class="note" id="n1"></p></div>
<div class="out"><label for="text">${esc(t.dOut)}</label><button type="button" data-for="text">${esc(t.copy)}</button><textarea id="text" readonly>${esc(first.text)}</textarea><p class="note" id="n2" aria-live="polite"></p></div>
<h2>${esc(t.faqT)}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul><li><a href="${P}vinted-fee-calculator/${t.dir}">${esc(t.l[0])}</a></li><li><a href="${local}platforms/vinted">${esc(t.l[1])}</a></li><li><a href="${local}platforms/wallapop">${esc(t.l[2])}</a></li><li><a href="${P}sneaker-box-label-reader/${other}">${esc(t.l[3])}</a></li><li><a href="${P}sneaker-size-charts/${other}">${esc(t.l[4])}</a></li></ul>
</main>
<footer><p>${esc(t.who).replace("RestocksAIO", `<a href="${l === "en" ? R : R + l}">RestocksAIO</a>`)} <a href="${REPO}">GitHub</a></p></footer>
<script type="module">
import { listing } from "${up || "./"}listing.js";
const f = document.getElementById("f"), $ = (id) => document.getElementById(id), w = ${json({ len: t.len, copy: t.copy, copied: t.copied })};
function show() {
  const d = Object.fromEntries(new FormData(f)); d.defects = new FormData(f).getAll("defects"); d.photos = f.photos.checked; d.clean = f.clean.checked;
  const x = listing(d, d.lang, d.site), len = (a, b) => w.len.replace("{a}", a).replace("{b}", b);
  $("title").value = x.title; $("text").value = x.text; $("title").lang = $("text").lang = d.lang;
  $("n1").textContent = len(x.title.length, x.titleMax); $("n2").textContent = len(x.text.length, x.textMax);
}
f.addEventListener("input", show); show();
for (const b of document.querySelectorAll("[data-for]")) b.addEventListener("click", async () => { const e = $(b.dataset.for); e.select(); await navigator.clipboard.writeText(e.value); b.textContent = w.copied; setTimeout(() => (b.textContent = w.copy), 1500); });
</script>
</body>
</html>
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log("ok", Object.values(T).map((t) => [t.title.length, t.description.length].join("/")).join(" "));
