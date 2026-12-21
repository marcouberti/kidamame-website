module.exports = {
  table: 'SceneSonoran',
  sprites: 'Assets/Sprites/Scenes/Sonoran/Diary',

  cards: [
    { id: 'coyote', image: 'coyote.jpg', fact: 1 },
    { id: 'roadrunner', image: 'roadrunner.jpg', fact: 1 },
    { id: 'rattlesnake', image: 'rattlesnake.jpg', fact: 2 },
    { id: 'desert_tortoise', image: 'desert_tortoise_1.jpg', fact: 2 },
    { id: 'gila_monster', image: 'gila_monster.jpg', fact: 2 },
    { id: 'bobcat', image: 'bobcat_2.jpg', fact: 1 },
    { id: 'puma', image: 'puma.jpg', fact: 2 },
    { id: 'javelina', image: 'javelina.jpg', fact: 3 },
    { id: 'coati', image: 'coati_1.jpg', fact: 1 },
    { id: 'bighorn_sheep', image: 'bighorn_sheep.jpg', fact: 2 },
    { id: 'great_horned_owl', image: 'great_horned_owl_2.jpg', fact: 1 },
    { id: 'mule_deer', image: 'mule_deer.jpg', fact: 1 },
    { id: 'bald_eagle', image: 'bald_eagle_2.jpg', fact: 2 },
    { id: 'saguaro', image: 'saguaro.jpg', fact: 1 },
    { id: 'desert_tarantula', image: 'desert_tarantula.jpg', fact: 3 },
    { id: 'harriss_hawk', image: 'harriss_hawk.jpg', fact: 3 },
    { id: 'pronghorn', image: 'pronghorn.jpg', fact: 3 },
    { id: 'tumbleweed', image: 'tumbleweed.jpg', fact: 1 },
  ],

  // The other elements of the app's biome: only in the bingo, where more pictures mean fewer ties.
  extra: [
    { id: 'ocotillo', image: 'ocotillo_1.jpg' },
    { id: 'jumping_cholla', image: 'jumping_cholla.jpg' },
    { id: 'sonoran_vegetation', image: 'sonoran_vegetation_1.jpg' },
    { id: 'dust_devil', image: 'dust_devil_2.jpg' },
    { id: 'weavers_needle', image: 'weavers_needle_2.jpg' },
    { id: 'sonoran_desert', image: 'sonoran_desert_1.jpg' },
  ],

  hero: ['desert_tortoise', 'rattlesnake', 'roadrunner', 'coyote', 'puma', 'bobcat'],
};
