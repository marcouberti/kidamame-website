// Copy printed on the PDFs. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
module.exports = (k) => ({
  files: { cards: `${k.slug}-3-part-cards`, bingo: `${k.slug}-bingo` },
  license: 'Free for personal and classroom use. Not for resale.',
  app: {
    title: k.app,
    text: `In Kidamame Discovery, children explore ${k.place} by tapping animals, plants and landscapes. The first biome is free.`,
  },
  cards: {
    title: k.heading,
    subtitle: '3-part cards to print and cut out',
    age: 'Age 3+, with an adult',
    ...require('../../../src/data/printables/card-guide/en'),
    note: 'Activity inspired by the nomenclature cards used in Montessori education.',
    footers: { control: 'Complete cards', curiosity: 'Fun facts', cut: 'Pictures and names to cut apart' },
  },
  bingo: {
    title: 'Picture bingo',
    subtitle: k.heading,
    age: 'Age 4+, with an adult · 2 to 6 players',
    steps: [
      ['Set up', `Cut out the ${k.tiles} tiles, fold them and drop them in a bag. Give each player one board, or two if there are only a few of you.`],
      ['Draw', 'Take turns drawing a tile and saying its name out loud. If it is on your board, cover it with a scrap of paper.'],
      ['Win', 'The first to cover all six pictures on a board wins: bingo! Then keep going for second place.'],
    ],
    board: 'Bingo',
    footers: { tiles: 'Tiles to cut out', boards: 'Boards' },
  },
  mega: {
    title: 'Classroom animal bingo',
    subtitle: '108 pictures from 6 biomes, 30 different boards',
    age: 'Age 5+ · up to 30 players',
    intro: 'Made for classrooms, summer camps and parties. Every child gets a board, the caller ticks the pictures on the caller sheet, and every biome has its own colour.',
    stepsTitle: 'How to play',
    steps: [
      ['Set up', 'Cut out the 108 calling cards and drop them in a bag. Give each child a board and a few scraps of paper.'],
      ['Call', 'Draw a card, say the name and the biome, and tick it on the caller sheet. Whoever has the picture covers it.'],
      ['Win', 'First a line of four, across, down or diagonal. Then the four corners, and finally a full board: bingo!'],
    ],
    variantsTitle: 'Classroom variations',
    variants: [
      ['Guess who', 'For older children: describe the picture without saying its name (“it has a very long neck”). Whoever recognises it says it out loud.'],
      ['Colours only', 'For younger children: call only the biome. Everyone covers one picture of that colour, if they have one.'],
      ['Teams', 'More than 30 children? Play in pairs or small groups, with one board per team.'],
      ['After the game', 'Each child picks a picture from their board and tells where it lives and what they know about it.'],
    ],
    printTitle: 'How to print',
    print: [
      'A4 landscape at 100%. On US Letter, choose “Fit to page”.',
      'Page 2: the caller sheet. Pages 3-5: the 108 calling cards, best on cardstock.',
      'Pages 6-20: two boards per sheet. For 20 children, pages 6-15 are enough.',
      'No scissors? Call the pictures from the caller sheet in random order and tick them there.',
    ],
    legendTitle: 'The colours of the biomes',
    app: { title: 'Six biomes to explore in the app', text: 'In Kidamame Discovery, children explore these six biomes by tapping animals, plants and landscapes. The first one is free.' },
    callerTitle: 'Caller sheet',
    callerHint: 'Tick each picture as you call it, so you can check a winning board straight away.',
    board: 'Board',
    footers: { caller: 'Caller sheet', tiles: 'Calling cards to cut out', boards: 'Boards, two per sheet' },
  },
});
