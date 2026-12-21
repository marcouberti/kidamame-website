// Copy printed on the PDFs. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
module.exports = (k) => ({
  files: { cards: `${k.slug}-tarjetas-de-tres-partes`, bingo: `${k.slug}-bingo` },
  license: 'Gratis para uso personal y en clase. Prohibida la reventa.',
  app: {
    title: k.app,
    text: `En Kidamame Discovery los niños exploran ${k.place} tocando animales, plantas y paisajes. El primer bioma es gratis.`,
  },
  cards: {
    title: k.heading,
    subtitle: 'Tarjetas de tres partes para imprimir y recortar',
    age: 'Desde 3 años, con un adulto',
    ...require('../../../src/data/printables/card-guide/es'),
    note: 'Actividad inspirada en las tarjetas de nomenclatura del método Montessori.',
    footers: { control: 'Tarjetas completas', curiosity: 'Curiosidades', cut: 'Imágenes y nombres para separar' },
  },
  bingo: {
    title: 'Bingo ilustrado',
    subtitle: k.heading,
    age: 'Desde 4 años, con un adulto · de 2 a 6 jugadores',
    steps: [
      ['Preparar', `Recorta las ${k.tiles} fichas, dóblalas y mételas en una bolsa. Da un cartón a cada jugador, o dos si sois pocos.`],
      ['Sacar', 'Por turnos se saca una ficha y se dice el nombre en voz alta. Quien tenga la imagen la tapa con un trocito de papel.'],
      ['Ganar', 'Gana quien tape antes las seis imágenes de un cartón: ¡bingo! Después se sigue por el segundo puesto.'],
    ],
    board: 'Bingo',
    footers: { tiles: 'Fichas para recortar', boards: 'Cartones' },
  },
  mega: {
    title: 'Gran bingo de animales',
    subtitle: '108 imágenes de 6 biomas, 30 cartones distintos',
    age: 'Desde 5 años · hasta 30 jugadores',
    intro: 'Pensado para el aula, los campamentos y los cumpleaños. Cada niño tiene su cartón, quien canta marca las imágenes en el tablero de control y cada bioma tiene su color.',
    stepsTitle: 'Cómo se juega',
    steps: [
      ['Preparar', 'Recorta las 108 fichas y mételas en una bolsa. Da a cada niño un cartón y unos trocitos de papel.'],
      ['Cantar', 'Saca una ficha, di el nombre y el bioma y márcala en el tablero. Quien tenga la imagen la tapa.'],
      ['Ganar', 'Primero una línea de cuatro, recta o en diagonal. Luego las cuatro esquinas y al final el cartón lleno: ¡bingo!'],
    ],
    variantsTitle: 'Variantes para el aula',
    variants: [
      ['Adivina quién', 'Para los mayores: describe la imagen sin decir su nombre («tiene el cuello larguísimo»). Quien la reconozca la dice en voz alta.'],
      ['Solo el color', 'Para los pequeños: canta solo el bioma. Cada uno tapa una imagen de ese color, si la tiene.'],
      ['Por equipos', '¿Más de 30 niños? Jugad por parejas o en grupos pequeños, con un cartón por equipo.'],
      ['Después de jugar', 'Cada uno elige una imagen de su cartón y cuenta dónde vive y qué sabe de ella.'],
    ],
    printTitle: 'Cómo se imprime',
    print: [
      'A4 horizontal, escala 100 % («tamaño real»). En papel carta, elige «ajustar a la página».',
      'Página 2: el tablero de control. Páginas 3-5: las 108 fichas, mejor en cartulina.',
      'Páginas 6-20: dos cartones por hoja. Para 20 niños bastan las páginas 6-15.',
      '¿Sin tijeras? Canta las imágenes del tablero en cualquier orden y márcalas allí.',
    ],
    legendTitle: 'Los colores de los biomas',
    app: { title: 'Seis biomas para explorar en la app', text: 'En Kidamame Discovery los niños exploran estos seis biomas tocando animales, plantas y paisajes. El primero es gratis.' },
    callerTitle: 'Tablero de control',
    callerHint: 'Marca cada imagen que cantes: así compruebas enseguida quién ha ganado.',
    board: 'Cartón',
    footers: { caller: 'Tablero para quien canta', tiles: 'Fichas para recortar', boards: 'Cartones, dos por hoja' },
  },
});
