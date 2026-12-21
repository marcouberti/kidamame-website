// Copy printed on the PDFs. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
module.exports = (k) => ({
  files: { cards: `${k.slug}-carte-in-3-parti`, bingo: `${k.slug}-tombola` },
  license: 'Gratis per uso personale e in classe. È vietata la rivendita.',
  app: {
    title: k.app,
    text: `In Kidamame Discovery i bambini esplorano ${k.place} toccando animali, piante e paesaggi. Il primo bioma è gratis.`,
  },
  cards: {
    title: k.heading,
    subtitle: 'Carte in 3 parti da stampare e ritagliare',
    age: 'Dai 3 anni, con un adulto',
    ...require('../../../src/data/printables/card-guide/it'),
    note: 'Attività ispirata alle carte della nomenclatura usate nel metodo Montessori.',
    footers: { control: 'Carte complete', curiosity: 'Curiosità', cut: 'Immagini e nomi da separare' },
  },
  bingo: {
    title: 'Tombola illustrata',
    subtitle: k.heading,
    age: 'Dai 4 anni, con un adulto · da 2 a 6 giocatori',
    steps: [
      ['Prepara', `Ritaglia le ${k.tiles} tessere, piegale e mettile in un sacchetto. Dai una cartella a testa, o due se siete in pochi.`],
      ['Pesca', 'A turno si pesca una tessera e si dice il nome ad alta voce. Chi ha la figura la copre con un pezzetto di carta.'],
      ['Vinci', 'Vince chi copre per primo tutte e sei le figure di una cartella: tombola! Poi si continua per il secondo posto.'],
    ],
    board: 'Tombola',
    footers: { tiles: 'Tessere da ritagliare', boards: 'Cartelle' },
  },
  mega: {
    title: 'Mega tombola degli animali',
    subtitle: '108 figure da 6 biomi, 30 cartelle tutte diverse',
    age: 'Dai 5 anni · fino a 30 giocatori',
    intro: 'Pensata per la classe, i centri estivi e le feste. Ogni bambino ha la sua cartella, chi chiama segna le figure sul tabellone e ogni bioma ha il suo colore.',
    stepsTitle: 'Come si gioca',
    steps: [
      ['Prepara', 'Ritaglia le 108 tessere e mettile in un sacchetto. Dai a ogni bambino una cartella e qualche pezzetto di carta.'],
      ['Chiama', 'Pesca una tessera, di’ il nome e il bioma e segnala sul tabellone. Chi ha la figura la copre.'],
      ['Vinci', 'Prima una fila di quattro, dritta o in diagonale. Poi i quattro angoli, infine la cartella piena: tombola!'],
    ],
    variantsTitle: 'Varianti per la classe',
    variants: [
      ['Indovina chi', 'Per i più grandi: descrivi la figura senza dire il nome («ha il collo lunghissimo»). Chi la riconosce la dice ad alta voce.'],
      ['Solo il colore', 'Per i più piccoli: chiama solo il bioma. Ognuno copre una figura di quel colore, se ce l’ha.'],
      ['A squadre', 'Più di 30 bambini? Giocate a coppie o a piccoli gruppi, con una cartella per squadra.'],
      ['Dopo la partita', 'Ognuno sceglie una figura della sua cartella e racconta dove vive e che cosa sa di lei.'],
    ],
    printTitle: 'Come si stampa',
    print: [
      'Formato A4 orizzontale, scala 100% («dimensioni effettive»).',
      'Pagina 2: il tabellone. Pagine 3-5: le 108 tessere, meglio su cartoncino.',
      'Pagine 6-20: due cartelle per foglio. Per 20 bambini bastano le pagine 6-15.',
      'Niente forbici? Chiama le figure dal tabellone in ordine sparso e segnale lì.',
    ],
    legendTitle: 'I colori dei biomi',
    app: { title: 'Sei biomi da esplorare nell’app', text: 'In Kidamame Discovery i bambini esplorano questi sei biomi toccando animali, piante e paesaggi. Il primo è gratis.' },
    callerTitle: 'Tabellone',
    callerHint: 'Fai una crocetta sulle figure chiamate: così controlli subito chi ha vinto.',
    board: 'Cartella',
    footers: { caller: 'Tabellone per chi chiama', tiles: 'Tessere da ritagliare', boards: 'Cartelle, due per foglio' },
  },
});
