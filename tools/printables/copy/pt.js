// Copy printed on the PDFs (Brazilian Portuguese). `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
module.exports = (k) => ({
  files: { cards: `${k.slug}-cartoes-de-3-partes`, bingo: `${k.slug}-bingo` },
  license: 'Grátis para uso pessoal e em sala de aula. Proibida a revenda.',
  app: {
    title: k.app,
    text: `No Kidamame Discovery, as crianças exploram ${k.place} tocando em animais, plantas e paisagens. O primeiro bioma é grátis.`,
  },
  cards: {
    title: k.heading,
    subtitle: 'Cartões de 3 partes para imprimir e recortar',
    age: 'A partir de 3 anos, com um adulto',
    ...require('../../../src/data/printables/card-guide/pt'),
    note: 'Atividade inspirada nos cartões de nomenclatura usados no método Montessori.',
    footers: { control: 'Cartões completos', curiosity: 'Curiosidades', cut: 'Imagens e nomes para separar' },
  },
  bingo: {
    title: 'Bingo ilustrado',
    subtitle: k.heading,
    age: 'A partir de 4 anos, com um adulto · de 2 a 6 jogadores',
    steps: [
      ['Preparar', `Recorte as ${k.tiles} fichas, dobre e coloque em um saquinho. Dê uma cartela a cada jogador, ou duas se forem poucos.`],
      ['Sortear', 'Cada um sorteia uma ficha e diz o nome em voz alta. Quem tiver a imagem cobre com um pedacinho de papel.'],
      ['Ganhar', 'Ganha quem cobrir primeiro as seis imagens de uma cartela: bingo! Depois continuem pelo segundo lugar.'],
    ],
    board: 'Bingo',
    footers: { tiles: 'Fichas para recortar', boards: 'Cartelas' },
  },
  mega: {
    title: 'Grande bingo dos animais',
    subtitle: '108 imagens de 6 biomas, 30 cartelas diferentes',
    age: 'A partir de 5 anos · até 30 jogadores',
    intro: 'Pensado para a sala de aula, colônias de férias e festas. Cada criança tem sua cartela, quem sorteia marca as imagens na tabela de conferência e cada bioma tem sua cor.',
    stepsTitle: 'Como jogar',
    steps: [
      ['Preparar', 'Recorte as 108 fichas e coloque em um saquinho. Dê a cada criança uma cartela e alguns pedacinhos de papel.'],
      ['Sortear', 'Tire uma ficha, diga o nome e o bioma e marque na tabela. Quem tiver a imagem cobre.'],
      ['Ganhar', 'Primeiro uma linha de quatro, reta ou na diagonal. Depois os quatro cantos e, por fim, a cartela cheia: bingo!'],
    ],
    variantsTitle: 'Variações para a turma',
    variants: [
      ['Adivinha quem', 'Para os maiores: descreva a imagem sem dizer o nome (“tem um pescoço bem comprido”). Quem reconhecer fala em voz alta.'],
      ['Só a cor', 'Para os menores: diga só o bioma. Cada um cobre uma imagem daquela cor, se tiver.'],
      ['Em equipes', 'Mais de 30 crianças? Joguem em duplas ou pequenos grupos, com uma cartela por equipe.'],
      ['Depois do jogo', 'Cada um escolhe uma imagem da sua cartela e conta onde ela vive e o que sabe sobre ela.'],
    ],
    printTitle: 'Como imprimir',
    print: [
      'A4 na horizontal, escala 100% (“tamanho real”).',
      'Página 2: a tabela de conferência. Páginas 3 a 5: as 108 fichas, de preferência em papel mais grosso.',
      'Páginas 6 a 20: duas cartelas por folha. Para 20 crianças, bastam as páginas 6 a 15.',
      'Sem tesoura? Diga as imagens da tabela em qualquer ordem e marque ali mesmo.',
    ],
    legendTitle: 'As cores dos biomas',
    app: { title: 'Seis biomas para explorar no app', text: 'No Kidamame Discovery, as crianças exploram estes seis biomas tocando em animais, plantas e paisagens. O primeiro é grátis.' },
    callerTitle: 'Tabela de conferência',
    callerHint: 'Marque cada imagem sorteada: assim você confere na hora quem ganhou.',
    board: 'Cartela',
    footers: { caller: 'Tabela para quem sorteia', tiles: 'Fichas para recortar', boards: 'Cartelas, duas por folha' },
  },
});
