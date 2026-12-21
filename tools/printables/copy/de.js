// Copy printed on the PDFs. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
module.exports = (k) => ({
  files: { cards: `${k.slug}-3-teilige-karten`, bingo: `${k.slug}-bingo` },
  license: 'Kostenlos für den privaten Gebrauch und den Unterricht. Weiterverkauf nicht erlaubt.',
  app: {
    title: k.app,
    text: `In Kidamame Discovery erkunden Kinder ${k.place} und tippen dabei auf Tiere, Pflanzen und Landschaften. Das erste Biom ist kostenlos.`,
  },
  cards: {
    title: k.heading,
    subtitle: '3-teilige Karten zum Ausdrucken und Ausschneiden',
    age: 'Ab 3 Jahren, mit einem Erwachsenen',
    ...require('../../../src/data/printables/card-guide/de'),
    note: 'Inspiriert von den Nomenklaturkarten der Montessori-Pädagogik.',
    footers: { control: 'Vollständige Karten', curiosity: 'Wissenskarten', cut: 'Bilder und Namen zum Trennen' },
  },
  bingo: {
    title: 'Bilder-Bingo',
    subtitle: k.heading,
    age: 'Ab 4 Jahren, mit einem Erwachsenen · 2 bis 6 Kinder',
    steps: [
      ['Vorbereiten', `Schneidet die ${k.tiles} Kärtchen aus, faltet sie und legt sie in einen Beutel. Jedes Kind bekommt einen Spielplan, oder zwei, wenn ihr wenige seid.`],
      ['Ziehen', 'Zieht reihum ein Kärtchen und sagt den Namen laut. Wer das Bild hat, deckt es mit einem Stück Papier ab.'],
      ['Gewinnen', 'Wer zuerst alle sechs Bilder eines Plans abgedeckt hat, gewinnt: Bingo! Dann geht es um den zweiten Platz.'],
    ],
    board: 'Bingo',
    footers: { tiles: 'Kärtchen zum Ausschneiden', boards: 'Spielpläne' },
  },
  mega: {
    title: 'Tier-Bingo für die Klasse',
    subtitle: '108 Bilder aus 6 Biomen, 30 verschiedene Bingokarten',
    age: 'Ab 5 Jahren · bis zu 30 Kinder',
    intro: 'Für Schule, Kita, Ferienbetreuung und Kindergeburtstag. Jedes Kind hat eine eigene Karte, die Spielleitung hakt die Bilder auf der Kontrolltafel ab, und jedes Biom hat eine eigene Farbe.',
    stepsTitle: 'So wird gespielt',
    steps: [
      ['Vorbereiten', 'Die 108 Kärtchen ausschneiden und in einen Beutel legen. Jedes Kind bekommt eine Bingokarte und ein paar Papierschnipsel.'],
      ['Aufrufen', 'Ein Kärtchen ziehen, Namen und Biom nennen und auf der Kontrolltafel abhaken. Wer das Bild hat, deckt es ab.'],
      ['Gewinnen', 'Zuerst eine Viererreihe, gerade oder diagonal. Dann die vier Ecken, zum Schluss die volle Karte: Bingo!'],
    ],
    variantsTitle: 'Varianten für die Klasse',
    variants: [
      ['Wer bin ich?', 'Für Größere: das Bild beschreiben, ohne den Namen zu sagen („Es hat einen sehr langen Hals“). Wer es erkennt, ruft den Namen.'],
      ['Nur die Farbe', 'Für Kleinere: nur das Biom aufrufen. Alle decken ein Bild in dieser Farbe ab, wenn sie eins haben.'],
      ['In Teams', 'Mehr als 30 Kinder? Zu zweit oder in kleinen Gruppen spielen, mit einer Karte pro Team.'],
      ['Nach dem Spiel', 'Jedes Kind wählt ein Bild von seiner Karte und erzählt, wo es lebt und was es darüber weiß.'],
    ],
    printTitle: 'So wird gedruckt',
    print: [
      'A4 Querformat, Skalierung 100 % („Tatsächliche Größe“).',
      'Seite 2: die Kontrolltafel. Seiten 3-5: die 108 Kärtchen, am besten auf Karton.',
      'Seiten 6-20: zwei Bingokarten pro Blatt. Für 20 Kinder reichen die Seiten 6-15.',
      'Keine Schere zur Hand? Die Bilder in beliebiger Reihenfolge von der Kontrolltafel aufrufen und dort abhaken.',
    ],
    legendTitle: 'Die Farben der Biome',
    app: { title: 'Sechs Biome in der App', text: 'In Kidamame Discovery entdecken Kinder diese sechs Biome, indem sie Tiere, Pflanzen und Landschaften antippen. Das erste ist kostenlos.' },
    callerTitle: 'Kontrolltafel',
    callerHint: 'Jedes aufgerufene Bild abhaken: So lässt sich sofort prüfen, wer gewonnen hat.',
    board: 'Bingokarte',
    footers: { caller: 'Kontrolltafel für die Spielleitung', tiles: 'Kärtchen zum Ausschneiden', boards: 'Bingokarten, zwei pro Blatt' },
  },
});
