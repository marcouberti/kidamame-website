// What the 3-part cards are and how to play: the same text on every kit page and on the printed guide.
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
module.exports = {
  whatTitle: 'Que sont les cartes de nomenclature ?',
  what: 'Une façon simple d’apprendre le nom des choses avec les mains. Chaque image existe en trois parties, la carte complète, l’image et le nom, et l’enfant les remet ensemble. Ici, il y a même une quatrième partie : une anecdote.',
  parts: [
    ['Carte complète', 'L’image et le nom ensemble. C’est le modèle, et aussi la solution.'],
    ['Image', 'La même image, sans le nom.'],
    ['Nom', 'L’étiquette toute seule.'],
    ['Anecdote', 'Une surprise à lire ensemble.'],
  ],
  whyTitle: 'À quoi servent-elles ?',
  why: [
    ['Des mots nouveaux', 'On apprend le nom exact des animaux, des plantes et des lieux.'],
    ['Un œil attentif', 'Pour trouver deux images identiques, il faut observer les détails.'],
    ['Premières lectures', 'On relie un mot écrit à son image, même avant de savoir lire.'],
    ['Faire tout seul', 'La carte complète montre la solution : l’enfant se corrige sans aide.'],
  ],
  whoTitle: 'Qui les utilise ?',
  who: [
    ['Les écoles Montessori', 'C’est un matériel classique pour le langage, aussi appelé « cartes en 3 parties ».'],
    ['Les familles, les crèches et les cours de langue', 'Elles servent aussi à apprendre les noms dans une autre langue : kidamame.com les propose en six langues.'],
    ['Les enfants autistes ou ayant des difficultés de langage', 'Associer des images identiques sert aussi à leur apprendre des mots nouveaux. Mais ces cartes sont un jeu, pas une thérapie : demandez conseil aux professionnels qui suivent l’enfant.'],
  ],
  gamesTitle: 'Comment jouer avec les cartes',
  gamesIntro: 'Choisissez seulement 3 images et découpez leurs pièces. Faites les jeux dans l’ordre, même sur plusieurs jours : on passe au suivant quand le précédent est devenu facile.',
  needLabel: 'Il vous faut :',
  games: [
    { title: 'Apprendre les noms', need: '3 cartes complètes', steps: ['Montrez une carte et dites son nom, lentement. Faites de même avec les deux autres.', 'Demandez « Où est… ? » et dites un nom : l’enfant montre la carte.', 'Montrez une carte et demandez « Qu’est-ce que c’est ? » : à l’enfant de dire le nom. S’il l’a oublié, dites-le et recommencez.'] },
    { title: 'Trouver la même image', need: '3 cartes complètes + 3 images', steps: ['Alignez les cartes complètes.', 'Donnez une image à la fois à l’enfant.', 'Il la pose sous la carte qui a la même image.'] },
    { title: 'Ajouter les noms', need: 'les cartes du jeu 2 + 3 noms', steps: ['Laissez les paires du jeu 2 sur la table.', 'Donnez un nom à la fois à l’enfant.', 'Il cherche le même mot sur les cartes complètes, lettre par lettre, et pose le nom sous l’image.'] },
    { title: 'Faire tout seul', need: '3 images + 3 noms, cartes complètes de côté', steps: ['Alignez seulement les images.', 'L’enfant pose un nom sous chaque image.', 'À la fin, il prend les cartes complètes et compare : si l’image et le nom sont les mêmes, c’est juste !'] },
  ],
  moreTitle: 'Et ensuite ?',
  more: [
    ['Trop facile ?', 'Passez à 6 images, puis à 9, jusqu’aux 18.'],
    ['Memory', 'Mélangez 6 cartes complètes et leurs 6 images, face cachée. On en retourne deux à la fois : qui trouve une paire la garde. Il faut des cartes sans anecdote au dos.'],
    ['Devine qui c’est', 'Alignez les images. Lisez une anecdote sans dire le nom : qui trouve la bonne image ?'],
  ],
  printTitle: 'Comment imprimer',
  print: [
    'A4 paysage, échelle 100 %, de préférence sur papier épais de 160 à 200 g.',
    'Découpez le long des pointillés. Aux pages 9 à 11, séparez aussi le nom de l’image.',
    'Les anecdotes au dos ? Imprimez les pages 3 à 8 en recto verso, bords courts. Essayez d’abord une seule feuille.',
    'Pour économiser l’encre, imprimez seulement les pages 3, 5, 7, 9, 10 et 11.',
  ],
};
