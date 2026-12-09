// Centralized, web-verified catalog of educational apps recommended across all guides.
// Single source of truth for URLs, platforms, pricing, offline status, and bilingual descriptions.
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).

const baseCatalog = {
  kidamame: {
    id: 'kidamame',
    isKidamame: true,
    ages: '4-10',
    pricing: {
      en: 'Free trial + 1-time purchase',
      it: 'Prova gratis + acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Kidamame Discovery',
      it: 'Kidamame Discovery'
    },
    name: {
      en: 'Kidamame Discovery',
      it: 'Kidamame Discovery'
    },
    tagline: {
      en: '6 nature biomes, 120+ interactive elements & ~400 wildlife facts',
      it: '6 biomi naturali, oltre 120 elementi e circa 400 curiosità'
    },
    pill: {
      en: '<i class="fa-solid fa-leaf"></i> #1 Pick: Calm, 100% Offline &amp; One-Time Purchase',
      it: '<i class="fa-solid fa-leaf"></i> Prima scelta: calma, 100% offline e acquisto unico'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 4-10' },
        { icon: 'fa-solid fa-infinity', text: 'One-Time Purchase' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' },
        { icon: 'fa-solid fa-ban', text: 'Zero Ads or Timers' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 4-10 anni' },
        { icon: 'fa-solid fa-infinity', text: 'Acquisto unico' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' },
        { icon: 'fa-solid fa-ban', text: 'Zero pubblicità né timer' }
      ]
    },
    paragraphs: {
      en: [
        'We built <strong><a href="/discovery/">Kidamame Discovery</a></strong> for calm, curiosity-led exploration. Kids pan through 6 hand-illustrated biomes (Alps, African Savannah, Australian Outback, Arctic, Sonoran Desert, and Amazon Rainforest) discovering 120+ animals, plants, and natural wonders with authentic sounds and ~400 "Did You Know?" facts in 6 languages.'
      ],
      it: [
        'Abbiamo creato <strong><a href="/it/discovery/">Kidamame Discovery</a></strong> per lasciare spazio alla curiosità senza fretta. I bambini attraversano 6 biomi illustrati a mano (Alpi, Savana Africana, Outback Australiano, Artico, Deserto di Sonora e Foresta Amazzonica) scoprendo oltre 120 animali, piante e fenomeni con suoni reali e circa 400 curiosità in 6 lingue.'
      ]
    }
  },

  tinybop: {
    id: 'tinybop',
    url: 'https://tinybop.com/apps',
    ages: '4-10',
    pricing: {
      en: '1-time (iOS) / Sub (Android)',
      it: 'Acquisto unico (iOS) / Abb. (Android)'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Tinybop Explorer\'s Library',
      it: 'Tinybop Explorer\'s Library'
    },
    name: {
      en: 'Tinybop Explorer\'s Library (The Earth, Human Body &amp; More)',
      it: 'Tinybop Explorer\'s Library (La Terra, Il Corpo Umano e Altre)'
    },
    tagline: {
      en: 'Interactive science models &amp; STEM sandboxes',
      it: 'Modelli scientifici interattivi e laboratori STEM'
    },
    pill: {
      en: 'Best Hands-On Science Sandboxes',
      it: 'Migliori laboratori scientifici interattivi'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 4-10' },
        { icon: 'fa-solid fa-tag', text: '1-Time (iOS) / Sub (Android)' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 4-10 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (iOS) / Abb. (Android)' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' }
      ]
    },
    paragraphs: {
      en: [
        'Brooklyn studio <a href="https://tinybop.com/apps" target="_blank" rel="noopener noreferrer">Tinybop</a> builds calm, dialogue-free interactive science models covering how volcanoes erupt in <em>The Earth</em>, how lungs breathe in <em>The Human Body</em>, or how levers work in <em>Simple Machines</em>. Standalone apps are available as one-time purchases on iOS, while Android uses the Explorer\'s Pass subscription.'
      ],
      it: [
        'Lo studio <a href="https://tinybop.com/apps" target="_blank" rel="noopener noreferrer">Tinybop</a> crea modelli scientifici interattivi senza dialoghi concitati per esplorare vulcani (<em>La Terra</em>), anatomia (<em>Il Corpo Umano</em>), piante o leve e carrucole (<em>Macchine Semplici</em>). Su iOS si acquistano singolarmente una tantum, mentre su Android usano l\'abbonamento Explorer\'s Pass.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No timers, quizzes, or fail states, letting curious kids test cause and effect deeply.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero cronometri o punteggi, così i bambini esplorano causa ed effetto senza ansia.'
    }
  },

  'thinkrolls-kq': {
    id: 'thinkrolls-kq',
    url: 'https://avokiddo.com/',
    ages: '4-9',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Thinkrolls: Kings &amp; Queens',
      it: 'Thinkrolls: Kings &amp; Queens'
    },
    name: {
      en: 'Thinkrolls: Kings &amp; Queens (by Avokiddo)',
      it: 'Thinkrolls: Kings &amp; Queens (Avokiddo)'
    },
    tagline: {
      en: '228 calm logic &amp; physics castle puzzles',
      it: '228 puzzle calmi di logica e fisica nei castelli'
    },
    pill: {
      en: 'Best Calm Logic &amp; Physics Puzzles',
      it: 'Migliori puzzle calmi di logica e fisica'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 4-9' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase' },
        { icon: 'fa-solid fa-chess-rook', text: '228 Offline Puzzles' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 4-9 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico' },
        { icon: 'fa-solid fa-chess-rook', text: '228 livelli offline' }
      ]
    },
    paragraphs: {
      en: [
        'Created by indie studio <a href="https://avokiddo.com/" target="_blank" rel="noopener noreferrer">Avokiddo</a>, <em>Thinkrolls: Kings &amp; Queens</em> blends gears, mirrors, bridges, and dragons across 228 handcrafted logic levels stored locally on your device, with separate Easy (ages 5-8) and Hard (8+) tracks.'
      ],
      it: [
        'Creata dallo studio indie <a href="https://avokiddo.com/" target="_blank" rel="noopener noreferrer">Avokiddo</a>, <em>Thinkrolls: Kings &amp; Queens</em> propone 228 rompicapi artigianali di logica e fisica tra ingranaggi, ponti e specchi, completamente offline su iOS e Android (con modalità distinta per 5-8 e 8+ anni).'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No countdown clocks and unlimited calm retries teach patient spatial reasoning.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero timer e tentativi illimitati allenano il ragionamento spaziale con serenità.'
    }
  },

  'pok-pok': {
    id: 'pok-pok',
    url: 'https://playpokpok.com/',
    ages: '2-7',
    pricing: {
      en: 'Subscription',
      it: 'Abbonamento'
    },
    offline: {
      en: 'Offline after update',
      it: 'Offline dopo il primo avvio'
    },
    shortName: {
      en: 'Pok Pok Playroom',
      it: 'Pok Pok Playroom'
    },
    name: {
      en: 'Pok Pok Playroom',
      it: 'Pok Pok Playroom'
    },
    tagline: {
      en: 'Calm Montessori sensory playroom',
      it: 'Giochi sensoriali calmi stile Montessori'
    },
    pill: {
      en: 'Best Calm Sensory Playroom (Ages 2-7)',
      it: 'Miglior gioco sensoriale calmo (2-7 anni)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 2-7' },
        { icon: 'fa-solid fa-tag', text: 'Subscription' },
        { icon: 'fa-solid fa-spa', text: 'Low-Stimulation' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 2-7 anni' },
        { icon: 'fa-solid fa-tag', text: 'Abbonamento' },
        { icon: 'fa-solid fa-spa', text: 'Bassa stimolazione' }
      ]
    },
    paragraphs: {
      en: [
        'Apple Design Award winner <a href="https://playpokpok.com/" target="_blank" rel="noopener noreferrer">Pok Pok</a> offers a gentle, wooden-toy digital playroom with marble runs, busy boards, quiet towns, and soft hand-recorded foley sounds.'
      ],
      it: [
        'Premiata con l\'Apple Design Award, <a href="https://playpokpok.com/" target="_blank" rel="noopener noreferrer">Pok Pok</a> ricrea la calma dei giochi in legno in formato digitale: tavole tattili, piste di biglie e città silenziose senza regole né punteggi.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No spoken instructions or loud music, so it plays peacefully even on mute.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero pubblicità e audio delicatissimo, perfetta anche a volume azzerato.'
    }
  },

  'montessori-crosswords': {
    id: 'montessori-crosswords',
    url: 'https://lescapadou.com/',
    ages: '3-8',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Montessori Crosswords (L\'Escapadou)',
      it: 'Montessori Crosswords (Inglese)'
    },
    name: {
      en: 'Montessori Crosswords / Words &amp; Phonics (by L\'Escapadou)',
      it: 'Montessori Crosswords / Words &amp; Phonics (L\'Escapadou)'
    },
    tagline: {
      en: 'Montessori Moveable Alphabet phonics &amp; spelling',
      it: 'Alfabeto mobile e fonetica Montessori (inglese)'
    },
    pill: {
      en: 'Best Classic Montessori Phonics',
      it: 'Migliore per la fonetica Montessori in inglese'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 3-8' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase' },
        { icon: 'fa-solid fa-spell-check', text: '320+ Word Combos' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 3-8 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico' },
        { icon: 'fa-solid fa-spell-check', text: '320+ parole inglesi' }
      ]
    },
    paragraphs: {
      en: [
        'Developed by indie studio <a href="https://lescapadou.com/" target="_blank" rel="noopener noreferrer">L\'Escapadou</a>, <em>Montessori Crosswords</em> (known as <em>Montessori Words &amp; Phonics</em> on Android) brings Maria Montessori\'s iconic Moveable Alphabet to screen with 320+ phonetic words across three progressive difficulty tiers.'
      ],
      it: [
        'Creata dallo studio indie <a href="https://lescapadou.com/" target="_blank" rel="noopener noreferrer">L\'Escapadou</a> (su Android come <em>Montessori Words &amp; Phonics</em>), porta sullo schermo l\'Alfabeto Mobile montessoriano per comporre oltre 320 parole fonetiche in inglese su 3 livelli progressivi, 100% offline.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No timers, no points, and 100% offline audio and letter manipulation.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero pubblicità, zero abbonamenti e apprendimento fonetico puro.'
    }
  },

  'word-wizard': {
    id: 'word-wizard',
    url: 'https://lescapadou.com/',
    ages: '3-8',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Word Wizard &amp; Writing Wizard',
      it: 'Word Wizard &amp; Writing Wizard (L\'Escapadou)'
    },
    name: {
      en: 'Word Wizard &amp; Writing Wizard (by L\'Escapadou)',
      it: 'Word Wizard &amp; Writing Wizard (L\'Escapadou)'
    },
    tagline: {
      en: 'Multilingual talking moveable alphabet &amp; letter tracing',
      it: 'Alfabeto parlante e pregrafismo in italiano e lingue'
    },
    pill: {
      en: 'Best Multilingual Montessori Literacy',
      it: 'Migliore per lettere e parole in italiano (Montessori)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 3-8' },
        { icon: 'fa-solid fa-language', text: 'EN, IT, FR, ES &amp; More' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 3-8 anni' },
        { icon: 'fa-solid fa-language', text: 'Italiano e altre lingue' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico, 100% offline' }
      ]
    },
    paragraphs: {
      en: [
        'French indie developer <a href="https://lescapadou.com/" target="_blank" rel="noopener noreferrer">L\'Escapadou</a> supports Italian, French, Spanish, German, and English in <em>Word Wizard</em> (a talking moveable alphabet that sounds out anything a child spells) and <em>Writing Wizard</em> (guided Montessori letter tracing) on iOS and Android.'
      ],
      it: [
        'Le app di <a href="https://lescapadou.com/" target="_blank" rel="noopener noreferrer">L\'Escapadou</a> (<em>Word Wizard</em> per comporre parole con sintesi vocale e <em>Writing Wizard</em> per il tracciamento guidato delle lettere) supportano pienamente l\'italiano oltre a inglese, francese, spagnolo e tedesco, 100% offline su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> True one-time purchase supporting bilingual literacy with customizable word lists.',
      it: '<strong>Perché piace alle famiglie:</strong> Acquisto unico senza pubblicità né login, fedele al materiale tattile Montessori.'
    }
  },

  'nighty-night': {
    id: 'nighty-night',
    url: 'https://www.foxandsheep.com/',
    ages: '1-5',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Nighty Night! (Fox &amp; Sheep)',
      it: 'Nighty Night! / Buonanotte! (Fox &amp; Sheep)'
    },
    name: {
      en: 'Nighty Night! (by Fox &amp; Sheep)',
      it: 'Nighty Night! / Buonanotte! (Fox &amp; Sheep)'
    },
    tagline: {
      en: 'Soothing bedtime picture book in 10+ languages',
      it: 'Storia interattiva della nanna in 10+ lingue'
    },
    pill: {
      en: 'Best Gentle Bedtime App (Ages 1-5)',
      it: 'Migliore app serale per la nanna (1-5 anni)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 1-5' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase' },
        { icon: 'fa-solid fa-moon', text: '100% Offline, 10+ Languages' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 1-5 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico' },
        { icon: 'fa-solid fa-moon', text: '100% offline, anche in italiano' }
      ]
    },
    paragraphs: {
      en: [
        'Created by Berlin studio <a href="https://www.foxandsheep.com/" target="_blank" rel="noopener noreferrer">Fox &amp; Sheep</a> with Oscar-nominated animator Heidi Wittlinger, <em>Nighty Night!</em> lets toddlers gently tap sleepy farm animals to turn off their lights at bedtime, narrated in 10+ languages including English, Italian, Spanish, French, and German.'
      ],
      it: [
        'Creata dallo studio berlinese <a href="https://www.foxandsheep.com/" target="_blank" rel="noopener noreferrer">Fox &amp; Sheep</a> con l\'illustratrice candidata all\'Oscar Heidi Wittlinger, <em>Buonanotte!</em> trasforma il momento di andare a dormire in un rituale dolce toccando le luci della fattoria, narrato anche in italiano e in oltre 10 lingue.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> The story naturally concludes once every animal falls asleep, making screen shut-off effortless.',
      it: '<strong>Perché piace alle famiglie:</strong> La storia si chiude naturalmente quando tutti gli animali dormono, evitando capricci.'
    }
  },

  'little-mouse': {
    id: 'little-mouse',
    url: 'https://littlemousesencyclopedia.com/',
    ages: '4-9',
    pricing: {
      en: 'One-time (~$4.99), zero IAP',
      it: 'Acquisto unico (~4,99 €), zero IAP'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Little Mouse\'s Encyclopedia',
      it: 'Little Mouse\'s Encyclopedia'
    },
    name: {
      en: 'Little Mouse\'s Encyclopedia (by Circus Atos)',
      it: 'Little Mouse\'s Encyclopedia (Circus Atos)'
    },
    tagline: {
      en: 'Hand-painted watercolor nature encyclopedia (160+ species, 15+ languages)',
      it: 'Enciclopedia ad acquerello della natura (160+ specie, 15+ lingue)'
    },
    pill: {
      en: 'Best Hand-Painted Watercolor Nature Encyclopedia',
      it: 'Migliore enciclopedia della natura ad acquerello'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 4-9' },
        { icon: 'fa-solid fa-tag', text: 'One-Time (~$4.99), Zero IAP' },
        { icon: 'fa-solid fa-leaf', text: '100% Offline, 15+ Languages' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 4-9 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~4,99 €), zero acquisti extra' },
        { icon: 'fa-solid fa-leaf', text: '100% offline, anche in italiano' }
      ]
    },
    paragraphs: {
      en: [
        'Created by indie studio <a href="https://littlemousesencyclopedia.com/" target="_blank" rel="noopener noreferrer">Circus Atos</a>, <em>Little Mouse\'s Encyclopedia</em> guides children alongside a curious mouse through four watercolor habitats (burrow, forest, pond, and garden) to discover 160+ real plants, fungi, insects, and woodland animals across 15+ languages on iOS and Android.'
      ],
      it: [
        'Firmata dallo studio indie <a href="https://littlemousesencyclopedia.com/" target="_blank" rel="noopener noreferrer">Circus Atos</a>, accompagna i bambini con un topolino curioso tra tana, bosco, stagno e giardino dipinti ad acquerello per scoprire oltre 160 specie reali in più di 15 lingue (incluso l\'italiano) su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Zero timers, zero ads, Apple\'s "Data Not Collected" privacy label, and tranquil acoustic nature sounds.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero timer, zero pubblicità, nessuna raccolta dati e suoni naturali delicatissimi.'
    }
  },

  'khan-academy-kids': {
    id: 'khan-academy-kids',
    url: 'https://learn.khanacademy.org/khan-academy-kids/',
    ages: '2-8',
    pricing: {
      en: '100% Free (Non-profit)',
      it: '100% gratis (no-profit)'
    },
    offline: {
      en: 'Offline library tab',
      it: 'Sezione libri e giochi offline'
    },
    shortName: {
      en: 'Khan Academy Kids',
      it: 'Khan Academy Kids'
    },
    name: {
      en: 'Khan Academy Kids',
      it: 'Khan Academy Kids'
    },
    tagline: {
      en: 'Complete non-profit preschool curriculum (in English)',
      it: 'Letture, logica e inglese gratuito (no-profit)'
    },
    pill: {
      en: 'Best 100% Free Non-Profit Learning App',
      it: 'Migliore app gratuita no-profit senza pubblicità'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 2-8' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Ads' },
        { icon: 'fa-solid fa-book-open', text: 'Offline Tab Included' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 2-8 anni' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero pubblicità' },
        { icon: 'fa-solid fa-book-open', text: 'Ottima per inglese e logica' }
      ]
    },
    paragraphs: {
      en: [
        'Funded as a non-profit by Khan Academy, <a href="https://learn.khanacademy.org/khan-academy-kids/" target="_blank" rel="noopener noreferrer">Khan Academy Kids</a> gives families thousands of reading, math, logic, and National Geographic Young Explorer books for free with zero ads and zero subscriptions on iOS and Android.'
      ],
      it: [
        'Finanziata senza scopo di lucro, <a href="https://learn.khanacademy.org/khan-academy-kids/" target="_blank" rel="noopener noreferrer">Khan Academy Kids</a> offre migliaia di libri illustrati, giochi di logica e prime letture in inglese senza mai mostrare pubblicità né chiedere abbonamenti, su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Truly non-profit with an offline Library tab and friendly, gentle animal guides.',
      it: '<strong>Perché piace alle famiglie:</strong> Davvero gratuita al 100%, perfetta anche per avvicinare i bambini all\'inglese.'
    }
  },

  'pbs-kids-games': {
    id: 'pbs-kids-games',
    url: 'https://pbskids.org/apps/',
    ages: '2-8',
    pricing: {
      en: '100% Free',
      it: '100% gratis'
    },
    offline: {
      en: 'Offline after download',
      it: 'Offline dopo download'
    },
    shortName: {
      en: 'PBS KIDS Games',
      it: 'PBS KIDS Games'
    },
    name: {
      en: 'PBS KIDS Games',
      it: 'PBS KIDS Games'
    },
    tagline: {
      en: '250+ ad-free educational mini-games',
      it: 'Oltre 250 giochi educativi senza pubblicità'
    },
    pill: {
      en: 'Best Free Public-Media Game Library',
      it: 'Migliore raccolta gratuita di giochi educativi'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 2-8' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Ads' },
        { icon: 'fa-solid fa-wifi', text: 'Offline Once Downloaded' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 2-8 anni' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero pubblicità' },
        { icon: 'fa-solid fa-wifi', text: 'Offline dopo il download' }
      ]
    },
    paragraphs: {
      en: [
        'Backed by public media, <a href="https://pbskids.org/apps/" target="_blank" rel="noopener noreferrer">PBS KIDS Games</a> offers 250+ literacy, math, science, and engineering games downloaded on demand with zero third-party ads or in-app purchases.'
      ],
      it: [
        'Sviluppata dalla rete pubblica PBS, <a href="https://pbskids.org/apps/" target="_blank" rel="noopener noreferrer">PBS KIDS Games</a> propone oltre 250 giochi educativi in inglese su scienze, logica e matematica senza pubblicità né acquisti interni.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Completely free, safe to hand over without worry of accidental purchases.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero costi nascosti e ambiente protetto da enti educativi.'
    }
  },

  'pbs-kids-video': {
    id: 'pbs-kids-video',
    url: 'https://pbskids.org/apps/',
    ages: '2-8',
    pricing: {
      en: '100% Free',
      it: '100% gratis'
    },
    offline: {
      en: 'Video streaming (US)',
      it: 'Streaming video (US)'
    },
    shortName: {
      en: 'PBS KIDS Video',
      it: 'PBS KIDS Video'
    },
    name: {
      en: 'PBS KIDS Video (Curated Calm Shows)',
      it: 'PBS KIDS Video'
    },
    tagline: {
      en: 'Curated ad-free public television episodes',
      it: 'Episodi educativi curati senza pubblicità'
    },
    pill: {
      en: 'Best Free Video Replacement',
      it: 'Migliore alternativa video gratuita'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 2-8' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Commercials' },
        { icon: 'fa-solid fa-tv', text: 'No Algorithmic Feeds' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 2-8 anni' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero spot' },
        { icon: 'fa-solid fa-tv', text: 'Nessun feed algoritmico' }
      ]
    },
    paragraphs: {
      en: [
        'If your family still wants a calm video option without user-uploaded clickbait or mid-roll ads, <a href="https://pbskids.org/apps/" target="_blank" rel="noopener noreferrer">PBS KIDS Video</a> features vetted slow-paced shows like <em>Daniel Tiger</em> and <em>Wild Kratts</em> completely free.'
      ],
      it: [
        'Per chi cerca video selezionati senza pubblicità né algoritmi incontrollati, <a href="https://pbskids.org/apps/" target="_blank" rel="noopener noreferrer">PBS KIDS Video</a> offre programmi educativi controllati gratuitamente.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No open search bar leading down strange rabbit holes.',
      it: '<strong>Perché piace alle famiglie:</strong> Catalogo editoriale controllato, senza video caricati da sconosciuti.'
    }
  },

  'raiplay-yoyo': {
    id: 'raiplay-yoyo',
    url: 'https://www.raiplayyoyo.it/',
    ages: '2-8',
    pricing: {
      en: '100% Free',
      it: '100% gratis'
    },
    offline: {
      en: 'Streaming (Wi-Fi)',
      it: 'Streaming (Wi-Fi)'
    },
    shortName: {
      en: 'RaiPlay Yoyo',
      it: 'RaiPlay Yoyo'
    },
    name: {
      en: 'RaiPlay Yoyo',
      it: 'RaiPlay Yoyo'
    },
    tagline: {
      en: 'Safe Italian public-TV kids catalog, zero ads',
      it: 'Cartoni Rai selezionati in italiano senza spot'
    },
    pill: {
      en: 'Best Safe Italian Video Alternative',
      it: 'Migliore alternativa video sicura in italiano'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 2-8' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Ads' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 2-8 anni' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero pubblicità' },
        { icon: 'fa-solid fa-shield-halved', text: 'Catalogo Rai selezionato' }
      ]
    },
    paragraphs: {
      en: [
        'Italy\'s public broadcaster kids app <a href="https://www.raiplayyoyo.it/" target="_blank" rel="noopener noreferrer">RaiPlay Yoyo</a> offers curated, ad-free cartoons in Italian with no algorithmic rabbit holes.'
      ],
      it: [
        'Se desideri comunque proporre qualche cartone selezionato in italiano senza spot né video caricati da sconosciuti, <a href="https://www.raiplayyoyo.it/" target="_blank" rel="noopener noreferrer">RaiPlay Yoyo</a> offre il catalogo pubblico Rai senza pubblicità né consigli algoritmici incontrollati.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Curated programming without third-party ads or autoplay traps.',
      it: '<strong>Perché piace alle famiglie:</strong> Programmazione curata senza interruzioni pubblicitarie né video casuali.'
    }
  },

  'hidden-folks': {
    id: 'hidden-folks',
    url: 'https://hiddenfolks.com/',
    ages: '4-10+',
    pricing: {
      en: 'One-time (~$3.99-$4.99)',
      it: 'Acquisto unico (~3,99-4,99 €)'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Hidden Folks',
      it: 'Hidden Folks'
    },
    name: {
      en: 'Hidden Folks (by Adriaan de Jongh)',
      it: 'Hidden Folks (Adriaan de Jongh)'
    },
    tagline: {
      en: 'Hand-drawn seek-and-find with zero timers',
      it: 'Mondi disegnati a mano cerca-e-trova senza timer'
    },
    pill: {
      en: 'Best Hand-Drawn Interactive Seek-and-Find',
      it: 'Miglior gioco illustrato cerca-e-trova in famiglia'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 4-10+' },
        { icon: 'fa-solid fa-tag', text: 'One-Time (~$3.99-$4.99), Zero IAP' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 4-10+ anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~3,99-4,99 €), zero extra' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' }
      ]
    },
    paragraphs: {
      en: [
        'Hand-illustrated in crisp black and white by Adriaan de Jongh and Sylvain Tegroeg, <a href="https://hiddenfolks.com/" target="_blank" rel="noopener noreferrer">Hidden Folks</a> turns bustling miniature campsites, forests, and cities into tactile puzzle worlds where kids unzip tents, cut hedges, and roll blinds to uncover hidden characters, backed by 2,000+ hilarious mouth-made sound effects.'
      ],
      it: [
        'Disegnato a mano in bianco e nero da Adriaan de Jongh e Sylvain Tegroeg, <a href="https://hiddenfolks.com/" target="_blank" rel="noopener noreferrer">Hidden Folks</a> trasforma boschi, campeggi e città in miniatura in tavole interattive dove aprire tende, sollevare tapparelle e scovare personaggi nascosti, con oltre 2.000 buffi effetti sonori registrati a bocca dagli autori.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Completely offline on iOS and Android with zero timers, zero ads, and wonderful side-by-side play.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero cronometri, zero pubblicità su iOS e Android, godibile anche in completo silenzio.'
    }
  },

  scratchjr: {
    id: 'scratchjr',
    url: 'https://www.scratchjr.org/',
    ages: '5-7',
    pricing: {
      en: '100% Free',
      it: '100% gratis'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'ScratchJr',
      it: 'ScratchJr'
    },
    name: {
      en: 'ScratchJr',
      it: 'ScratchJr'
    },
    tagline: {
      en: 'Visual block coding &amp; animated storytelling',
      it: 'Creazione di storie animate e primo coding visivo'
    },
    pill: {
      en: 'Best Free Creative Storytelling &amp; Coding App',
      it: 'Migliore app per creare storie animate gratis'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 5-7' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Ads' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 5-7 anni' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero pubblicità' }
      ]
    },
    paragraphs: {
      en: [
        'Developed by MIT Media Lab and Tufts University, <a href="https://www.scratchjr.org/" target="_blank" rel="noopener noreferrer">ScratchJr</a> lets pre-readers snap colorful programming blocks together to animate characters, record their own voices, and direct short interactive stories offline on iOS and Android.'
      ],
      it: [
        'Creata da MIT Media Lab e Tufts University, <a href="https://www.scratchjr.org/" target="_blank" rel="noopener noreferrer">ScratchJr</a> permette ai bambini di combinare blocchi visivi senza bisogno di leggere per creare storie animate e mini-giochi su iOS e Android, 100% offline e anche in italiano.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> 100% free with zero accounts and zero ads, turning passive screen time into active authorship.',
      it: '<strong>Perché piace alle famiglie:</strong> Trasforma lo schermo da visione passiva a narrazione attiva senza alcun costo.'
    }
  },

  scratch: {
    id: 'scratch',
    url: 'https://scratch.mit.edu/',
    ages: '8-16',
    pricing: {
      en: '100% Free (MIT Non-profit)',
      it: '100% gratis (MIT no-profit)'
    },
    offline: {
      en: 'Web / tablet, zero ads',
      it: 'Web e tablet, zero pubblicità'
    },
    shortName: {
      en: 'Scratch (MIT)',
      it: 'Scratch (MIT)'
    },
    name: {
      en: 'Scratch (MIT)',
      it: 'Scratch (MIT)'
    },
    tagline: {
      en: 'Creative coding, games &amp; interactive animations',
      it: 'Coding creativo per costruire giochi e animazioni'
    },
    pill: {
      en: 'Best Free Creative Coding Platform (Ages 8+)',
      it: 'Migliore piattaforma gratuita di coding (8+ anni)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 8-16' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Ads' },
        { icon: 'fa-solid fa-code', text: 'Interactive Projects' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 8-16 anni' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero pubblicità' },
        { icon: 'fa-solid fa-code', text: 'Progetti interattivi' }
      ]
    },
    paragraphs: {
      en: [
        'Once kids outgrow ScratchJr, MIT\'s <a href="https://scratch.mit.edu/" target="_blank" rel="noopener noreferrer">Scratch</a> empowers older elementary kids to build full games, interactive comics, and science simulations with zero ads and zero subscription paywalls.'
      ],
      it: [
        'Quando <em>ScratchJr</em> diventa stretto, <a href="https://scratch.mit.edu/" target="_blank" rel="noopener noreferrer">Scratch</a> del MIT permette di creare veri giochi, storie interattive e simulazioni scientifiche in italiano, gratis e senza pubblicità.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Shifts kids from passive consumers into confident digital creators.',
      it: '<strong>Perché piace alle famiglie:</strong> Porta i ragazzi dalla fruizione passiva alla progettazione attiva.'
    }
  },

  'monument-valley': {
    id: 'monument-valley',
    url: 'https://www.monumentvalleygame.com/',
    ages: '7+',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Monument Valley',
      it: 'Monument Valley'
    },
    name: {
      en: 'Monument Valley',
      it: 'Monument Valley'
    },
    tagline: {
      en: 'Escher-inspired peaceful optical puzzle art',
      it: 'Architetture impossibili e puzzle visivi sereni'
    },
    pill: {
      en: 'Best Artistic Optical Puzzle for Older Kids',
      it: 'Miglior puzzle visivo artistico per famiglie'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 7+' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 7+ anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico' },
        { icon: 'fa-solid fa-wifi', text: '100% offline' }
      ]
    },
    paragraphs: {
      en: [
        '<a href="https://www.monumentvalleygame.com/" target="_blank" rel="noopener noreferrer">Monument Valley</a> combines Escher-like impossible architecture with serene acoustic music. There are no timers and no combat, making it deeply calming to solve side by side on iOS and Android.'
      ],
      it: [
        '<a href="https://www.monumentvalleygame.com/" target="_blank" rel="noopener noreferrer">Monument Valley</a> unisce geometrie impossibili ispirate a Escher a una colonna sonora rilassante. Zero timer e zero combattimenti, ideale per ragionare insieme su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Works wonderfully with headphones or on quiet volume while travelling.',
      it: '<strong>Perché piace alle famiglie:</strong> Ritmo contemplativo perfetto in viaggio, in treno o nei pomeriggi di pioggia.'
    }
  },

  'tayasui-sketches': {
    id: 'tayasui-sketches',
    url: 'https://tayasui.com/sketches/',
    ages: '5-12',
    pricing: {
      en: 'Free base + Pro (iOS / Android)',
      it: 'Gratis base + Pro (iOS / Android)'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Tayasui Sketches School',
      it: 'Tayasui Sketches School'
    },
    name: {
      en: 'Tayasui Sketches School',
      it: 'Tayasui Sketches School'
    },
    tagline: {
      en: 'Clean watercolor &amp; pencil digital sketchbook',
      it: 'Album da disegno con acquerelli e matite realistiche'
    },
    pill: {
      en: 'Best Clean Digital Sketchbook',
      it: 'Miglior album da disegno digitale'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 5-12' },
        { icon: 'fa-solid fa-palette', text: '100% Silent Creative Canvas' },
        { icon: 'fa-solid fa-tag', text: 'Free Base + Pro (iOS / Android)' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 5-12 anni' },
        { icon: 'fa-solid fa-palette', text: '100% silenziosa e offline' },
        { icon: 'fa-solid fa-tag', text: 'Gratis base + Pro (iOS / Android)' }
      ]
    },
    paragraphs: {
      en: [
        '<a href="https://tayasui.com/sketches/" target="_blank" rel="noopener noreferrer">Tayasui Sketches School</a> (on iOS/iPadOS, with <em>Tayasui Sketches</em> on Android) gives kids realistic watercolor brushes, pencils, and clean blank paper with zero flashing ads or noisy timers.'
      ],
      it: [
        '<a href="https://tayasui.com/sketches/" target="_blank" rel="noopener noreferrer">Tayasui Sketches School</a> (su iOS/iPadOS, con la versione sorella <em>Tayasui Sketches</em> su Android) mette a disposizione pennelli ad acquerello, pastelli e matite su foglio pulito senza banner né distrazioni.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Completely silent for restaurants and inspiring for drawing wildlife seen outdoors.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero rumori al ristorante e stimola l\'osservazione disegnando dal vivo.'
    }
  },

  seek: {
    id: 'seek',
    url: 'https://www.inaturalist.org/pages/seek_app',
    ages: '5-12+ (or 4-9+)',
    pricing: {
      en: '100% Free (Non-profit)',
      it: '100% gratis (no-profit)'
    },
    offline: {
      en: 'Offline species camera, zero ads',
      it: 'Riconoscimento offline, zero pubblicità'
    },
    shortName: {
      en: 'Seek by iNaturalist',
      it: 'Seek by iNaturalist'
    },
    name: {
      en: 'Seek by iNaturalist',
      it: 'Seek by iNaturalist'
    },
    tagline: {
      en: 'Zero-account outdoor camera species identifier',
      it: 'Riconoscimento offline di piante e animali senza account'
    },
    pill: {
      en: 'Best Free Privacy-First Outdoor Field Guide',
      it: 'La migliore guida gratuita per riconoscere piante e animali'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 4-12+ (with Parent)' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Account' },
        { icon: 'fa-solid fa-camera', text: 'Offline Image ID' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 4-12+ anni (con adulto)' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero account' },
        { icon: 'fa-solid fa-camera', text: 'Anche offline in passeggiata' }
      ]
    },
    paragraphs: {
      en: [
        'Created by the California Academy of Sciences and National Geographic, <a href="https://www.inaturalist.org/pages/seek_app" target="_blank" rel="noopener noreferrer">Seek by iNaturalist</a> lets families point a camera at leaves, flowers, fungi, and insects to identify real species offline in multiple languages (including English and Italian) with zero registration and zero user tracking.'
      ],
      it: [
        'Creata da California Academy of Sciences e National Geographic, <a href="https://www.inaturalist.org/pages/seek_app" target="_blank" rel="noopener noreferrer">Seek by iNaturalist</a> riconosce dal vivo piante, insetti, funghi e uccelli anche offline su iOS e Android, in italiano e altre lingue, senza account né pubblicità.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Screen time that directly sends children outside to observe real nature.',
      it: '<strong>Perché piace alle famiglie:</strong> Trasforma ogni passeggiata al parco in una scoperta scientifica all\'aperto.'
    }
  },

  'lumino-city': {
    id: 'lumino-city',
    url: 'https://www.stateofplaygames.com/luminocity',
    ages: '7-10+',
    pricing: {
      en: 'One-time (~$4.99), zero IAP',
      it: 'Acquisto unico (~4,99 €), zero IAP'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Lumino City',
      it: 'Lumino City'
    },
    name: {
      en: 'Lumino City (by State of Play Games)',
      it: 'Lumino City (State of Play Games)'
    },
    tagline: {
      en: 'Handcrafted real paper-model engineering puzzle adventure',
      it: 'Avventura logica costruita a mano in carta e luci reali'
    },
    pill: {
      en: 'Best Handcrafted Paper-Craft Adventure',
      it: 'Migliore avventura artigianale di logica e carta'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 7-10+' },
        { icon: 'fa-solid fa-tag', text: 'One-Time (~$4.99), Zero IAP' },
        { icon: 'fa-solid fa-lightbulb', text: '100% Offline, Mechanical Puzzles' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 7-10+ anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~4,99 €), zero acquisti extra' },
        { icon: 'fa-solid fa-lightbulb', text: '100% offline, enigmi meccanici' }
      ]
    },
    paragraphs: {
      en: [
        'Every scene inside <a href="https://www.stateofplaygames.com/luminocity" target="_blank" rel="noopener noreferrer">Lumino City</a> was physically built by hand from paper, cardboard, miniature motors, and real lights before being filmed. Older kids explore the vertical city solving calm solar, waterwheel, and mechanical puzzles on iOS and Android.'
      ],
      it: [
        'L\'intera città di <a href="https://www.stateofplaygames.com/luminocity" target="_blank" rel="noopener noreferrer">Lumino City</a> è stata costruita fisicamente a mano con carta, cartoncino, motorini e micro-luci reali: i ragazzi risolvono enigmi meccanici tra mulini e pannelli solari senza timer né pubblicità su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Genuine artistic craft, patient logic, and one transparent purchase.',
      it: '<strong>Perché piace alle famiglie:</strong> Artigianato visivo straordinario che premia l\'osservazione e la logica.'
    }
  },

  merlin: {
    id: 'merlin',
    url: 'https://www.merlinbirds.org/download/',
    ages: '5-12+',
    pricing: {
      en: '100% Free (Cornell Lab)',
      it: '100% gratis (Cornell Lab)'
    },
    offline: {
      en: 'Offline Bird Packs, zero ads',
      it: 'Pacchetti regionali offline, zero pubblicità'
    },
    shortName: {
      en: 'Merlin Bird ID',
      it: 'Merlin Bird ID'
    },
    name: {
      en: 'Merlin Bird ID (Cornell Lab of Ornithology)',
      it: 'Merlin Bird ID (Cornell Lab of Ornithology)'
    },
    tagline: {
      en: 'Listen &amp; identify real backyard and park birds',
      it: 'Riconosci uccelli dal canto e dalle foto in natura'
    },
    pill: {
      en: 'Best Free Real-World Birdwatching Companion',
      it: 'La migliore guida gratuita per riconoscere gli uccelli'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 5-12+' },
        { icon: 'fa-solid fa-tag', text: '100% Free, Zero Ads' },
        { icon: 'fa-solid fa-feather', text: 'Sound &amp; Photo ID' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 5-12+ anni' },
        { icon: 'fa-solid fa-tag', text: '100% gratis, zero pubblicità' },
        { icon: 'fa-solid fa-feather', text: 'Riconoscimento dal canto' }
      ]
    },
    paragraphs: {
      en: [
        'Created by the Cornell Lab of Ornithology, <a href="https://www.merlinbirds.org/download/" target="_blank" rel="noopener noreferrer">Merlin Bird ID</a> turns a park bench into a quiet listening game: children hold a device silently to see which real songbirds are singing overhead, using downloadable offline regional bird packs.'
      ],
      it: [
        'Creata dal Cornell Lab of Ornithology, <a href="https://www.merlinbirds.org/download/" target="_blank" rel="noopener noreferrer">Merlin Bird ID</a> trasforma il giardino o il parco in un gioco di ascolto silenzioso per identificare gli uccelli dal canto o dalle foto anche offline dopo aver scaricato il pacchetto regionale, con nomi e schede in italiano.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Completely non-commercial science outreach that nurtures quiet observation.',
      it: '<strong>Perché piace alle famiglie:</strong> Progetto universitario gratuito che allena l\'attenzione e la calma all\'aperto.'
    }
  },

  'wwf-together': {
    id: 'wwf-together',
    url: 'https://www.worldwildlife.org/pages/wwf-together-app',
    ages: '6-12',
    pricing: {
      en: '100% Free (iOS / iPadOS only)',
      it: '100% gratis (solo iOS / iPadOS)'
    },
    offline: {
      en: 'Offline once downloaded, zero ads',
      it: 'Offline dopo il download, zero pubblicità'
    },
    shortName: {
      en: 'WWF Together',
      it: 'WWF Together'
    },
    name: {
      en: 'WWF Together (iOS / iPadOS)',
      it: 'WWF Together (solo iOS / iPadOS)'
    },
    tagline: {
      en: 'Interactive endangered species &amp; conservation stories',
      it: 'Schede interattive e origami sulle specie protette'
    },
    pill: {
      en: 'Best Free Conservation Explorer (iOS / iPadOS)',
      it: 'Migliore app gratuita sulla tutela ambientale (iOS)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 6-12' },
        { icon: 'fa-solid fa-tag', text: '100% Free (iOS / iPadOS Only)' },
        { icon: 'fa-solid fa-paw', text: 'Offline Once Downloaded' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 6-12 anni' },
        { icon: 'fa-solid fa-tag', text: '100% gratis (solo iOS / iPadOS)' },
        { icon: 'fa-solid fa-paw', text: 'Offline dopo il download' }
      ]
    },
    paragraphs: {
      en: [
        'Designed on iOS/iPadOS by World Wildlife Fund, <a href="https://www.worldwildlife.org/pages/wwf-together-app" target="_blank" rel="noopener noreferrer">WWF Together</a> invites children to unfold origami stories about pandas, sea turtles, whales, and tigers with photography and conservation facts (free with zero ads; note that the app is available on Apple iPhone/iPad, no longer on Google Play).'
      ],
      it: [
        'Disponibile gratuitamente su App Store per iPhone e iPad (non più su Google Play), <a href="https://www.worldwildlife.org/pages/wwf-together-app" target="_blank" rel="noopener noreferrer">WWF Together</a> racconta la vita e la salvaguardia di specie simbolo come panda, tartarughe marine, balene e tigri con storie interattive e zero pubblicità.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Gorgeous photography and empathy-building conservation stories completely ad-free.',
      it: '<strong>Perché piace alle famiglie:</strong> Fotografie meravigliose che educano al rispetto degli ecosistemi.'
    }
  },

  botanicula: {
    id: 'botanicula',
    url: 'https://amanita-design.net/games/botanicula.html',
    ages: '6-10+',
    pricing: {
      en: 'One-time (~$6.99), zero IAP',
      it: 'Acquisto unico (~6,99 €), zero extra'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Botanicula',
      it: 'Botanicula'
    },
    name: {
      en: 'Botanicula (by Amanita Design)',
      it: 'Botanicula (Amanita Design)'
    },
    tagline: {
      en: 'Hand-illustrated tree-world adventure &amp; tiny wildlife',
      it: 'Avventura illustrata a mano tra rami e piccoli animali'
    },
    pill: {
      en: 'Best Hand-Illustrated Forest Story Adventure',
      it: 'Migliore avventura naturalistica illustrata a mano'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 6-10+' },
        { icon: 'fa-solid fa-tag', text: 'One-Time (~$6.99), Zero IAP' },
        { icon: 'fa-solid fa-tree', text: '100% Offline, Wordless Story' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 6-10+ anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~6,99 €), zero extra' },
        { icon: 'fa-solid fa-tree', text: '100% offline, senza testo' }
      ]
    },
    paragraphs: {
      en: [
        'Created by Czech indie studio <a href="https://amanita-design.net/games/botanicula.html" target="_blank" rel="noopener noreferrer">Amanita Design</a>, <em>Botanicula</em> follows five charming tree creatures journeying across the branches of a giant living tree to save its last seed, brimming with hundreds of whimsical bugs, birds, and botanical surprises on iOS and Android.'
      ],
      it: [
        'Capolavoro dello studio indipendente <a href="https://amanita-design.net/games/botanicula.html" target="_blank" rel="noopener noreferrer">Amanita Design</a>, segue cinque minuscole creature in viaggio tra i rami di un grande albero per salvarne l\'ultimo seme, tra centinaia di insetti e piante interattive, zero testo, zero timer e acquisto unico su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No timers, no reading barriers, and an enchanting acoustic soundtrack by DVA.',
      it: '<strong>Perché piace alle famiglie:</strong> Ritmo poetico e colonna sonora acustica indimenticabile, priva di pubblicità.'
    }
  },

  prune: {
    id: 'prune',
    url: 'https://prunegame.com/',
    ages: '6-10+',
    pricing: {
      en: 'One-time (~$3.99-$4.99)',
      it: 'Acquisto unico (~3,99-4,99 €)'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Prune',
      it: 'Prune'
    },
    name: {
      en: 'Prune (by Joel McDonald)',
      it: 'Prune (Joel McDonald)'
    },
    tagline: {
      en: 'Meditative minimalist tree-growing puzzle',
      it: 'Coltivare e potare alberi zen verso la luce'
    },
    pill: {
      en: 'Best Meditative Low-Stimulation Puzzle',
      it: 'Miglior puzzle meditativo senza rumore'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 6-10+' },
        { icon: 'fa-solid fa-tag', text: 'One-Time (~$3.99-$4.99), Zero IAP' },
        { icon: 'fa-solid fa-tree', text: '100% Offline, Calm Audio' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 6-10+ anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~3,99-4,99 €), zero extra' },
        { icon: 'fa-solid fa-tree', text: '100% offline, arte minimalista' }
      ]
    },
    paragraphs: {
      en: [
        'Created by independent designer Joel McDonald, <a href="https://prunegame.com/" target="_blank" rel="noopener noreferrer">Prune</a> is often described as a love letter to trees: with gentle finger swipes children shape a growing tree past shadows toward sunlight on iOS and Android, completely ad-free and unhurried.'
      ],
      it: [
        'Sviluppata dal designer indie Joel McDonald, <a href="https://prunegame.com/" target="_blank" rel="noopener noreferrer">Prune</a> è definita una lettera d\'amore agli alberi: con gesti lenti del dito si guida un albero a crescere verso la luce potando i rami superflui, su iOS e Android senza pubblicità né timer.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Quiet ambient sound and slow, meditative pacing calm restless minds.',
      it: '<strong>Perché piace alle famiglie:</strong> Musica ambientale delicata e ritmo contemplativo che abbassano subito l\'agitazione.'
    }
  },

  'star-walk-kids': {
    id: 'star-walk-kids',
    url: 'https://vitotechnology.com/apps/star-walk-kids',
    ages: '5-11',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: 'Works offline outdoors, zero ads',
      it: 'Funziona offline, zero pubblicità'
    },
    shortName: {
      en: 'Star Walk Kids',
      it: 'Star Walk Kids'
    },
    name: {
      en: 'Star Walk Kids (Vito Technology)',
      it: 'Star Walk Kids (Vito Technology)'
    },
    tagline: {
      en: 'Interactive sky map for planets &amp; constellations',
      it: 'Atlante interattivo di pianeti e costellazioni'
    },
    pill: {
      en: 'Best Pay-Once Astronomy App for Kids',
      it: 'Migliore app di astronomia ad acquisto unico'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 5-11' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase, Zero Ads' },
        { icon: 'fa-solid fa-moon', text: 'Offline Sky Map' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 5-11 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico, zero pubblicità' },
        { icon: 'fa-solid fa-moon', text: 'Mappa celeste offline' }
      ]
    },
    paragraphs: {
      en: [
        'Created by Vito Technology, <a href="https://vitotechnology.com/apps/star-walk-kids" target="_blank" rel="noopener noreferrer">Star Walk Kids</a> turns stargazing in the backyard into a magical astronomy lesson: children point the tablet skyward to identify constellations, planets, and satellites offline with zero ads or subscriptions on iOS and Android.'
      ],
      it: [
        'Creata da Vito Technology, <a href="https://vitotechnology.com/apps/star-walk-kids" target="_blank" rel="noopener noreferrer">Star Walk Kids</a> permette ai bambini di puntare il tablet verso il cielo per riconoscere pianeti, costellazioni e satelliti con spiegazioni narrate e illustrate anche in italiano, con acquisto unico e zero pubblicità su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No accounts, no tracking, and sparks unforgettable evening sky conversations.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero account o abbonamenti mensili, perfetta per osservare le stelle insieme la sera.'
    }
  },

  minibombo: {
    id: 'minibombo',
    url: 'https://www.minibombo.it/',
    ages: '2-6',
    pricing: {
      en: 'One-time (~$2.99 each), zero IAP',
      it: 'Acquisto unico (~2,99 € cad.), zero extra'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Minibombo Picture-Book Apps',
      it: 'App Minibombo'
    },
    name: {
      en: 'Minibombo Apps (The White Book, Shapes at Play, Shake the Tree!)',
      it: 'App Minibombo (Il libro bianco, Forme in gioco, Dalla chioma)'
    },
    tagline: {
      en: 'Italian indie picture-book apps (no menus, no ads)',
      it: 'Albi illustrati interattivi italiani senza menu né pubblicità'
    },
    pill: {
      en: 'Best Handcrafted Picture-Book Apps (Ages 2-6)',
      it: 'Migliori albi illustrati indie italiani (2-6 anni)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 2-6' },
        { icon: 'fa-solid fa-tag', text: 'One-Time (~$2.99), Zero IAP' },
        { icon: 'fa-solid fa-book', text: '100% offline, iOS e Android' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 2-6 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~2,99 €), zero extra' },
        { icon: 'fa-solid fa-book', text: '100% offline, iOS e Android' }
      ]
    },
    paragraphs: {
      en: [
        'Created by independent Italian children\'s publisher <a href="https://www.minibombo.it/" target="_blank" rel="noopener noreferrer">Minibombo</a> (developed with TIWI), award-winning picture-book apps like <em>The White Book</em>, <em>Shapes at Play</em>, and <em>Shake the Tree!</em> strip away confusing menus, timers, and ads for calm, playful co-discovery on iOS and Android (~$2.99 one-time each).'
      ],
      it: [
        'Ideate dalla casa editrice indipendente italiana <a href="https://www.minibombo.it/" target="_blank" rel="noopener noreferrer">Minibombo</a> (con lo studio TIWI), app premiate come <em>Il libro bianco</em>, <em>Forme in gioco</em> e <em>Dalla chioma</em> eliminano menu complessi, timer e pubblicità per offrire brevi esperienze poetiche da vivere insieme su iOS e Android (~2,99 € una tantum).'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Short, joyful picture-book interactions built for shared parent-child giggles with zero subscription lock-in.',
      it: '<strong>Perché piace alle famiglie:</strong> Estetica pulita, zero abbonamenti e tempi misurati apposta per la prima infanzia.'
    }
  },

  'stack-countries': {
    id: 'stack-countries',
    url: 'https://dan-russell-pinson.com/my-games/',
    ages: '6-12',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Stack the Countries',
      it: 'Stack the Countries'
    },
    name: {
      en: 'Stack the Countries &amp; Stack the States',
      it: 'Stack the Countries'
    },
    tagline: {
      en: 'Playful world geography, capitals &amp; borders',
      it: 'Geografia del mondo con capitali, bandiere e confini'
    },
    pill: {
      en: 'Best Hands-On World Geography App',
      it: 'Migliore app giocosa di geografia mondiale'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 6-12' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase, Zero Ads' },
        { icon: 'fa-solid fa-earth-americas', text: '100% Offline' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 6-12 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico, zero pubblicità' },
        { icon: 'fa-solid fa-earth-americas', text: '100% Offline' }
      ]
    },
    paragraphs: {
      en: [
        'Created by indie teacher-developer Dan Russell-Pinson, <a href="https://dan-russell-pinson.com/my-games/" target="_blank" rel="noopener noreferrer">Stack the Countries</a> turns capitals, flags, borders, and continents into a physics-stacking game that works 100% offline with zero ads on iOS and Android.'
      ],
      it: [
        'Creata dall\'insegnante indie Dan Russell-Pinson, <a href="https://dan-russell-pinson.com/my-games/" target="_blank" rel="noopener noreferrer">Stack the Countries</a> trasforma capitali, confini e bandiere in un gioco di fisica divertente su iOS e Android (con interfaccia in inglese, zero pubblicità e 100% offline).'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Turns dry map memorization into tactile spatial play without monthly fees.',
      it: '<strong>Perché piace alle famiglie:</strong> Unisce ripasso geografico e logica spaziale senza abbonamenti.'
    }
  },

  'dna-play': {
    id: 'dna-play',
    url: 'https://www.avokiddo.com/',
    ages: '4-9',
    pricing: {
      en: 'One-time purchase, zero IAP',
      it: 'Acquisto unico, zero extra'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'DNA Play',
      it: 'DNA Play (Avokiddo)'
    },
    name: {
      en: 'DNA Play (by Avokiddo)',
      it: 'DNA Play (Avokiddo)'
    },
    tagline: {
      en: 'Hands-on genetics &amp; life science lab',
      it: 'Laboratorio creativo di genetica e biologia'
    },
    pill: {
      en: 'Best Hands-On Genetics &amp; Biology Sandbox',
      it: 'Miglior laboratorio creativo di biologia e DNA'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 4-9' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase, Zero IAP' },
        { icon: 'fa-solid fa-dna', text: '100% Offline, Life Science' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 4-9 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico, zero extra' },
        { icon: 'fa-solid fa-dna', text: '100% offline, biologia interattiva' }
      ]
    },
    paragraphs: {
      en: [
        'Crafted by indie studio <a href="https://www.avokiddo.com/" target="_blank" rel="noopener noreferrer">Avokiddo</a>, <em>DNA Play</em> introduces real biology through joyful experimentation: children assemble and remix DNA puzzles on iOS and Android to watch in real time how genes transform eyes, wings, horns, and abilities.'
      ],
      it: [
        'Firmata dallo studio indie <a href="https://www.avokiddo.com/" target="_blank" rel="noopener noreferrer">Avokiddo</a> su iOS e Android senza abbonamenti né pubblicità, <em>DNA Play</em> introduce i bambini ai meccanismi della genetica assemblando catene di DNA e osservando subito come cambiano forme e caratteristiche delle creature.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Transparent single purchase with zero subscriptions, sparking early biology curiosity.',
      it: '<strong>Perché piace alle famiglie:</strong> Acquisto unico senza costi nascosti per esplorare la scienza della vita.'
    }
  },

  'gus-on-the-go': {
    id: 'gus-on-the-go',
    url: 'https://www.gusonthego.com/',
    ages: '3-7',
    pricing: {
      en: 'One-time per language',
      it: 'Acquisto unico per lingua'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Gus on the Go',
      it: 'Gus on the Go'
    },
    name: {
      en: 'Gus on the Go',
      it: 'Gus on the Go'
    },
    tagline: {
      en: '30+ calm single-language vocabulary apps',
      it: '30+ app tematiche senza abbonamento (inglese, spagnolo...)'
    },
    pill: {
      en: 'Best Pay-Once Vocabulary Builder (30+ Languages)',
      it: 'Miglior vocabolario multilingua ad acquisto unico'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 3-7' },
        { icon: 'fa-solid fa-language', text: '30+ Languages' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Per Language' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 3-7 anni' },
        { icon: 'fa-solid fa-language', text: 'Oltre 30 lingue disponibili' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico per lingua' }
      ]
    },
    paragraphs: {
      en: [
        'An independent family favorite, <a href="https://www.gusonthego.com/" target="_blank" rel="noopener noreferrer">Gus on the Go</a> publishes separate offline apps for 30+ languages (English, Italian, Spanish, French, Mandarin, Hebrew, Greek, and more) with clear native pronunciation of animals, numbers, food, and clothes.'
      ],
      it: [
        'Molto apprezzata dalle famiglie bilingui, <a href="https://www.gusonthego.com/" target="_blank" rel="noopener noreferrer">Gus on the Go</a> offre oltre 30 app dedicate alle singole lingue (inglese, francese, spagnolo, cinese, ebraico e altre) con pronuncia nativa su animali, cibo e numeri, 100% offline e senza abbonamenti mensili.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> No monthly commitment, zero ads, and focused early vocabulary.',
      it: '<strong>Perché piace alle famiglie:</strong> Zero abbonamenti, zero pubblicità e lezioni brevi per la prima infanzia.'
    }
  },

  studycat: {
    id: 'studycat',
    url: 'https://studycat.com/',
    ages: '3-8',
    pricing: {
      en: 'Free trial + subscription',
      it: 'Prova gratis + abbonamento'
    },
    offline: {
      en: 'Offline lessons, zero ads',
      it: 'Lezioni offline, zero pubblicità'
    },
    shortName: {
      en: 'Studycat (English / Spanish / French / German / Chinese)',
      it: 'Studycat (Fun English, Spanish, French, German, Chinese)'
    },
    name: {
      en: 'Studycat (English, Spanish, French, German &amp; Chinese)',
      it: 'Studycat (Fun English, Spanish, French, German, Chinese)'
    },
    tagline: {
      en: 'Playful full-immersion courses for 5 languages',
      it: 'Corsi giocosi a immersione in 5 lingue'
    },
    pill: {
      en: 'Best Structured Full-Immersion Course',
      it: 'Miglior corso strutturato a immersione'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 3-8' },
        { icon: 'fa-solid fa-language', text: '5 Languages' },
        { icon: 'fa-solid fa-ban', text: 'Ad-Free &amp; kidSAFE' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 3-8 anni' },
        { icon: 'fa-solid fa-language', text: '5 lingue disponibili' },
        { icon: 'fa-solid fa-ban', text: 'Zero pubblicità' }
      ]
    },
    paragraphs: {
      en: [
        '<a href="https://studycat.com/" target="_blank" rel="noopener noreferrer">Studycat</a> offers five dedicated immersion apps (English, Spanish, French, German, and Chinese) crafted with language teachers using varied voices and gentle mini-games.'
      ],
      it: [
        '<a href="https://studycat.com/" target="_blank" rel="noopener noreferrer">Studycat</a> propone app dedicate a 5 lingue (inglese, spagnolo, francese, tedesco e cinese) con voci varie e mini-giochi progressivi senza pubblicità né pressioni.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Native voices across multiple pitches help young ears build authentic comprehension.',
      it: '<strong>Perché piace alle famiglie:</strong> Espone i bambini a timbri di voce reali e diversi fin dai 3-4 anni.'
    }
  },

  'lost-in-play': {
    id: 'lost-in-play',
    url: 'https://www.happyjuice.games/',
    ages: '6-10+',
    pricing: {
      en: 'Free start + 1-time unlock (~$5.99)',
      it: 'Prova gratis + sblocco unico (~5,99 €)'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Lost in Play',
      it: 'Lost in Play'
    },
    name: {
      en: 'Lost in Play (by Happy Juice Games)',
      it: 'Lost in Play (Happy Juice Games)'
    },
    tagline: {
      en: 'Playable hand-animated cartoon adventure (zero text)',
      it: 'Avventura animata come un cartone d\'autore (senza testo)'
    },
    pill: {
      en: 'Best Playable Hand-Animated Cartoon Adventure',
      it: 'Migliore alternativa come cartone animato giocabile'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 6-10+' },
        { icon: 'fa-solid fa-tag', text: 'Free Start + 1-Time Unlock (~$5.99)' },
        { icon: 'fa-solid fa-wifi', text: '100% Offline, Wordless' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 6-10+ anni' },
        { icon: 'fa-solid fa-tag', text: 'Prova gratis + sblocco unico (~5,99 €)' },
        { icon: 'fa-solid fa-wifi', text: '100% offline, zero testo' }
      ]
    },
    paragraphs: {
      en: [
        'Instead of passively binging cartoons, indie studio <a href="https://www.happyjuice.games/" target="_blank" rel="noopener noreferrer">Happy Juice Games</a> turns the tablet into a hand-drawn interactive animated film about two siblings finding their way home through gentle visual puzzles with zero text and zero ads on iOS and Android.'
      ],
      it: [
        'Al posto dei cartoni passivi su YouTube, lo studio indie <a href="https://www.happyjuice.games/" target="_blank" rel="noopener noreferrer">Happy Juice Games</a> trasforma il tablet in un film animato disegnato a mano su due fratelli che tornano a casa attraverso piccoli enigmi visivi senza dialoghi né pubblicità su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Feels like an award-winning animated movie where the child solves every scene.',
      it: '<strong>Perché piace alle famiglie:</strong> Sembra un film d\'animazione interattivo in cui è il bambino a risolvere ogni scena.'
    }
  },

  'endless-alphabet': {
    id: 'endless-alphabet',
    url: 'https://www.originatorkids.com/',
    ages: '2-6',
    pricing: {
      en: 'One-time purchase',
      it: 'Acquisto unico'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Endless Alphabet &amp; Endless Reader',
      it: 'Endless Alphabet &amp; Endless Reader'
    },
    name: {
      en: 'Endless Alphabet &amp; Endless Reader (Originator)',
      it: 'Endless Alphabet &amp; Endless Reader (Originator)'
    },
    tagline: {
      en: 'Tactile English phonics &amp; vocabulary puzzles',
      it: 'Puzzle tattili per alfabeto e parole in inglese'
    },
    pill: {
      en: 'Best Whimsical English Vocabulary Puzzles',
      it: 'Migliori puzzle tattili di vocabolario inglese'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 2-6' },
        { icon: 'fa-solid fa-tag', text: 'One-Time Purchase' },
        { icon: 'fa-solid fa-font', text: '100% Offline, No Timers' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 2-6 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico' },
        { icon: 'fa-solid fa-font', text: '100% offline, zero timer' }
      ]
    },
    paragraphs: {
      en: [
        '<a href="https://www.originatorkids.com/" target="_blank" rel="noopener noreferrer">Originator</a>\'s beloved <em>Endless Alphabet</em> and <em>Endless Reader</em> turn English letters and vocabulary into funny monster puzzles with no high scores, no fail states, and no countdown clocks on iOS and Android.'
      ],
      it: [
        'La serie <a href="https://www.originatorkids.com/" target="_blank" rel="noopener noreferrer">Endless Alphabet / Reader</a> di Originator trasforma lettere e parole inglesi in divertenti puzzle tattili con mostri buffi, senza punteggi né cronometri su iOS e Android.'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Tactile audio feedback makes phonics joyful without artificial dopamine loops.',
      it: '<strong>Perché piace alle famiglie:</strong> Animazioni buffe e ritmo senza fretta rendono l\'inglese leggero e divertente.'
    }
  },

  'loopimal-bandimal': {
    id: 'loopimal-bandimal',
    url: 'https://www.yatatoy.com/',
    ages: '3-7',
    pricing: {
      en: 'One-time (~$3.99-$5.99, iOS only)',
      it: 'Acquisto unico (~4,99 €, solo iOS)'
    },
    offline: {
      en: '100% offline, zero ads (iOS)',
      it: '100% offline, zero pubblicità (solo iOS)'
    },
    shortName: {
      en: 'Loopimal &amp; Bandimal (Yatatoy)',
      it: 'Loopimal &amp; Bandimal (Yatatoy)'
    },
    name: {
      en: 'Loopimal &amp; Bandimal (by Yatatoy, iOS / iPadOS Only)',
      it: 'Loopimal &amp; Bandimal (Yatatoy, solo iOS / iPadOS)'
    },
    tagline: {
      en: 'Gentle Scandinavian music &amp; rhythm play (iOS / iPadOS)',
      it: 'Giochi musicali a ritmo ed estetica nordica (solo iOS / iPadOS)'
    },
    pill: {
      en: 'Best Calm Musical Playroom (iOS / iPadOS Only)',
      it: 'Miglior gioco musicale indie (solo iOS / iPadOS)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 3-7' },
        { icon: 'fa-solid fa-music', text: 'Creative Music Loops' },
        { icon: 'fa-solid fa-tag', text: 'One-Time (~$3.99-$5.99), iOS Only' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 3-7 anni' },
        { icon: 'fa-solid fa-music', text: 'Musica e ritmo senza testo' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~4,99 €), solo iOS' }
      ]
    },
    paragraphs: {
      en: [
        'Created by designer Lucas Zanotto at indie studio <a href="https://www.yatatoy.com/" target="_blank" rel="noopener noreferrer">Yatatoy</a>, <em>Loopimal</em> and <em>Bandimal</em> pair clean Scandinavian illustrations with tactile beat sequencers: kids drag shapes to compose melodies while stylized animals dance in rhythm, 100% offline on iPhone and iPad.'
      ],
      it: [
        'Firmati da Lucas Zanotto per lo studio indie <a href="https://www.yatatoy.com/" target="_blank" rel="noopener noreferrer">Yatatoy</a>, <em>Loopimal</em> e <em>Bandimal</em> uniscono illustrazioni nordiche pulite a sequenze musicali senza testo né timer, 100% offline su iPhone e iPad (esclusiva iOS / iPadOS).'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Refined aesthetic calm with a single upfront purchase and zero subscription traps.',
      it: '<strong>Perché piace alle famiglie:</strong> Sensibilità artistica curatissima e acquisto unico trasparente senza abbonamenti.'
    }
  },

  'labyrinth-city': {
    id: 'labyrinth-city',
    url: 'https://www.darjeelingprod.com/',
    ages: '5-10',
    pricing: {
      en: '$4.99 (iOS) / Ch. 1 free + unlock (Android)',
      it: '~4,99 € (iOS) / Cap. 1 gratis + sblocco (Android)'
    },
    offline: {
      en: '100% offline, zero ads',
      it: '100% offline, zero pubblicità'
    },
    shortName: {
      en: 'Labyrinth City: Pierre the Maze Detective',
      it: 'Labyrinth City: Pierre the Maze Detective'
    },
    name: {
      en: 'Labyrinth City: Pierre the Maze Detective (Darjeeling)',
      it: 'Labyrinth City: Pierre the Maze Detective (Darjeeling)'
    },
    tagline: {
      en: 'Hand-drawn illustrated maze worlds with 100+ secrets',
      it: 'Mondi illustrati pieni di dettagli segreti da esplorare'
    },
    pill: {
      en: 'Best Hand-Illustrated Maze World (Ages 5-10)',
      it: 'Migliori mondi illustrati interattivi (5-10 anni)'
    },
    specs: {
      en: [
        { icon: 'fa-solid fa-child', text: 'Ages 5-10' },
        { icon: 'fa-solid fa-tag', text: 'One-Time ($4.99 iOS / Unlock Android)' },
        { icon: 'fa-solid fa-map', text: '100+ Secrets &amp; No Item Shops' }
      ],
      it: [
        { icon: 'fa-solid fa-child', text: 'Età 5-10 anni' },
        { icon: 'fa-solid fa-tag', text: 'Acquisto unico (~4,99 € iOS / sblocco Android)' },
        { icon: 'fa-solid fa-map', text: 'Oltre 100 segreti, zero negozi interni' }
      ]
    },
    paragraphs: {
      en: [
        'Adapted from Hiro Kamigaki\'s celebrated picture books by French indie studio <a href="https://www.darjeelingprod.com/" target="_blank" rel="noopener noreferrer">Darjeeling</a>, <em>Labyrinth City</em> lets children wander through teeming hand-drawn cities, museums, and treetop villages where nearly every bystander and doorway triggers a charming surprise.'
      ],
      it: [
        'Tratto dai celebri albi illustrati di Hiro Kamigaki e adattato dallo studio indie <a href="https://www.darjeelingprod.com/" target="_blank" rel="noopener noreferrer">Darjeeling</a>, <em>Labyrinth City</em> trasforma città, musei e villaggi tra gli alberi in tavole ricchissime di dettagli tutti da toccare, senza negozi interni (su iOS ad acquisto unico; su Android primo capitolo gratis e poi sblocco unico).'
      ]
    },
    highlight: {
      en: '<strong>Why families love it:</strong> Rewards open-ended curiosity in rich scenes with zero timers and zero item-shop upsells.',
      it: '<strong>Perché piace alle famiglie:</strong> Soddisfa la voglia di toccare ogni dettaglio senza microtransazioni né fretta.'
    }
  }
};

const localeOverlays = {
  fr: require('./apps-catalog-locales/fr'),
  de: require('./apps-catalog-locales/de'),
  es: require('./apps-catalog-locales/es'),
  pt: require('./apps-catalog-locales/pt')
};

const LOCALE_FIELDS = ['pricing', 'offline', 'shortName', 'name', 'tagline', 'pill', 'specs', 'paragraphs', 'highlight'];

for (const [lang, overlay] of Object.entries(localeOverlays)) {
  for (const [appId, entry] of Object.entries(baseCatalog)) {
    const loc = overlay[appId];
    if (!loc) {
      throw new Error(`Missing ${lang} locale overlay for app "${appId}" in apps-catalog.js`);
    }
    for (const field of LOCALE_FIELDS) {
      if (loc[field] !== undefined && entry[field] && typeof entry[field] === 'object') {
        entry[field][lang] = loc[field];
      }
    }
  }
}

module.exports = baseCatalog;
