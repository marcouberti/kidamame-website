module.exports = {
  table: 'SceneArtic',
  sprites: 'Assets/Sprites/Scenes/Artic/Diary',

  cards: [
    { id: 'polar_bear', image: 'polar_bear.jpg', fact: 2 },
    { id: 'arctic_fox', image: 'arctic_fox.jpg', fact: 2 },
    { id: 'reindeer', image: 'reindeer.jpg', fact: 2 },
    { id: 'walrus', image: 'walrus_2.jpg', fact: 1 },
    { id: 'narwhal', image: 'narwhal.jpg', fact: 1 },
    { id: 'orca', image: 'orca.jpg', fact: 2 },
    { id: 'puffin', image: 'puffin.jpg', fact: 2 },
    { id: 'snowy_owl', image: 'snowy_owl_3.jpg', fact: 2 },
    { id: 'harp_seal', image: 'harp_seal_1.jpg', fact: 2 },
    { id: 'musk_ox', image: 'musk_ox.jpg', fact: 1 },
    { id: 'arctic_hare', image: 'arctic_hare_2.jpg', fact: 1 },
    { id: 'arctic_tern', image: 'arctic_tern.jpg', fact: 1 },
    { id: 'bowhead_whale', image: 'bowhead_whale.jpg', fact: 2 },
    { id: 'lemming', image: 'lemming_2.jpg', fact: 2 },
    { id: 'iceberg', image: 'iceberg.jpg', fact: 2 },
    { id: 'northern_lights', image: 'northern_lights.jpg', fact: 2 },
    { id: 'cloudberry', image: 'cloudberry.jpg', fact: 1 },
    { id: 'husky', image: 'husky.jpg', fact: 3 },
  ],

  // The other elements of the app's biome: only in the bingo, where more pictures mean fewer ties.
  extra: [
    { id: 'greenland_shark', image: 'greenland_shark.jpg' },
    { id: 'woolly_bear', image: 'woolly_bear_1.jpg' },
    { id: 'eriophorum', image: 'eriophorum.jpg' },
    { id: 'sea_ice', image: 'sea_ice_1.jpg' },
    { id: 'glacier_front', image: 'glacier_front_1.jpg' },
    { id: 'arctic_region', image: 'arctic_region_2.jpg' },
  ],

  hero: ['walrus', 'orca', 'arctic_fox', 'polar_bear', 'puffin', 'reindeer'],
};
