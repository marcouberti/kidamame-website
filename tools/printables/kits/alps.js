/**
 * Alps kit: which elements to print. Each kit file has the same shape.
 * Names and facts are NOT here: they come from the app's localization tables, so a fix made
 * in the app reaches the PDFs at the next run. The copy around them is in ../copy/.
 */
module.exports = {
  table: 'SceneAlps',
  sprites: 'Assets/Sprites/Scenes/Alps/Diary',

  // The 18 pictures of the 3-part cards, six per sheet (the bingo has them too). `id` is the app key (<id>_title),
  // `fact` the fact printed on the curiosity card.
  cards: [
    { id: 'marmot', image: 'marmot.jpg', fact: 3 },
    { id: 'ibex', image: 'ibex_1.jpg', fact: 3 },
    { id: 'eagle', image: 'eagle.jpg', fact: 1 },
    { id: 'deer', image: 'deer.jpeg', fact: 1 },
    { id: 'fox', image: 'fox_3.jpg', fact: 1 },
    { id: 'hare', image: 'hare_1.jpg', fact: 1 },
    { id: 'squirrel', image: 'squirrel_2.jpg', fact: 2 },
    { id: 'owl', image: 'owl_3.jpg', fact: 3 },
    { id: 'wolf', image: 'wolf_1.jpg', fact: 3 },
    { id: 'bear', image: 'bear.jpg', fact: 2 },
    { id: 'woodkeeper', image: 'woodkeeper_2.jpg', fact: 3 },
    { id: 'vanessa_io', image: 'vanessa_io.jpg', fact: 1 },
    { id: 'edelweiss', image: 'edelweiss.jpg', fact: 1 },
    { id: 'spruce', image: 'spruce.jpg', fact: 3 },
    { id: 'chalet', image: 'chalet.jpg', fact: 3 },
    { id: 'stone_tower', image: 'stone_tower.jpeg', fact: 1 },
    { id: 'mushrooms', image: 'mushrooms.jpg', fact: 1 },
    { id: 'vyper', image: 'vyper.jpg', fact: 3 },
  ],

  // The other elements of the app's biome: only in the bingo, where more pictures mean fewer ties.
  extra: [
    { id: 'pine_tree', image: 'pine_tree_3.jpeg' },
    { id: 'birch', image: 'birch_3.jpg' },
    { id: 'bird', image: 'bird_4.jpg' },
    { id: 'alps', image: 'alps_3.jpg' },
    { id: 'three_zinnen', image: 'three_zinnen.jpg' },
  ],

  hero: ['deer', 'squirrel', 'ibex', 'marmot', 'fox', 'owl'],
};
