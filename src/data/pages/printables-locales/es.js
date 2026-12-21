// Spanish copy for the printable kits. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).

const license = 'Gratis para uso personal y en clase. Prohibida la reventa.';

const index = {
  head: {
    title: 'Animales para imprimir: tarjetas Montessori y bingos gratis',
    description: 'Seis kits gratis en PDF sobre los animales del mundo: tarjetas de tres partes inspiradas en Montessori y bingos ilustrados. Sin registro.',
    keywords: 'animales para imprimir, tarjetas de tres partes Montessori, tarjetas de nomenclatura PDF, bingo de animales para imprimir, fichas de naturaleza niños'
  },
  crumb: 'Para imprimir',
  h1Html: 'Animales del mundo <em>para imprimir</em>',
  leadHtml: 'Seis kits gratis, uno por bioma, de los Alpes al Amazonas. Cada uno incluye <strong>18 tarjetas de tres partes</strong> y un <strong>bingo ilustrado</strong>. Descarga los PDF al momento, sin registrarte.',
  heroAlt: 'Tarjetas ilustradas de un íbice, un tucán, un canguro, un oso polar, un elefante y un correcaminos junto a dos cartones de bingo.',
  listTitle: 'Elige un bioma',
  activities: { cards: 'Tarjetas de tres partes', bingo: 'Bingo' },
  aboutTitle: 'Qué incluye cada kit',
  about: [
    ['Tarjetas de tres partes', 'Tarjeta completa, imagen sola y etiqueta con el nombre, con una curiosidad de cada imagen. Desde 3 años.'],
    ['Bingo ilustrado', 'Seis cartones y de 20 a 24 fichas con animales, plantas y lugares del bioma. Desde 4 años, de 2 a 6 jugadores.']
  ],
  faqTitle: 'Preguntas frecuentes',
  faqs: [
    { q: '¿Los kits son gratis de verdad?', aHtml: 'Sí. Descargas los PDF sin registrarte ni dejar tu email, y puedes imprimirlos para casa o para tu clase. Si quieres que otros los conozcan, comparte el enlace a esta página. No está permitido revenderlos.' },
    { q: '¿Son tarjetas Montessori?', aHtml: 'Están inspiradas en las tarjetas de nomenclatura, también llamadas tarjetas de tres partes, que se usan en el método Montessori para ampliar el vocabulario. Las imágenes son ilustraciones y no fotos, y los kits no son material Montessori certificado.' },
    { q: '¿Las tarjetas son adecuadas para niños autistas?', aHtml: 'Pueden serlo. Emparejar imágenes iguales se usa también para enseñar palabras nuevas a niños autistas (<a href="https://doi.org/10.1177/23969415241258699" rel="noopener">un pequeño estudio, en inglés</a>), y aquí cada juego tiene pocos pasos, siempre iguales. Aun así, nuestras tarjetas no se han probado como herramienta terapéutica: cada niño es distinto, y el mejor consejo es el de los profesionales que lo acompañan.' },
    { q: '¿Puedo usarlos en el colegio?', aHtml: 'Sí, imprime todas las copias que necesite tu clase. Los nombres están en mayúsculas, adecuadas para quien empieza a leer.' },
    { q: '¿De dónde salen los dibujos y las curiosidades?', aHtml: 'De <a href="/es/discovery/">Kidamame Discovery</a>, nuestra app de naturaleza: son las mismas ilustraciones y los mismos textos que los niños descubren al explorar los biomas.' }
  ],
  cta: {
    title: 'Del papel a la app',
    desc: 'En Kidamame Discovery los niños exploran seis biomas tocando animales, plantas y paisajes. El primero es gratis, sin anuncios ni suscripciones.'
  }
};

const kit = (k) => ({
  head: {
    title: [`${k.name} para imprimir: tarjetas y bingo`],
    description: `Kit gratis con ${k.who}: 18 tarjetas de tres partes inspiradas en Montessori y un bingo ilustrado. PDF sin registro.`,
    keywords: `${k.name} para imprimir, tarjetas de tres partes animales, tarjetas Montessori PDF, bingo de animales para imprimir, ${k.name} para niños`
  },
  h1Html: `${k.name} <em>para imprimir</em>`,
  leadHtml: `Un kit gratis para conocer ${k.who}: <strong>18 tarjetas de tres partes</strong> y un <strong>bingo ilustrado</strong>. Descarga los PDF al momento, sin registrarte.`,
  heroAlt: (names) => `Tarjetas ilustradas con los nombres: ${names}.`,
  downloads: {
    title: 'Descarga el kit',
    button: 'Descargar el PDF',
    pages: 'páginas',
    license,
    items: {
      cards: { title: 'Tarjetas de tres partes', age: 'Desde 3 años', text: '18 imágenes del bioma: cada una tiene su tarjeta completa, la imagen sola, la etiqueta con el nombre y una curiosidad para leer juntos. Las dos primeras páginas explican para qué sirven y cómo se juega.', alt: (names) => `Las 18 tarjetas completas del kit, entre ellas: ${names}.` },
      bingo: { title: 'Bingo ilustrado', age: 'Desde 4 años', text: `Seis cartones de seis imágenes grandes y ${k.tiles} fichas para sacar: todas las imágenes de las tarjetas y algunas más. De 2 a 6 jugadores, aunque aún no sepan leer.`, alt: () => 'Página del PDF con dos cartones de bingo de seis imágenes cada uno.' }
    }
  },
  pictures: { title: 'Las 18 tarjetas del kit', text: 'Cada tarjeta tiene su curiosidad: son las mismas que los niños descubren en nuestra app.' },
  otherTitle: 'Otros kits',
  cta: {
    title: k.app,
    desc: `En Kidamame Discovery los niños exploran ${k.place} y otros cinco biomas. El primero es gratis, sin anuncios ni suscripciones.`
  }
});

// Classroom bingo with the pictures of every biome (its own page, plus a card on the overview and on every kit page).
const mega = {
  head: {
    title: 'Bingo de animales para imprimir para el aula: PDF gratis',
    description: 'Gran bingo gratuito con 108 animales, plantas y lugares de seis biomas: 30 cartones distintos, tablero de control y fichas. PDF sin registro.',
    keywords: 'bingo de animales para imprimir, bingo para el aula, bingo ilustrado infantil, cartones de bingo PDF gratis, actividades de biomas para clase'
  },
  h1Html: 'Gran bingo de animales <em>para imprimir</em>',
  leadHtml: '<strong>108 imágenes</strong> de seis biomas, <strong>30 cartones distintos</strong> y un tablero para quien canta. Pensado para el aula, los campamentos y los cumpleaños. Descarga el PDF al momento, sin registrarte.',
  heroAlt: (names) => `Dos cartones del gran bingo junto a tarjetas ilustradas: ${names}.`,
  download: {
    title: 'Descarga el bingo',
    button: 'Descargar el PDF',
    pages: 'páginas',
    age: 'Desde 5 años · hasta 30 jugadores',
    text: 'Una página de guía con variantes, el tablero de control, 108 fichas para recortar y 30 cartones de dieciséis imágenes, dos por hoja. Cada bioma tiene su color.',
    alt: 'Página del PDF con dos cartones de dieciséis imágenes de biomas distintos.',
    callerAlt: 'Tablero de control con las 108 imágenes ordenadas por bioma, cada una con una casilla para marcar.',
    license
  },
  insideTitle: 'Qué trae el PDF',
  inside: [
    ['30 cartones distintos', 'Dieciséis imágenes cada uno, de los seis biomas. Dos cartones nunca comparten más de cuatro imágenes.'],
    ['El tablero de control', 'Las 108 imágenes ordenadas por bioma, con una casilla para marcar las que se cantan y comprobar enseguida quién gana.'],
    ['108 fichas', 'Para recortar y sacar de una bolsa, con el nombre de la imagen y el color de su bioma.']
  ],
  howTo: { title: 'Cómo se juega', variantsTitle: 'Variantes para el aula', printTitle: 'Cómo se imprime' },
  picturesTitle: 'Las 108 imágenes, bioma por bioma',
  picturesText: 'Cada bioma tiene también su kit, con tarjetas de tres partes y un bingo más fácil para los pequeños.',
  kitLink: 'Ver el kit',
  faqTitle: 'Preguntas frecuentes',
  faqs: [
    { q: '¿Para cuántos niños sirve?', aHtml: 'Hay 30 cartones distintos, uno por niño. Si sois más, jugad por parejas o imprimid dos veces los mismos cartones: en ese caso pueden ganar varios niños a la vez.' },
    { q: '¿Cuánto dura una partida?', aHtml: 'Con 30 cartones, la primera línea suele llegar después de 20 a 30 fichas cantadas, es decir, en pocos minutos. Para el cartón lleno hacen falta casi todas las fichas, unos quince minutos: si hay poco tiempo, parad en la línea o en las cuatro esquinas.' },
    { q: '¿Sirve para los más pequeños?', aHtml: 'Está pensado desde los 5 años. Con niños de 3 o 4 años, probad la variante «solo el color» o elegid el bingo de un solo bioma, con cartones de seis imágenes: está en cada kit de la página <a href="/es/para-imprimir/">Para imprimir</a>.' },
    { q: '¿Puedo usarlo en clase?', aHtml: 'Sí, es gratis para uso personal y en clase: imprime todas las copias que necesites. No se permite revenderlo. Si quieres darlo a conocer a otros docentes, comparte el enlace a esta página.' }
  ],
  otherTitle: 'Los kits de cada bioma',
  cta: index.cta,
  feature: {
    eyebrow: 'Para el aula',
    title: 'Gran bingo de animales',
    text: '108 imágenes de todos los biomas, 30 cartones distintos y un tablero para quien canta. Hasta 30 jugadores, desde 5 años.',
    button: 'Ver el gran bingo'
  }
};

module.exports = { index, kit, mega };
