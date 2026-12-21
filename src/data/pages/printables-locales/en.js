// English copy for the printable kits. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).

const license = 'Free for personal and classroom use. Not for resale.';
const titleCase = (s) => s.replace(/\b[a-z]/g, (c) => c.toUpperCase());

const singular = (name) => name.replace(/animals$/, 'animal');

const index = {
  head: {
    title: 'Free Animal Printables: Montessori-Inspired Cards and Bingo',
    description: 'Six free PDF kits about animals of the world: Montessori-inspired 3-part cards and picture bingo, from the Arctic to the Amazon. No sign-up.',
    keywords: 'free animal printables, Montessori 3-part cards, animal bingo printable, biome printables for kids, homeschool nature printables'
  },
  crumb: 'Printables',
  h1Html: 'Free animal <em>printables</em>',
  leadHtml: 'Six free kits, one for each biome, from the Alps to the Amazon. Each has <strong>18 illustrated 3-part cards</strong> and a <strong>picture bingo</strong>. Download the PDFs right away, no sign-up needed.',
  heroAlt: 'Illustrated cards of an ibex, toucan, kangaroo, polar bear, elephant and roadrunner next to two bingo boards.',
  listTitle: 'Choose a biome',
  activities: { cards: '3-part cards', bingo: 'Bingo' },
  aboutTitle: 'What is in each kit',
  about: [
    ['3-part cards', 'A complete card, a picture-only card and a name label, plus a fun fact for every picture. Age 3+.'],
    ['Picture bingo', 'Six boards and 20 to 24 tiles with animals, plants and places from the biome. Age 4+, 2 to 6 players.']
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    { q: 'Are the kits really free?', aHtml: 'Yes. You can download the PDFs without signing up or leaving your email, and print them for home or for your classroom. To share them, send the link to this page. Reselling them is not allowed.' },
    { q: 'Are these Montessori cards?', aHtml: 'They are inspired by nomenclature cards, also called 3-part cards, which are used in Montessori education to build vocabulary. The pictures are illustrations rather than photographs, and the kits are not certified Montessori materials.' },
    { q: 'Are the cards suitable for autistic children?', aHtml: 'They can be. Matching identical pictures is also used to teach new words to autistic children (<a href="https://doi.org/10.1177/23969415241258699" rel="noopener">a small study</a>), and every game here has a few steps that never change. Our cards have not been tested as a therapy tool, though: every child is different, so the best advice comes from the professionals who know yours.' },
    { q: 'Can I use them at school or for homeschooling?', aHtml: 'Yes, print as many copies as your class or family needs. Names are in capital letters, which suits children who are starting to read.' },
    { q: 'Where do the pictures and facts come from?', aHtml: 'From <a href="/discovery/">Kidamame Discovery</a>, our nature app: they are the same illustrations and facts that children find while exploring the biomes.' }
  ],
  cta: {
    title: 'From paper to the app',
    desc: 'In Kidamame Discovery, children explore six biomes by tapping animals, plants and landscapes. The first one is free, with no ads and no subscriptions.'
  }
};

const kit = (k) => ({
  head: {
    title: [`${titleCase(singular(k.name))} Printables: 3-Part Cards and Bingo`],
    description: `Free kit with ${k.who}: 18 Montessori-inspired 3-part cards and a picture bingo. A4 or US Letter PDF.`,
    keywords: `${singular(k.name)} printables, ${k.name} 3-part cards, Montessori animal cards, ${k.name} bingo, ${k.name} for kids PDF`
  },
  h1Html: `${singular(k.name)} <em>printables</em>`,
  leadHtml: `A free kit to get to know ${k.who}: <strong>18 illustrated 3-part cards</strong> and a <strong>picture bingo</strong>. Download the PDFs right away, no sign-up needed.`,
  heroAlt: (names) => `Illustrated cards with names: ${names}.`,
  downloads: {
    title: 'Download the kit',
    button: 'Download the PDF',
    pages: 'pages',
    license,
    items: {
      cards: { title: '3-part cards', age: 'Age 3+', text: '18 pictures from the biome: each one has a complete card, a picture-only card, a name label and a fun fact to read together. The first two pages explain what they are for and how to play.', alt: (names) => `The 18 complete cards in the kit, including: ${names}.` },
      bingo: { title: 'Picture bingo', age: 'Age 4+', text: `Six boards with six large pictures and ${k.tiles} tiles to draw: every picture from the cards, plus a few more. For 2 to 6 players, including children who cannot read yet.`, alt: () => 'PDF page with two bingo boards of six pictures each.' }
    }
  },
  pictures: { title: 'The 18 cards in the kit', text: 'Every card comes with a fun fact, the same ones children discover in our app.' },
  otherTitle: 'More kits',
  cta: {
    title: k.app,
    desc: `In Kidamame Discovery, children explore ${k.place} and five more biomes. The first one is free, with no ads and no subscriptions.`
  }
});

// Classroom bingo with the pictures of every biome (its own page, plus a card on the overview and on every kit page).
const mega = {
  head: {
    title: 'Classroom Animal Bingo Printable: 30 Free Boards (PDF)',
    description: 'Free animal bingo for the whole class: 108 animals, plants and places from six biomes, 30 different boards, a caller sheet and calling cards.',
    keywords: 'animal bingo printable, classroom bingo, picture bingo for kids, free bingo cards PDF, biome activities for the classroom'
  },
  h1Html: 'Classroom animal <em>bingo</em>',
  leadHtml: '<strong>108 pictures</strong> from six biomes, <strong>30 different boards</strong> and a caller sheet. Made for classrooms, summer camps and parties. Download the PDF right away, no sign-up needed.',
  heroAlt: (names) => `Two classroom bingo boards next to illustrated cards: ${names}.`,
  download: {
    title: 'Download the bingo',
    button: 'Download the PDF',
    pages: 'pages',
    age: 'Age 5+ · up to 30 players',
    text: 'A guide page with classroom variations, the caller sheet, 108 calling cards to cut out and 30 boards with sixteen pictures, two per sheet. Every biome has its own colour.',
    alt: 'PDF page with two bingo boards of sixteen pictures from different biomes.',
    callerAlt: 'Caller sheet with the 108 pictures sorted by biome, each with a box to tick.',
    license
  },
  insideTitle: 'What is in the PDF',
  inside: [
    ['30 different boards', 'Sixteen pictures each, from all six biomes. No two boards share more than four pictures.'],
    ['A caller sheet', 'The 108 pictures sorted by biome, with a box to tick each one you call and check a winning board straight away.'],
    ['108 calling cards', 'To cut out and draw from a bag, with the name of the picture and the colour of its biome.']
  ],
  howTo: { title: 'How to play', variantsTitle: 'Classroom variations', printTitle: 'How to print' },
  picturesTitle: 'The 108 pictures, biome by biome',
  picturesText: 'Every biome also has its own kit, with 3-part cards and an easier bingo for younger children.',
  kitLink: 'See the kit',
  faqTitle: 'Frequently asked questions',
  faqs: [
    { q: 'How many children can play?', aHtml: 'There are 30 different boards, one per child. With a bigger group, play in pairs or print the boards twice: then several children may win at the same moment.' },
    { q: 'How long does a game take?', aHtml: 'With 30 boards, the first line usually comes after 20 to 30 calls, so within a few minutes. A full board needs almost every card, about fifteen minutes: if time is short, stop at a line or the four corners.' },
    { q: 'Does it work for younger children?', aHtml: 'It is designed for age 5 and up. With 3 and 4 year olds, try the “colours only” variation, or pick the bingo of a single biome, with boards of six pictures: there is one in every kit on the <a href="/printables/">printables</a> page.' },
    { q: 'Can I print it on US Letter paper?', aHtml: 'Yes. The pages are A4, so choose “Fit to page” in the print settings: everything comes out slightly smaller and nothing is cut off.' },
    { q: 'Can I use it at school?', aHtml: 'Yes, it is free for personal and classroom use, so print as many copies as you need. Reselling it is not allowed. To share it with other teachers, send them the link to this page.' }
  ],
  otherTitle: 'Kits for each biome',
  cta: index.cta,
  feature: {
    eyebrow: 'For the classroom',
    title: 'Classroom animal bingo',
    text: '108 pictures from every biome, 30 different boards and a caller sheet. Up to 30 players, age 5 and up.',
    button: 'See the classroom bingo'
  }
};

module.exports = { index, kit, mega };
