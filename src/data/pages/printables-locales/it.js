// Italian copy for the printable kits. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).

const license = 'Gratis per uso personale e in classe. È vietata la rivendita.';

const index = {
  head: {
    title: 'Animali da stampare: carte Montessori e tombole gratis',
    description: 'Sei kit gratuiti in PDF sugli animali del mondo: carte in 3 parti ispirate al metodo Montessori e tombole illustrate. Senza registrazione.',
    keywords: 'animali da stampare, carte in 3 parti animali, carte della nomenclatura PDF, tombola animali da stampare, schede Montessori gratis'
  },
  crumb: 'Da stampare',
  h1Html: 'Animali del mondo <em>da stampare</em>',
  leadHtml: 'Sei kit gratuiti, uno per ogni bioma, dalle Alpi all’Amazzonia. In ognuno trovi <strong>18 carte in 3 parti</strong> e una <strong>tombola illustrata</strong>. Scarichi subito i PDF, senza registrarti.',
  heroAlt: 'Carte illustrate di stambecco, tucano, canguro, orso polare, elefante e cuculo corridore accanto a due cartelle della tombola.',
  listTitle: 'Scegli un bioma',
  activities: { cards: 'Carte in 3 parti', bingo: 'Tombola' },
  aboutTitle: 'Che cosa trovi in ogni kit',
  about: [
    ['Carte in 3 parti', 'Carta completa, sola immagine e cartellino con il nome, con una curiosità per ogni figura. Dai 3 anni.'],
    ['Tombola illustrata', 'Sei cartelle e da 20 a 24 tessere con animali, piante e luoghi del bioma. Dai 4 anni, da 2 a 6 giocatori.']
  ],
  faqTitle: 'Domande frequenti',
  faqs: [
    { q: 'I kit sono davvero gratuiti?', aHtml: 'Sì. Scarichi i PDF senza registrarti e senza lasciare l’email, e puoi stamparli per casa o per la tua classe. Se vuoi farli conoscere ad altri, condividi il link a questa pagina. Non è consentito rivenderli.' },
    { q: 'Sono carte Montessori?', aHtml: 'Sono ispirate alle carte della nomenclatura, dette anche carte in 3 parti, che si usano nel metodo Montessori per arricchire il vocabolario. Le immagini sono illustrazioni e non fotografie, e i kit non sono materiale Montessori certificato.' },
    { q: 'Le carte sono adatte ai bambini autistici?', aHtml: 'Possono esserlo. Abbinare immagini uguali è un esercizio che si usa anche per insegnare parole nuove a bambini autistici (<a href="https://doi.org/10.1177/23969415241258699" rel="noopener">un piccolo studio</a>), e qui ogni gioco ha pochi passi, sempre uguali. Le nostre carte però non sono state testate come strumento terapeutico: ogni bambino è diverso, quindi il consiglio migliore è quello di chi lo segue.' },
    { q: 'Posso usarli a scuola?', aHtml: 'Sì, puoi stamparne tutte le copie che servono alla tua classe. I nomi sono in stampatello maiuscolo, adatto a chi comincia a leggere.' },
    { q: 'Da dove vengono disegni e curiosità?', aHtml: 'Da <a href="/it/discovery/">Kidamame Discovery</a>, la nostra app sulla natura: sono le stesse illustrazioni e gli stessi testi che i bambini scoprono esplorando i biomi.' }
  ],
  cta: {
    title: 'Dalla carta all’app',
    desc: 'In Kidamame Discovery i bambini esplorano sei biomi toccando animali, piante e paesaggi. Il primo è gratis, senza pubblicità e senza abbonamenti.'
  }
};

const kit = (k) => ({
  head: {
    title: [`${k.name} da stampare: carte in 3 parti e tombola`, `${k.name} da stampare: PDF gratis`],
    description: `Kit gratuito con ${k.who}: 18 carte in 3 parti ispirate a Montessori e una tombola. PDF senza registrazione.`,
    keywords: `${k.name} da stampare, carte in 3 parti animali, carte della nomenclatura, tombola animali da stampare, ${k.name} per bambini PDF`
  },
  h1Html: `${k.name} <em>da stampare</em>`,
  leadHtml: `Un kit gratuito per conoscere ${k.who}: <strong>18 carte in 3 parti</strong> e una <strong>tombola illustrata</strong>. Scarichi subito i PDF, senza registrarti.`,
  heroAlt: (names) => `Carte illustrate con i nomi: ${names}.`,
  downloads: {
    title: 'Scarica il kit',
    button: 'Scarica il PDF',
    pages: 'pagine',
    license,
    items: {
      cards: { title: 'Carte in 3 parti', age: 'Dai 3 anni', text: '18 figure del bioma: per ognuna trovi la carta completa, la sola immagine, il cartellino con il nome e una curiosità da leggere insieme. Le prime due pagine spiegano a che cosa servono e come si gioca.', alt: (names) => `Le 18 carte complete del kit, tra cui: ${names}.` },
      bingo: { title: 'Tombola illustrata', age: 'Dai 4 anni', text: `Sei cartelle da sei figure grandi e ${k.tiles} tessere da pescare: tutte le figure delle carte e altre ancora. Si gioca da 2 a 6, anche se non si sa ancora leggere.`, alt: () => 'Pagina del PDF con due cartelle della tombola da sei figure ciascuna.' }
    }
  },
  pictures: { title: 'Le 18 carte del kit', text: 'Ogni carta ha la sua curiosità: sono le stesse che i bambini scoprono nella nostra app.' },
  otherTitle: 'Gli altri kit',
  cta: {
    title: k.app,
    desc: `In Kidamame Discovery i bambini esplorano ${k.place} e altri cinque biomi. Il primo è gratis, senza pubblicità e senza abbonamenti.`
  }
});

// Classroom bingo with the pictures of every biome (its own page, plus a card on the overview and on every kit page).
const mega = {
  head: {
    title: 'Tombola degli animali da stampare per la classe: PDF gratis',
    description: 'Mega tombola gratuita con 108 animali, piante e luoghi di sei biomi: 30 cartelle diverse, tabellone e tessere. PDF senza registrazione.',
    keywords: 'tombola animali da stampare, tombola per la classe, tombola illustrata scuola, bingo animali PDF, giochi da stampare per la scuola primaria'
  },
  h1Html: 'Mega tombola degli animali <em>da stampare</em>',
  leadHtml: '<strong>108 figure</strong> da sei biomi, <strong>30 cartelle tutte diverse</strong> e un tabellone per chi chiama. Pensata per la classe, i centri estivi e le feste. Scarichi subito il PDF, senza registrarti.',
  heroAlt: (names) => `Due cartelle della mega tombola accanto a carte illustrate: ${names}.`,
  download: {
    title: 'Scarica la tombola',
    button: 'Scarica il PDF',
    pages: 'pagine',
    age: 'Dai 5 anni · fino a 30 giocatori',
    text: 'Una pagina di guida con le varianti, il tabellone, 108 tessere da ritagliare e 30 cartelle da sedici figure, due per foglio. Ogni bioma ha il suo colore.',
    alt: 'Pagina del PDF con due cartelle da sedici figure di biomi diversi.',
    callerAlt: 'Tabellone con le 108 figure divise per bioma, ognuna con una casella da spuntare.',
    license
  },
  insideTitle: 'Che cosa c’è nel PDF',
  inside: [
    ['30 cartelle diverse', 'Sedici figure ciascuna, da tutti e sei i biomi. Due cartelle non hanno mai più di quattro figure in comune.'],
    ['Il tabellone', 'Le 108 figure divise per bioma, con una casella per segnare quelle chiamate e controllare subito chi vince.'],
    ['108 tessere', 'Da ritagliare e pescare dal sacchetto, con il nome della figura e il colore del suo bioma.']
  ],
  howTo: { title: 'Come si gioca', variantsTitle: 'Varianti per la classe', printTitle: 'Come si stampa' },
  picturesTitle: 'Le 108 figure, bioma per bioma',
  picturesText: 'Ogni bioma ha anche il suo kit, con le carte in 3 parti e una tombola più facile per i più piccoli.',
  kitLink: 'Vai al kit',
  faqTitle: 'Domande frequenti',
  faqs: [
    { q: 'Per quanti bambini va bene?', aHtml: 'Ci sono 30 cartelle tutte diverse, una per bambino. Se siete di più, giocate a coppie oppure stampate due volte le stesse cartelle: in quel caso possono vincere più bambini nello stesso momento.' },
    { q: 'Quanto dura una partita?', aHtml: 'Con 30 cartelle la prima fila arriva di solito dopo 20-30 figure chiamate, cioè in pochi minuti. Per la cartella piena servono quasi tutte le tessere, circa un quarto d’ora: se avete poco tempo, fermatevi alla fila o ai quattro angoli.' },
    { q: 'Va bene anche per i più piccoli?', aHtml: 'È pensata dai 5 anni. Con i bambini di 3 o 4 anni provate la variante “solo il colore”, oppure scegliete la tombola di un singolo bioma, con cartelle da sei figure: la trovate in ogni kit della pagina <a href="/it/da-stampare/">Da stampare</a>.' },
    { q: 'Posso usarla a scuola?', aHtml: 'Sì, è gratuita per uso personale e in classe: stampate tutte le copie che vi servono. Non è consentito rivenderla. Se volete farla conoscere ad altri insegnanti, condividete il link a questa pagina.' }
  ],
  otherTitle: 'I kit dei singoli biomi',
  cta: index.cta,
  feature: {
    eyebrow: 'Per la classe',
    title: 'Mega tombola degli animali',
    text: '108 figure da tutti i biomi, 30 cartelle diverse e un tabellone per chi chiama. Fino a 30 giocatori, dai 5 anni.',
    button: 'Scopri la mega tombola'
  }
};

module.exports = { index, kit, mega };
