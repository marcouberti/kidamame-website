// French copy for the printable kits. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).

const license = 'Gratuit pour un usage personnel et en classe. Revente interdite.';

const index = {
  head: {
    title: 'Animaux à imprimer : cartes de nomenclature et lotos',
    description: 'Six kits PDF gratuits sur les animaux du monde : cartes de nomenclature inspirées de Montessori et lotos illustrés. Sans inscription.',
    keywords: 'animaux à imprimer, cartes de nomenclature animaux, cartes Montessori PDF gratuit, loto des animaux à imprimer, fiches nature enfants'
  },
  crumb: 'À imprimer',
  h1Html: 'Animaux du monde <em>à imprimer</em>',
  leadHtml: 'Six kits gratuits, un par biome, des Alpes à l’Amazonie. Chacun contient <strong>18 cartes de nomenclature</strong> et un <strong>loto illustré</strong>. Les PDF se téléchargent tout de suite, sans inscription.',
  heroAlt: 'Cartes illustrées d’un bouquetin, d’un toucan, d’un kangourou, d’un ours polaire, d’un éléphant et d’un géocoucou à côté de deux planches de loto.',
  listTitle: 'Choisissez un biome',
  activities: { cards: 'Cartes de nomenclature', bingo: 'Loto' },
  aboutTitle: 'Ce que contient chaque kit',
  about: [
    ['Cartes de nomenclature', 'Carte complète, image seule et étiquette avec le nom, plus une anecdote pour chaque image. Dès 3 ans.'],
    ['Loto illustré', 'Six planches et de 20 à 24 jetons avec des animaux, des plantes et des lieux du biome. Dès 4 ans, de 2 à 6 joueurs.']
  ],
  faqTitle: 'Questions fréquentes',
  faqs: [
    { q: 'Les kits sont-ils vraiment gratuits ?', aHtml: 'Oui. Vous téléchargez les PDF sans inscription et sans laisser d’adresse e-mail, et vous pouvez les imprimer pour la maison ou pour votre classe. Pour les faire connaître, partagez le lien de cette page. La revente n’est pas autorisée.' },
    { q: 'S’agit-il de cartes Montessori ?', aHtml: 'Elles s’inspirent des cartes de nomenclature, aussi appelées cartes en 3 parties, utilisées dans la pédagogie Montessori pour enrichir le vocabulaire. Les images sont des illustrations et non des photos, et les kits ne sont pas du matériel Montessori certifié.' },
    { q: 'Les cartes conviennent-elles aux enfants autistes ?', aHtml: 'C’est possible. Associer des images identiques sert aussi à apprendre des mots nouveaux à des enfants autistes (<a href="https://doi.org/10.1177/23969415241258699" rel="noopener">une petite étude, en anglais</a>), et ici chaque jeu a peu d’étapes, toujours les mêmes. Nos cartes n’ont toutefois pas été testées comme outil thérapeutique : chaque enfant est différent, et le meilleur conseil est celui des professionnels qui le suivent.' },
    { q: 'Puis-je les utiliser à l’école ?', aHtml: 'Oui, imprimez autant d’exemplaires que nécessaire pour votre classe. Les noms sont en lettres capitales, adaptées aux enfants qui commencent à lire.' },
    { q: 'D’où viennent les dessins et les anecdotes ?', aHtml: 'De <a href="/fr/discovery/">Kidamame Discovery</a>, notre application sur la nature : ce sont les mêmes illustrations et les mêmes textes que les enfants découvrent en explorant les biomes.' }
  ],
  cta: {
    title: 'Du papier à l’appli',
    desc: 'Dans Kidamame Discovery, les enfants explorent six biomes en touchant animaux, plantes et paysages. Le premier est gratuit, sans pub ni abonnement.'
  }
};

const kit = (k) => ({
  head: {
    title: [`${k.name} à imprimer : nomenclature et loto`],
    description: `Kit gratuit avec ${k.who} : 18 cartes de nomenclature inspirées de Montessori et un loto. PDF sans inscription.`,
    keywords: `${k.name} à imprimer, cartes de nomenclature animaux, cartes Montessori PDF, loto des animaux à imprimer, ${k.name} maternelle`
  },
  h1Html: `${k.name} <em>à imprimer</em>`,
  leadHtml: `Un kit gratuit pour découvrir ${k.who} : <strong>18 cartes de nomenclature</strong> et un <strong>loto illustré</strong>. Les PDF se téléchargent tout de suite, sans inscription.`,
  heroAlt: (names) => `Cartes illustrées avec les noms : ${names}.`,
  downloads: {
    title: 'Télécharger le kit',
    button: 'Télécharger le PDF',
    pages: 'pages',
    license,
    items: {
      cards: { title: 'Cartes de nomenclature', age: 'Dès 3 ans', text: '18 images du biome, avec pour chacune la carte complète, l’image seule, l’étiquette avec le nom et une anecdote à lire ensemble. Les deux premières pages expliquent à quoi elles servent et comment jouer.', alt: (names) => `Les 18 cartes complètes du kit, dont : ${names}.` },
      bingo: { title: 'Loto illustré', age: 'Dès 4 ans', text: `Six planches de six grandes images et ${k.tiles} jetons à piocher : toutes les images des cartes, et quelques autres. De 2 à 6 joueurs, même sans savoir lire.`, alt: () => 'Page du PDF avec deux planches de loto de six images chacune.' }
    }
  },
  pictures: { title: 'Les 18 cartes du kit', text: 'Chaque carte a son anecdote : ce sont celles que les enfants découvrent dans notre application.' },
  otherTitle: 'Les autres kits',
  cta: {
    title: k.app,
    desc: `Dans Kidamame Discovery, les enfants explorent ${k.place} et cinq autres biomes. Le premier est gratuit, sans pub ni abonnement.`
  }
});

// Classroom bingo with the pictures of every biome (its own page, plus a card on the overview and on every kit page).
const mega = {
  head: {
    title: 'Loto des animaux à imprimer pour la classe : PDF gratuit',
    description: 'Grand loto gratuit avec 108 animaux, plantes et lieux de six biomes : 30 planches différentes, un tableau de contrôle et des jetons. PDF sans inscription.',
    keywords: 'loto des animaux à imprimer, loto pour la classe, loto illustré maternelle, jeu de loto PDF gratuit, activité biomes en classe'
  },
  h1Html: 'Grand loto des animaux <em>à imprimer</em>',
  leadHtml: '<strong>108 images</strong> de six biomes, <strong>30 planches toutes différentes</strong> et un tableau de contrôle. Pensé pour la classe, les centres de loisirs et les anniversaires. Téléchargez le PDF tout de suite, sans inscription.',
  heroAlt: (names) => `Deux planches du grand loto à côté de cartes illustrées : ${names}.`,
  download: {
    title: 'Télécharger le loto',
    button: 'Télécharger le PDF',
    pages: 'pages',
    age: 'Dès 5 ans · jusqu’à 30 joueurs',
    text: 'Une page de guide avec des variantes, le tableau de contrôle, 108 jetons à découper et 30 planches de seize images, deux par feuille. Chaque biome a sa couleur.',
    alt: 'Page du PDF avec deux planches de seize images de biomes différents.',
    callerAlt: 'Tableau de contrôle avec les 108 images classées par biome, chacune avec une case à cocher.',
    license
  },
  insideTitle: 'Ce que contient le PDF',
  inside: [
    ['30 planches différentes', 'Seize images chacune, des six biomes. Deux planches n’ont jamais plus de quatre images en commun.'],
    ['Le tableau de contrôle', 'Les 108 images classées par biome, avec une case pour cocher celles qui sont tirées et vérifier tout de suite qui gagne.'],
    ['108 jetons', 'À découper et à tirer d’un sac, avec le nom de l’image et la couleur de son biome.']
  ],
  howTo: { title: 'Comment jouer', variantsTitle: 'Variantes pour la classe', printTitle: 'Comment imprimer' },
  picturesTitle: 'Les 108 images, biome par biome',
  picturesText: 'Chaque biome a aussi son kit, avec des cartes de nomenclature et un loto plus facile pour les plus petits.',
  kitLink: 'Voir le kit',
  faqTitle: 'Questions fréquentes',
  faqs: [
    { q: 'Pour combien d’enfants ?', aHtml: 'Il y a 30 planches toutes différentes, une par enfant. Si vous êtes plus nombreux, jouez par deux ou imprimez deux fois les mêmes planches : dans ce cas, plusieurs enfants peuvent gagner au même moment.' },
    { q: 'Combien de temps dure une partie ?', aHtml: 'Avec 30 planches, la première ligne arrive en général après 20 à 30 jetons tirés, soit quelques minutes. Pour un carton plein, il faut presque tous les jetons, environ un quart d’heure : si le temps manque, arrêtez-vous à la ligne ou aux quatre coins.' },
    { q: 'Est-ce adapté aux plus petits ?', aHtml: 'Il est pensé dès 5 ans. Avec des enfants de 3 ou 4 ans, essayez la variante « seulement la couleur », ou choisissez le loto d’un seul biome, avec des planches de six images : il y en a un dans chaque kit de la page <a href="/fr/a-imprimer/">À imprimer</a>.' },
    { q: 'Puis-je l’utiliser en classe ?', aHtml: 'Oui, il est gratuit pour un usage personnel et en classe : imprimez toutes les copies dont vous avez besoin. La revente est interdite. Pour le faire connaître à d’autres enseignants, partagez le lien de cette page.' }
  ],
  otherTitle: 'Les kits de chaque biome',
  cta: index.cta,
  feature: {
    eyebrow: 'Pour la classe',
    title: 'Grand loto des animaux',
    text: '108 images de tous les biomes, 30 planches différentes et un tableau de contrôle. Jusqu’à 30 joueurs, dès 5 ans.',
    button: 'Découvrir le grand loto'
  }
};

module.exports = { index, kit, mega };
