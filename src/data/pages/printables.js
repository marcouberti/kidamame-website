// Pages of the printable kits: one overview and six kits for each language.
// - words of the biomes and page slugs: src/data/printables/kits.js
// - copy: ./printables-locales/<lang>.js
// - what the 3-part cards are and how to play: src/data/printables/card-guide/<lang>.js, shared with the PDFs
// - names, facts and PDF details: src/data/printables/<kit>.<lang>.json,
//   written by tools/printables/build.js (change them there, not here)
// - classroom bingo with every biome: src/data/printables/mega.<lang>.json, written the same way
const { KITS, MEGA, PRINTABLE_PATHS, kitPath, megaPath, pdfUrl } = require('../printables/kits');

const PUBLISHED = '2026-12-20';
const SITE = 'https://www.kidamame.com';
const TYPES = { cards: 'Flashcard', bingo: 'Game' };
const PREVIEW = { cards: [1123, 794], bingo: [1123, 794] };
const MAX_TITLE = 60;

function buildKitPage(kit, lang, copy) {
  const words = kit[lang];
  const data = require(`../printables/${kit.id}.${lang}.json`);
  const page = copy.kit({ ...words, tiles: data.bingo.tiles });
  const images = `/images/printables/${kit.id}`;
  const firstSix = data.pictures.slice(0, 6).map((a) => a.name).join(', ');

  return {
    ...page,
    id: kit.id,
    path: kitPath(kit, lang),
    published: PUBLISHED,
    name: words.name,
    kit: data,
    head: { ...page.head, title: page.head.title.find((t) => t.length <= MAX_TITLE) || page.head.title.at(-1) },
    heroImage: `${images}/hero-${lang}.webp`,
    heroAlt: page.heroAlt(data.heroAnimals.join(', ')),
    cardImage: `${images}/og-${lang}.jpg`,
    ogImage: `${SITE}${images}/og-${lang}.jpg`,
    downloads: {
      ...page.downloads,
      items: Object.keys(TYPES).filter((key) => data[key]).map((key) => ({
        ...page.downloads.items[key],
        key,
        type: TYPES[key],
        href: pdfUrl(data[key].file),
        preview: {
          src: `${images}/${key}-${lang}.webp`,
          width: PREVIEW[key][0],
          height: PREVIEW[key][1],
          alt: page.downloads.items[key].alt(firstSix)
        }
      }))
    }
  };
}

function buildMegaPage(lang, copy) {
  const page = copy.mega;
  const data = require(`../printables/mega.${lang}.json`);
  const images = '/images/printables/mega';
  const path = megaPath(lang);
  return {
    ...page,
    path,
    published: PUBLISHED,
    name: MEGA[lang].name,
    mega: data,
    pdfHref: pdfUrl(data.pdf.file),
    heroImage: `${images}/hero-${lang}.webp`,
    heroAlt: page.heroAlt(data.heroAnimals.join(', ')),
    cardImage: `${images}/og-${lang}.jpg`,
    ogImage: `${SITE}${images}/og-${lang}.jpg`,
    previews: [
      { src: `${images}/boards-${lang}.webp`, width: PREVIEW.bingo[0], height: PREVIEW.bingo[1], alt: page.download.alt },
      { src: `${images}/caller-${lang}.webp`, width: PREVIEW.bingo[0], height: PREVIEW.bingo[1], alt: page.download.callerAlt }
    ],
    biomes: data.biomes.map((b) => ({ ...b, href: kitPath(KITS.find((k) => k.id === b.id), lang) }))
  };
}

module.exports = Object.fromEntries(Object.keys(PRINTABLE_PATHS).map((lang) => {
  const copy = require(`./printables-locales/${lang}`);
  return [lang, {
    index: {
      ...copy.index,
      path: PRINTABLE_PATHS[lang],
      published: PUBLISHED,
      heroImage: `/images/printables/hero-${lang}.webp`,
      ogImage: `${SITE}/images/printables/og-${lang}.jpg`
    },
    kits: KITS.map((kit) => buildKitPage(kit, lang, copy)),
    mega: buildMegaPage(lang, copy),
    cardGuide: require(`../printables/card-guide/${lang}`)
  }];
}));
