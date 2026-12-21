// Portuguese (Brazilian) copy for the printable kits. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).

const license = 'Grátis para uso pessoal e em sala de aula. Proibida a revenda.';

const index = {
  head: {
    title: 'Animais para imprimir: cartões Montessori e bingos grátis',
    description: 'Seis kits grátis em PDF sobre os animais do mundo: cartões de 3 partes inspirados em Montessori e bingos ilustrados. Sem cadastro.',
    keywords: 'animais para imprimir, cartões de 3 partes Montessori, cartões de nomenclatura PDF, bingo dos animais para imprimir, atividades de natureza crianças'
  },
  crumb: 'Para imprimir',
  h1Html: 'Animais do mundo <em>para imprimir</em>',
  leadHtml: 'Seis kits grátis, um para cada bioma, dos Alpes à Amazônia. Cada um traz <strong>18 cartões de 3 partes</strong> e um <strong>bingo ilustrado</strong>. Baixe os PDFs na hora, sem cadastro.',
  heroAlt: 'Cartões ilustrados de íbex, tucano, canguru, urso-polar, elefante e papa-léguas ao lado de duas cartelas de bingo.',
  listTitle: 'Escolha um bioma',
  activities: { cards: 'Cartões de 3 partes', bingo: 'Bingo' },
  aboutTitle: 'O que vem em cada kit',
  about: [
    ['Cartões de 3 partes', 'Cartão completo, só a imagem e etiqueta com o nome, com uma curiosidade de cada imagem. A partir de 3 anos.'],
    ['Bingo ilustrado', 'Seis cartelas e de 20 a 24 fichas com animais, plantas e lugares do bioma. A partir de 4 anos, de 2 a 6 jogadores.']
  ],
  faqTitle: 'Perguntas frequentes',
  faqs: [
    { q: 'Os kits são grátis mesmo?', aHtml: 'Sim. Você baixa os PDFs sem cadastro e sem deixar o e-mail, e pode imprimir para usar em casa ou na sua turma. Para indicar a alguém, compartilhe o link desta página. Não é permitido revender.' },
    { q: 'São cartões Montessori?', aHtml: 'São inspirados nos cartões de nomenclatura, também chamados de cartões de 3 partes, usados no método Montessori para ampliar o vocabulário. As imagens são ilustrações e não fotos, e os kits não são material Montessori certificado.' },
    { q: 'Os cartões são adequados para crianças autistas?', aHtml: 'Podem ser. Combinar imagens iguais também é usado para ensinar palavras novas a crianças autistas (<a href="https://doi.org/10.1177/23969415241258699" rel="noopener">um pequeno estudo, em inglês</a>), e aqui cada brincadeira tem poucos passos, sempre iguais. Mas os nossos cartões não foram testados como ferramenta terapêutica: cada criança é diferente, e a melhor orientação é a dos profissionais que a acompanham.' },
    { q: 'Posso usar na escola?', aHtml: 'Sim, imprima quantas cópias a sua turma precisar. Os nomes estão em letras maiúsculas, boas para quem está começando a ler.' },
    { q: 'De onde vêm os desenhos e as curiosidades?', aHtml: 'Do <a href="/pt/discovery/">Kidamame Discovery</a>, nosso app de natureza: são as mesmas ilustrações e os mesmos textos que as crianças descobrem explorando os biomas.' }
  ],
  cta: {
    title: 'Do papel para o app',
    desc: 'No Kidamame Discovery, as crianças exploram seis biomas tocando em animais, plantas e paisagens. O primeiro é grátis, sem anúncios nem assinaturas.'
  }
};

const kit = (k) => ({
  head: {
    title: [`${k.name} para imprimir: cartões e bingo`],
    description: `Kit grátis com ${k.who}: 18 cartões de 3 partes inspirados em Montessori e um bingo. PDF sem cadastro.`,
    keywords: `${k.name} para imprimir, cartões de 3 partes animais, cartões Montessori PDF, bingo dos animais para imprimir, ${k.name} para crianças`
  },
  h1Html: `${k.name} <em>para imprimir</em>`,
  leadHtml: `Um kit grátis para conhecer ${k.who}: <strong>18 cartões de 3 partes</strong> e um <strong>bingo ilustrado</strong>. Baixe os PDFs na hora, sem cadastro.`,
  heroAlt: (names) => `Cartões ilustrados com os nomes: ${names}.`,
  downloads: {
    title: 'Baixe o kit',
    button: 'Baixar o PDF',
    pages: 'páginas',
    license,
    items: {
      cards: { title: 'Cartões de 3 partes', age: 'A partir de 3 anos', text: '18 imagens do bioma: cada uma tem o cartão completo, só a imagem, a etiqueta com o nome e uma curiosidade para ler em família. As duas primeiras páginas explicam para que servem e como brincar.', alt: (names) => `Os 18 cartões completos do kit, entre eles: ${names}.` },
      bingo: { title: 'Bingo ilustrado', age: 'A partir de 4 anos', text: `Seis cartelas com seis imagens grandes e ${k.tiles} fichas para sortear: todas as imagens dos cartões e mais algumas. De 2 a 6 jogadores, mesmo para quem ainda não lê.`, alt: () => 'Página do PDF com duas cartelas de bingo com seis imagens cada.' }
    }
  },
  pictures: { title: 'Os 18 cartões do kit', text: 'Cada cartão tem a sua curiosidade: são as mesmas que as crianças descobrem no nosso app.' },
  otherTitle: 'Outros kits',
  cta: {
    title: k.app,
    desc: `No Kidamame Discovery, as crianças exploram ${k.place} e outros cinco biomas. O primeiro é grátis, sem anúncios nem assinaturas.`
  }
});

// Classroom bingo with the pictures of every biome (its own page, plus a card on the overview and on every kit page).
const mega = {
  head: {
    title: 'Bingo de animais para imprimir para a turma: PDF grátis',
    description: 'Grande bingo grátis com 108 animais, plantas e lugares de seis biomas: 30 cartelas diferentes, tabela de conferência e fichas. PDF sem cadastro.',
    keywords: 'bingo de animais para imprimir, bingo para sala de aula, bingo ilustrado infantil, cartelas de bingo PDF grátis, atividades sobre biomas'
  },
  h1Html: 'Grande bingo dos animais <em>para imprimir</em>',
  leadHtml: '<strong>108 imagens</strong> de seis biomas, <strong>30 cartelas diferentes</strong> e uma tabela para quem sorteia. Pensado para a sala de aula, colônias de férias e festas. Baixe o PDF na hora, sem cadastro.',
  heroAlt: (names) => `Duas cartelas do grande bingo ao lado de cartões ilustrados: ${names}.`,
  download: {
    title: 'Baixe o bingo',
    button: 'Baixar o PDF',
    pages: 'páginas',
    age: 'A partir de 5 anos · até 30 jogadores',
    text: 'Uma página de guia com variações, a tabela de conferência, 108 fichas para recortar e 30 cartelas de dezesseis imagens, duas por folha. Cada bioma tem sua cor.',
    alt: 'Página do PDF com duas cartelas de dezesseis imagens de biomas diferentes.',
    callerAlt: 'Tabela de conferência com as 108 imagens separadas por bioma, cada uma com um quadradinho para marcar.',
    license
  },
  insideTitle: 'O que vem no PDF',
  inside: [
    ['30 cartelas diferentes', 'Dezesseis imagens cada, dos seis biomas. Duas cartelas nunca têm mais de quatro imagens em comum.'],
    ['A tabela de conferência', 'As 108 imagens separadas por bioma, com um quadradinho para marcar as sorteadas e conferir na hora quem ganhou.'],
    ['108 fichas', 'Para recortar e sortear de um saquinho, com o nome da imagem e a cor do seu bioma.']
  ],
  howTo: { title: 'Como jogar', variantsTitle: 'Variações para a turma', printTitle: 'Como imprimir' },
  picturesTitle: 'As 108 imagens, bioma por bioma',
  picturesText: 'Cada bioma também tem o seu kit, com cartões de 3 partes e um bingo mais fácil para os pequenos.',
  kitLink: 'Ver o kit',
  faqTitle: 'Perguntas frequentes',
  faqs: [
    { q: 'Para quantas crianças?', aHtml: 'São 30 cartelas diferentes, uma por criança. Se a turma for maior, joguem em duplas ou imprimam as mesmas cartelas duas vezes: nesse caso, mais de uma criança pode ganhar ao mesmo tempo.' },
    { q: 'Quanto tempo dura uma partida?', aHtml: 'Com 30 cartelas, a primeira linha costuma sair depois de 20 a 30 fichas sorteadas, ou seja, em poucos minutos. Para a cartela cheia são necessárias quase todas as fichas, uns quinze minutos: se o tempo for curto, parem na linha ou nos quatro cantos.' },
    { q: 'Serve para os menores?', aHtml: 'Foi pensado a partir dos 5 anos. Com crianças de 3 ou 4 anos, experimente a variação “só a cor” ou escolha o bingo de um só bioma, com cartelas de seis imagens: ele está em cada kit da página <a href="/pt/para-imprimir/">Para imprimir</a>.' },
    { q: 'Posso usar na escola?', aHtml: 'Sim, é grátis para uso pessoal e em sala de aula: imprima quantas cópias precisar. Não é permitido revender. Para mostrar a outros professores, compartilhe o link desta página.' }
  ],
  otherTitle: 'Os kits de cada bioma',
  cta: index.cta,
  feature: {
    eyebrow: 'Para a turma',
    title: 'Grande bingo dos animais',
    text: '108 imagens de todos os biomas, 30 cartelas diferentes e uma tabela para quem sorteia. Até 30 jogadores, a partir de 5 anos.',
    button: 'Ver o grande bingo'
  }
};

module.exports = { index, kit, mega };
