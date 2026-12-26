// Title and description for a pair of sneakers from facts that the seller types. No AI and no network.
export const SITES = { vinted: { title: 100, text: 2000 }, wallapop: { title: 50, text: 640 }, ebay: { title: 80, text: 4000 } };
export const COLOURS = ["black", "white", "grey", "red", "blue", "navy", "green", "yellow", "orange", "pink", "purple", "brown", "beige", "gold", "silver", "multi"];
export const CONDITIONS = ["new", "newNoTags", "veryGood", "good", "fair"], BOXES = ["box", "damaged", "noBox"];
export const DEFECTS = ["creases", "sole", "scuffs", "stains", "yellow", "glue", "insole", "laces"];
const words = (keys, list) => Object.fromEntries(keys.map((k, i) => [k, list[i]]));
const lang = (name, colours, cond, box, defects, l) => ({ name, colours: words(COLOURS, colours), cond: words(CONDITIONS, cond), box: words(BOXES, box), defects: words(DEFECTS, defects), l });
export const LANG = {
  en: lang("English", ["black", "white", "grey", "red", "blue", "navy", "green", "yellow", "orange", "pink", "purple", "brown", "beige", "gold", "silver", "multicolour"],
    ["New, never worn.", "New, without tags.", "Very good condition, worn a few times.", "Good condition, with normal signs of wear.", "Used condition, with clear signs of wear."],
    ["With the original box.", "With the original box, the box is damaged.", "Without the original box."],
    ["creases on the upper", "worn sole", "scuffs or scratches", "stains", "yellowed sole", "loose glue", "insoles missing", "laces replaced"],
    { code: "Style code", colour: "Colour", size: "Size", defects: "Defects", none: "No defects that I know of.", ship: ["", "I ship within 1 working day.", "I ship within {n} working days."], photos: "Write to me if you need more photos." }),
  de: lang("Deutsch", ["schwarz", "weiß", "grau", "rot", "blau", "dunkelblau", "grün", "gelb", "orange", "rosa", "lila", "braun", "beige", "gold", "silber", "mehrfarbig"],
    ["Neu, nie getragen.", "Neu, ohne Etikett.", "Sehr guter Zustand, wenige Male getragen.", "Guter Zustand mit normalen Gebrauchsspuren.", "Gebraucht mit deutlichen Gebrauchsspuren."],
    ["Mit Originalkarton.", "Mit Originalkarton, der Karton ist beschädigt.", "Ohne Originalkarton."],
    ["Falten im Obermaterial", "abgelaufene Sohle", "Schrammen oder Kratzer", "Flecken", "vergilbte Sohle", "gelöste Klebestellen", "Einlegesohlen fehlen", "Schnürsenkel ersetzt"],
    { code: "Style-Code", colour: "Farbe", size: "Größe", defects: "Mängel", none: "Keine Mängel bekannt.", ship: ["", "Versand innerhalb von 1 Werktag.", "Versand innerhalb von {n} Werktagen."], photos: "Weitere Fotos schicke ich gerne auf Anfrage." }),
  fr: lang("Français", ["noir", "blanc", "gris", "rouge", "bleu", "bleu marine", "vert", "jaune", "orange", "rose", "violet", "marron", "beige", "doré", "argenté", "multicolore"],
    ["Neuves, jamais portées.", "Neuves, sans étiquette.", "Très bon état, portées quelques fois.", "Bon état, avec des traces d’usure normales.", "État correct, avec des traces d’usure visibles."],
    ["Avec la boîte d’origine.", "Avec la boîte d’origine, la boîte est abîmée.", "Sans la boîte d’origine."],
    ["plis sur le dessus", "semelle usée", "éraflures ou rayures", "taches", "semelle jaunie", "colle qui se détache", "semelles intérieures manquantes", "lacets remplacés"],
    { code: "Référence", colour: "Couleur", size: "Pointure", defects: "Défauts", none: "Aucun défaut connu.", ship: ["", "Envoi sous 1 jour ouvré.", "Envoi sous {n} jours ouvrés."], photos: "Écrivez-moi si vous voulez d’autres photos." }),
  es: lang("Español", ["negro", "blanco", "gris", "rojo", "azul", "azul marino", "verde", "amarillo", "naranja", "rosa", "morado", "marrón", "beige", "dorado", "plateado", "multicolor"],
    ["Nuevas, sin usar.", "Nuevas, sin etiqueta.", "Muy buen estado, usadas pocas veces.", "Buen estado, con señales de uso normales.", "Usadas, con señales de uso claras."],
    ["Con la caja original.", "Con la caja original, la caja está dañada.", "Sin la caja original."],
    ["arrugas en la parte superior", "suela gastada", "rozaduras o arañazos", "manchas", "suela amarillenta", "pegamento despegado", "faltan las plantillas", "cordones cambiados"],
    { code: "Referencia", colour: "Color", size: "Talla", defects: "Defectos", none: "Sin defectos conocidos.", ship: ["", "Envío en 1 día laborable.", "Envío en {n} días laborables."], photos: "Escríbeme si quieres más fotos." }),
  it: lang("Italiano", ["nero", "bianco", "grigio", "rosso", "blu", "blu navy", "verde", "giallo", "arancione", "rosa", "viola", "marrone", "beige", "oro", "argento", "multicolore"],
    ["Nuove, mai indossate.", "Nuove, senza cartellino.", "Ottime condizioni, indossate poche volte.", "Buone condizioni, con normali segni di usura.", "Usate, con evidenti segni di usura."],
    ["Con scatola originale.", "Con scatola originale, la scatola è danneggiata.", "Senza scatola originale."],
    ["pieghe sulla tomaia", "suola consumata", "graffi o segni", "macchie", "suola ingiallita", "colla staccata", "solette mancanti", "lacci sostituiti"],
    { code: "Codice modello", colour: "Colore", size: "Taglia", defects: "Difetti", none: "Nessun difetto noto.", ship: ["", "Spedisco entro 1 giorno lavorativo.", "Spedisco entro {n} giorni lavorativi."], photos: "Scrivimi se vuoi altre foto." }),
  nl: lang("Nederlands", ["zwart", "wit", "grijs", "rood", "blauw", "donkerblauw", "groen", "geel", "oranje", "roze", "paars", "bruin", "beige", "goud", "zilver", "meerkleurig"],
    ["Nieuw, nooit gedragen.", "Nieuw, zonder label.", "Zeer goede staat, een paar keer gedragen.", "Goede staat, met normale gebruikssporen.", "Gebruikt, met duidelijke gebruikssporen."],
    ["Met originele doos.", "Met originele doos, de doos is beschadigd.", "Zonder originele doos."],
    ["vouwen in het bovenwerk", "versleten zool", "krassen of schaafplekken", "vlekken", "vergeelde zool", "losse lijm", "binnenzolen ontbreken", "veters vervangen"],
    { code: "Stijlcode", colour: "Kleur", size: "Maat", defects: "Gebreken", none: "Geen gebreken bekend.", ship: ["", "Verzending binnen 1 werkdag.", "Verzending binnen {n} werkdagen."], photos: "Stuur me een bericht als je meer foto’s wilt." }),
  pl: lang("Polski", ["czarny", "biały", "szary", "czerwony", "niebieski", "granatowy", "zielony", "żółty", "pomarańczowy", "różowy", "fioletowy", "brązowy", "beżowy", "złoty", "srebrny", "wielokolorowy"],
    ["Nowe, nigdy nienoszone.", "Nowe, bez metki.", "Bardzo dobry stan, noszone kilka razy.", "Dobry stan, z normalnymi śladami noszenia.", "Używane, z wyraźnymi śladami noszenia."],
    ["Z oryginalnym pudełkiem.", "Z oryginalnym pudełkiem, pudełko jest uszkodzone.", "Bez oryginalnego pudełka."],
    ["zagniecenia na cholewce", "starta podeszwa", "otarcia lub rysy", "plamy", "pożółkła podeszwa", "odklejony klej", "brak wkładek", "wymienione sznurówki"],
    { code: "Kod modelu", colour: "Kolor", size: "Rozmiar", defects: "Wady", none: "Brak znanych mi wad.", ship: ["", "Wysyłka w ciągu 1 dnia roboczego.", "Wysyłka w ciągu {n} dni roboczych."], photos: "Napisz do mnie, jeśli chcesz więcej zdjęć." }),
  pt: lang("Português", ["preto", "branco", "cinzento", "vermelho", "azul", "azul-marinho", "verde", "amarelo", "laranja", "rosa", "roxo", "castanho", "bege", "dourado", "prateado", "multicolor"],
    ["Novas, nunca usadas.", "Novas, sem etiqueta.", "Muito bom estado, usadas poucas vezes.", "Bom estado, com sinais normais de uso.", "Usadas, com sinais de uso visíveis."],
    ["Com a caixa original.", "Com a caixa original, a caixa está danificada.", "Sem a caixa original."],
    ["vincos na parte superior", "sola gasta", "arranhões ou riscos", "manchas", "sola amarelada", "cola descolada", "faltam as palmilhas", "atacadores substituídos"],
    { code: "Referência", colour: "Cor", size: "Tamanho", defects: "Defeitos", none: "Sem defeitos conhecidos.", ship: ["", "Envio em 1 dia útil.", "Envio em {n} dias úteis."], photos: "Envia-me uma mensagem se quiseres mais fotos." }),
};
const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
export function listing(d, language, site) {
  const w = LANG[language], c = language === "fr" ? " :" : ":", max = SITES[site], name = clean(`${clean(d.brand)} ${clean(d.model)}`), code = clean(d.code).toUpperCase();
  const colour = [...new Set([d.colour, d.colour2])].filter((x) => x in w.colours).map((x) => w.colours[x]).join(" / ");
  const size = [["EU", d.eu], ["US", d.us], ["UK", d.uk]].filter(([, v]) => clean(v)).map(([k, v]) => `${k} ${clean(v)}`), all = [...size, ...(clean(d.cm) ? [`${clean(d.cm)} cm`] : [])].join(" / ");
  // The colour leaves the title first, then the style code. Brand, model and size stay.
  const fit = [[name, colour, code, size[0]], [name, code, size[0]], [name, size[0]]].map((x) => x.filter(Boolean).join(" ")).find((x) => x.length <= max.title);
  const room = max.title - (size[0] ? size[0].length + 1 : 0), title = fit ?? [name.slice(0, room).replace(/\s+\S*$/, ""), size[0]].filter(Boolean).join(" ");
  const defects = (d.defects || []).filter((x) => x in w.defects).map((x) => w.defects[x]).join(", "), ship = Number(d.ship) || 0;
  const text = [[name, code && `${w.l.code}${c} ${code}`, colour && `${w.l.colour}${c} ${colour}`, all && `${w.l.size}${c} ${all}`],
    [w.cond[d.cond], w.box[d.box], defects ? `${w.l.defects}${c} ${defects}.` : d.clean ? w.l.none : "", clean(d.note)],
    [ship ? w.l.ship[Math.min(ship, 2)].replace("{n}", ship) : "", d.photos ? w.l.photos : ""]].map((p) => p.filter(Boolean).join("\n")).filter(Boolean).join("\n\n");
  return { title, text, titleMax: max.title, textMax: max.text, tooLong: text.length > max.text };
}
