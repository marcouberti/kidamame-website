// Copy printed on the PDFs. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
module.exports = (k) => ({
  files: { cards: `${k.slug}-cartes-de-nomenclature`, bingo: `${k.slug}-loto` },
  license: 'Gratuit pour un usage personnel et en classe. Revente interdite.',
  app: {
    title: k.app,
    text: `Dans Kidamame Discovery, les enfants explorent ${k.place} en touchant animaux, plantes et paysages. Le premier biome est gratuit.`,
  },
  cards: {
    title: k.heading,
    subtitle: 'Cartes de nomenclature à imprimer et à découper',
    age: 'Dès 3 ans, avec un adulte',
    ...require('../../../src/data/printables/card-guide/fr'),
    note: 'Activité inspirée des cartes de nomenclature utilisées dans la pédagogie Montessori.',
    footers: { control: 'Cartes complètes', curiosity: 'Anecdotes', cut: 'Images et noms à séparer' },
  },
  bingo: {
    title: 'Loto illustré',
    subtitle: k.heading,
    age: 'Dès 4 ans, avec un adulte · de 2 à 6 joueurs',
    steps: [
      ['Préparer', `Découpez les ${k.tiles} jetons, pliez-les et mettez-les dans un sac. Donnez une planche à chacun, ou deux si vous êtes peu nombreux.`],
      ['Piocher', 'Chacun pioche à son tour et dit le nom à voix haute. Si l’image est sur votre planche, couvrez-la d’un bout de papier.'],
      ['Gagner', 'Le premier qui couvre les six images d’une planche gagne : loto ! Puis on continue pour la deuxième place.'],
    ],
    board: 'Loto',
    footers: { tiles: 'Jetons à découper', boards: 'Planches' },
  },
  mega: {
    title: 'Grand loto des animaux',
    subtitle: '108 images de 6 biomes, 30 planches toutes différentes',
    age: 'Dès 5 ans · jusqu’à 30 joueurs',
    intro: 'Pensé pour la classe, les centres de loisirs et les anniversaires. Chaque enfant a sa planche, l’adulte qui tire les jetons les coche sur le tableau de contrôle, et chaque biome a sa couleur.',
    stepsTitle: 'Comment jouer',
    steps: [
      ['Préparer', 'Découpez les 108 jetons et mettez-les dans un sac. Donnez à chaque enfant une planche et quelques bouts de papier.'],
      ['Tirer', 'Tirez un jeton, dites le nom et le biome, puis cochez-le sur le tableau. Qui a l’image la couvre.'],
      ['Gagner', 'D’abord une ligne de quatre, droite ou en diagonale. Puis les quatre coins, et enfin la planche pleine : carton plein !'],
    ],
    variantsTitle: 'Variantes pour la classe',
    variants: [
      ['Devine qui', 'Pour les plus grands : décrivez l’image sans dire son nom (« il a un cou très long »). Qui la reconnaît le dit à voix haute.'],
      ['Seulement la couleur', 'Pour les plus petits : annoncez seulement le biome. Chacun couvre une image de cette couleur, s’il en a une.'],
      ['En équipes', 'Plus de 30 enfants ? Jouez par deux ou en petits groupes, avec une planche par équipe.'],
      ['Après la partie', 'Chacun choisit une image de sa planche et raconte où elle vit et ce qu’il en sait.'],
    ],
    printTitle: 'Comment imprimer',
    print: [
      'Format A4 paysage, échelle 100 % (« taille réelle »).',
      'Page 2 : le tableau de contrôle. Pages 3 à 5 : les 108 jetons, de préférence sur papier épais.',
      'Pages 6 à 20 : deux planches par feuille. Pour 20 enfants, les pages 6 à 15 suffisent.',
      'Pas de ciseaux ? Annoncez les images du tableau dans le désordre et cochez-les au fur et à mesure.',
    ],
    legendTitle: 'Les couleurs des biomes',
    app: { title: 'Six biomes à explorer dans l’appli', text: 'Dans Kidamame Discovery, les enfants explorent ces six biomes en touchant animaux, plantes et paysages. Le premier est gratuit.' },
    callerTitle: 'Tableau de contrôle',
    callerHint: 'Cochez chaque image tirée : vous vérifiez tout de suite qui a gagné.',
    board: 'Planche',
    footers: { caller: 'Tableau de contrôle', tiles: 'Jetons à découper', boards: 'Planches, deux par feuille' },
  },
});
