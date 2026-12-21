// The six printable kits: page slugs and the words that change from biome to biome.
// Used by the site (URLs, page copy) and by tools/printables/build.js (PDF titles and file names).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
//
//   slug     page folder and start of the PDF file names
//   short    name of the biome alone, as in the legend of the classroom bingo
//   name     subject of the kit, as in "<name> da stampare"
//   heading  title printed on the PDFs
//   place    the biome after "explore"
//   app      title of the box about the app
//   who      a few animals of the kit, used in leads and descriptions

const PRINTABLE_PATHS = {
  en: '/printables/',
  it: '/it/da-stampare/',
  fr: '/fr/a-imprimer/',
  de: '/de/zum-ausdrucken/',
  es: '/es/para-imprimir/',
  pt: '/pt/para-imprimir/'
};

const KITS = [
  {
    id: 'alps',
    en: { slug: 'alps-animals', short: 'Alps', name: 'Alpine animals', heading: 'Animals of the Alps', place: 'the Alps', app: 'The Alps go on in the app', who: 'marmots, ibex, golden eagles and foxes' },
    it: { slug: 'animali-delle-alpi', short: 'Alpi', name: 'Animali delle Alpi', heading: 'Gli animali delle Alpi', place: 'le Alpi', app: 'Le Alpi continuano nell’app', who: 'marmotte, stambecchi, aquile e volpi' },
    fr: { slug: 'animaux-des-alpes', short: 'Alpes', name: 'Animaux des Alpes', heading: 'Les animaux des Alpes', place: 'les Alpes', app: 'Les Alpes continuent dans l’appli', who: 'marmottes, bouquetins, aigles et renards' },
    de: { slug: 'tiere-der-alpen', short: 'Alpen', name: 'Tiere der Alpen', heading: 'Tiere der Alpen', place: 'die Alpen', app: 'In der App gehen die Alpen weiter', who: 'Murmeltier, Steinbock, Adler und Fuchs' },
    es: { slug: 'animales-de-los-alpes', short: 'Alpes', name: 'Animales de los Alpes', heading: 'Los animales de los Alpes', place: 'los Alpes', app: 'Los Alpes siguen en la app', who: 'marmotas, íbices, águilas y zorros' },
    pt: { slug: 'animais-dos-alpes', short: 'Alpes', name: 'Animais dos Alpes', heading: 'Os animais dos Alpes', place: 'os Alpes', app: 'Os Alpes continuam no app', who: 'marmotas, íbex, águias e raposas' }
  },
  {
    id: 'savannah',
    en: { slug: 'african-savanna-animals', short: 'Savanna', name: 'African savanna animals', heading: 'Animals of the African savanna', place: 'the African savanna', app: 'The savanna goes on in the app', who: 'lions, elephants, giraffes and zebras' },
    it: { slug: 'animali-della-savana', short: 'Savana', name: 'Animali della savana', heading: 'Gli animali della savana', place: 'la savana africana', app: 'La savana continua nell’app', who: 'leoni, elefanti, giraffe e zebre' },
    fr: { slug: 'animaux-de-la-savane', short: 'Savane', name: 'Animaux de la savane', heading: 'Les animaux de la savane', place: 'la savane africaine', app: 'La savane continue dans l’appli', who: 'lions, éléphants, girafes et zèbres' },
    de: { slug: 'tiere-der-savanne', short: 'Savanne', name: 'Tiere der Savanne', heading: 'Tiere der Savanne', place: 'die afrikanische Savanne', app: 'In der App geht die Savanne weiter', who: 'Löwe, Elefant, Giraffe und Zebra' },
    es: { slug: 'animales-de-la-sabana', short: 'Sabana', name: 'Animales de la sabana', heading: 'Los animales de la sabana', place: 'la sabana africana', app: 'La sabana sigue en la app', who: 'leones, elefantes, jirafas y cebras' },
    pt: { slug: 'animais-da-savana', short: 'Savana', name: 'Animais da savana', heading: 'Os animais da savana', place: 'a savana africana', app: 'A savana continua no app', who: 'leões, elefantes, girafas e zebras' }
  },
  {
    id: 'australia',
    en: { slug: 'australian-animals', short: 'Australia', name: 'Australian animals', heading: 'Animals of Australia', place: 'the Australian Outback', app: 'Australia goes on in the app', who: 'kangaroos, emus, echidnas and dingoes' },
    it: { slug: 'animali-dell-australia', short: 'Australia', name: 'Animali dell’Australia', heading: 'Gli animali dell’Australia', place: 'l’Outback australiano', app: 'L’Australia continua nell’app', who: 'canguri, emù, echidne e dinghi' },
    fr: { slug: 'animaux-d-australie', short: 'Australie', name: 'Animaux d’Australie', heading: 'Les animaux d’Australie', place: 'l’Outback australien', app: 'L’Australie continue dans l’appli', who: 'kangourous, émeus, échidnés et dingos' },
    de: { slug: 'tiere-australiens', short: 'Australien', name: 'Tiere Australiens', heading: 'Tiere Australiens', place: 'das australische Outback', app: 'In der App geht Australien weiter', who: 'Känguru, Emu, Ameisenigel und Dingo' },
    es: { slug: 'animales-de-australia', short: 'Australia', name: 'Animales de Australia', heading: 'Los animales de Australia', place: 'el Outback australiano', app: 'Australia sigue en la app', who: 'canguros, emús, equidnas y dingos' },
    pt: { slug: 'animais-da-australia', short: 'Austrália', name: 'Animais da Austrália', heading: 'Os animais da Austrália', place: 'o Outback australiano', app: 'A Austrália continua no app', who: 'cangurus, emus, equidnas e dingos' }
  },
  {
    id: 'arctic',
    en: { slug: 'arctic-animals', short: 'Arctic', name: 'Arctic animals', heading: 'Animals of the Arctic', place: 'the Arctic', app: 'The Arctic goes on in the app', who: 'polar bears, narwhals, puffins and walruses' },
    it: { slug: 'animali-dell-artico', short: 'Artico', name: 'Animali dell’Artico', heading: 'Gli animali dell’Artico', place: 'l’Artico', app: 'L’Artico continua nell’app', who: 'orsi polari, narvali, renne e trichechi' },
    fr: { slug: 'animaux-de-l-arctique', short: 'Arctique', name: 'Animaux de l’Arctique', heading: 'Les animaux de l’Arctique', place: 'l’Arctique', app: 'L’Arctique continue dans l’appli', who: 'ours polaires, narvals, rennes et morses' },
    de: { slug: 'tiere-der-arktis', short: 'Arktis', name: 'Tiere der Arktis', heading: 'Tiere der Arktis', place: 'die Arktis', app: 'In der App geht die Arktis weiter', who: 'Eisbär, Narwal, Rentier und Walross' },
    es: { slug: 'animales-del-artico', short: 'Ártico', name: 'Animales del Ártico', heading: 'Los animales del Ártico', place: 'el Ártico', app: 'El Ártico sigue en la app', who: 'osos polares, narvales, renos y morsas' },
    pt: { slug: 'animais-do-artico', short: 'Ártico', name: 'Animais do Ártico', heading: 'Os animais do Ártico', place: 'o Ártico', app: 'O Ártico continua no app', who: 'ursos-polares, narvais, renas e morsas' }
  },
  {
    id: 'sonoran',
    en: { slug: 'sonoran-desert-animals', short: 'Sonoran Desert', name: 'Sonoran Desert animals', heading: 'Animals of the Sonoran Desert', place: 'the Sonoran Desert', app: 'The desert goes on in the app', who: 'coyotes, roadrunners, pumas and tortoises' },
    it: { slug: 'animali-del-deserto-di-sonora', short: 'Deserto di Sonora', name: 'Animali del deserto di Sonora', heading: 'Gli animali del deserto di Sonora', place: 'il deserto di Sonora', app: 'Il deserto continua nell’app', who: 'coyote, puma, serpenti a sonagli e tartarughe' },
    fr: { slug: 'animaux-du-desert-de-sonora', short: 'Désert de Sonora', name: 'Animaux du désert de Sonora', heading: 'Les animaux du désert de Sonora', place: 'le désert de Sonora', app: 'Le désert continue dans l’appli', who: 'coyotes, pumas, serpents à sonnette et tortues' },
    de: { slug: 'tiere-der-sonora-wueste', short: 'Sonora-Wüste', name: 'Tiere der Sonora-Wüste', heading: 'Tiere der Sonora-Wüste', place: 'die Sonora-Wüste', app: 'In der App geht die Wüste weiter', who: 'Kojote, Puma, Klapperschlange und Schildkröte' },
    es: { slug: 'animales-del-desierto-de-sonora', short: 'Desierto de Sonora', name: 'Animales del desierto de Sonora', heading: 'Los animales del desierto de Sonora', place: 'el desierto de Sonora', app: 'El desierto sigue en la app', who: 'coyotes, correcaminos, pumas y tortugas' },
    pt: { slug: 'animais-do-deserto-de-sonora', short: 'Deserto de Sonora', name: 'Animais do deserto de Sonora', heading: 'Os animais do deserto de Sonora', place: 'o deserto de Sonora', app: 'O deserto continua no app', who: 'coiotes, papa-léguas, pumas e tartarugas' }
  },
  {
    id: 'amazon',
    en: { slug: 'amazon-rainforest-animals', short: 'Amazon', name: 'Amazon rainforest animals', heading: 'Animals of the Amazon rainforest', place: 'the Amazon rainforest', app: 'The rainforest goes on in the app', who: 'jaguars, sloths, toucans and capybaras' },
    it: { slug: 'animali-dell-amazzonia', short: 'Amazzonia', name: 'Animali dell’Amazzonia', heading: 'Gli animali dell’Amazzonia', place: 'la foresta amazzonica', app: 'L’Amazzonia continua nell’app', who: 'giaguari, bradipi, tucani e capibara' },
    fr: { slug: 'animaux-d-amazonie', short: 'Amazonie', name: 'Animaux d’Amazonie', heading: 'Les animaux d’Amazonie', place: 'la forêt amazonienne', app: 'L’Amazonie continue dans l’appli', who: 'jaguars, paresseux, toucans et capybaras' },
    de: { slug: 'tiere-des-amazonas', short: 'Amazonas', name: 'Tiere des Amazonas', heading: 'Tiere des Amazonas', place: 'den Amazonas-Regenwald', app: 'In der App geht der Regenwald weiter', who: 'Jaguar, Faultier, Tukan und Wasserschwein' },
    es: { slug: 'animales-del-amazonas', short: 'Amazonas', name: 'Animales del Amazonas', heading: 'Los animales del Amazonas', place: 'la selva amazónica', app: 'La selva sigue en la app', who: 'jaguares, perezosos, tucanes y capibaras' },
    pt: { slug: 'animais-da-amazonia', short: 'Amazônia', name: 'Animais da Amazônia', heading: 'Os animais da Amazônia', place: 'a floresta amazônica', app: 'A Amazônia continua no app', who: 'onças-pintadas, preguiças, tucanos e capivaras' }
  }
];

// Classroom bingo with the pictures of every biome: page slug (also the PDF file name) and name.
const MEGA = {
  en: { slug: 'classroom-animal-bingo', name: 'Classroom animal bingo' },
  it: { slug: 'mega-tombola-degli-animali', name: 'Mega tombola degli animali' },
  fr: { slug: 'grand-loto-des-animaux', name: 'Grand loto des animaux' },
  de: { slug: 'tier-bingo-fuer-die-klasse', name: 'Tier-Bingo für die Klasse' },
  es: { slug: 'gran-bingo-de-animales', name: 'Gran bingo de animales' },
  pt: { slug: 'grande-bingo-dos-animais', name: 'Grande bingo dos animais' }
};

const kitPath = (kit, lang) => `${PRINTABLE_PATHS[lang]}${kit[lang].slug}/`;
const megaPath = (lang) => `${PRINTABLE_PATHS[lang]}${MEGA[lang].slug}/`;

const perLang = (fn) => Object.fromEntries(Object.keys(PRINTABLE_PATHS).map((lang) => [lang, fn(lang)]));

function getPrintableTranslationGroups() {
  return [
    { id: 'printables-index', priority: '0.8', changefreq: 'monthly', urls: PRINTABLE_PATHS },
    ...KITS.map((kit) => ({
      id: `printable-${kit.id}`,
      priority: '0.7',
      changefreq: 'monthly',
      urls: perLang((lang) => kitPath(kit, lang))
    })),
    { id: 'printable-mega', priority: '0.7', changefreq: 'monthly', urls: perLang(megaPath) }
  ];
}

// The PDFs live in a GitHub release, not in the repository: no bandwidth limit, a download count for each file and no
// weight in the git history. tools/printables/release.js uploads them.
const PDF_RELEASE = { repo: 'marcouberti/kidamame-website', tag: 'printables' };
const pdfUrl = (file) => `https://github.com/${PDF_RELEASE.repo}/releases/download/${PDF_RELEASE.tag}/${file}`;

module.exports = { PDF_RELEASE, pdfUrl, PRINTABLE_PATHS, KITS, MEGA, kitPath, megaPath, getPrintableTranslationGroups };
