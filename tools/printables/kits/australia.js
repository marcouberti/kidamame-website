module.exports = {
  table: 'SceneAustralia',
  sprites: 'Assets/Sprites/Scenes/Australia/Diary',

  cards: [
    { id: 'kangaroo', image: 'kangaroo_2.jpg', fact: 2 },
    { id: 'emu', image: 'emu.jpg', fact: 2 },
    { id: 'echidna', image: 'echidna.jpg', fact: 1 },
    { id: 'dingo', image: 'dingo.jpg', fact: 1 },
    { id: 'galah', image: 'galah.jpg', fact: 3 },
    { id: 'thorny_devil', image: 'thorny_devil.jpg', fact: 2 },
    { id: 'bearded_dragon', image: 'bearded_dragon_3.jpg', fact: 1 },
    { id: 'wedge_tailed_eagle', image: 'wedge_tailed_eagle.jpg', fact: 1 },
    { id: 'perentie', image: 'perentie.jpg', fact: 1 },
    { id: 'dromedary', image: 'dromedary_1.jpg', fact: 2 },
    { id: 'hopping_mouse', image: 'hopping_mouse_3.jpg', fact: 3 },
    { id: 'marsupial_mole', image: 'marsupial_mole_1.jpg', fact: 2 },
    { id: 'wallaby', image: 'wallaby_1.jpg', fact: 1 },
    { id: 'boomerang', image: 'boomerang.jpg', fact: 3 },
    { id: 'uluru', image: 'uluru.jpg', fact: 2 },
    { id: 'ghost_gum', image: 'ghost_gum_1.jpg', fact: 1 },
    { id: 'honey_ant', image: 'honey_ant.jpg', fact: 1 },
    { id: 'glowing_scorpion', image: 'glowing_scorpion_1.jpg', fact: 1 },
  ],

  // The other elements of the app's biome: only in the bingo, where more pictures mean fewer ties.
  extra: [
    { id: 'kangaroo_sign', image: 'kangaroo_sign_3.jpg' },
    { id: 'outback', image: 'outback_1.jpg' },
  ],

  hero: ['echidna', 'thorny_devil', 'dingo', 'kangaroo', 'emu', 'galah'],
};
