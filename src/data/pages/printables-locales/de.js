// German copy for the printable kits. `k` holds the words of the biome (src/data/printables/kits.js).
// NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).

const license = 'Kostenlos für den privaten Gebrauch und den Unterricht. Weiterverkauf nicht erlaubt.';

const index = {
  head: {
    title: 'Tiere zum Ausdrucken: Montessori-Karten und Bilder-Bingo',
    description: 'Sechs kostenlose PDF-Sets zu den Tieren der Welt: 3-teilige Karten nach Montessori-Vorbild und Bilder-Bingo. Ohne Anmeldung.',
    keywords: 'Tiere zum Ausdrucken, 3-teilige Karten Montessori, Nomenklaturkarten Tiere PDF, Tier-Bingo zum Ausdrucken, Druckvorlagen Kinder kostenlos'
  },
  crumb: 'Zum Ausdrucken',
  h1Html: 'Tiere der Welt <em>zum Ausdrucken</em>',
  leadHtml: 'Sechs kostenlose Sets, eins für jedes Biom, von den Alpen bis zum Amazonas. In jedem stecken <strong>18 Motive als 3-teilige Karten</strong> und ein <strong>Bilder-Bingo</strong>. Die PDFs könnt ihr sofort herunterladen, ohne Anmeldung.',
  heroAlt: 'Illustrierte Karten mit Steinbock, Tukan, Känguru, Eisbär, Elefant und Wegekuckuck neben zwei Bingo-Spielplänen.',
  listTitle: 'Wählt ein Biom',
  activities: { cards: '3-teilige Karten', bingo: 'Bingo' },
  aboutTitle: 'Das steckt in jedem Set',
  about: [
    ['3-teilige Karten', 'Vollständige Karte, Bildkarte und Namenskärtchen, dazu eine Wissenskarte zu jedem Motiv. Ab 3 Jahren.'],
    ['Bilder-Bingo', 'Sechs Spielpläne und 20 bis 24 Kärtchen mit Tieren, Pflanzen und Orten des Bioms. Ab 4 Jahren, für 2 bis 6 Kinder.']
  ],
  faqTitle: 'Häufige Fragen',
  faqs: [
    { q: 'Sind die Sets wirklich kostenlos?', aHtml: 'Ja. Ihr ladet die PDFs ohne Anmeldung und ohne E-Mail-Adresse herunter und könnt sie für zu Hause oder für die Klasse ausdrucken. Zum Weitersagen teilt bitte den Link zu dieser Seite. Der Weiterverkauf ist nicht erlaubt.' },
    { q: 'Sind das Montessori-Karten?', aHtml: 'Sie sind von den Nomenklaturkarten inspiriert, auch 3-teilige Karten genannt, mit denen in der Montessori-Pädagogik der Wortschatz erweitert wird. Die Bilder sind Illustrationen und keine Fotos, und die Sets sind kein zertifiziertes Montessori-Material.' },
    { q: 'Eignen sich die Karten für autistische Kinder?', aHtml: 'Das kann gut sein. Gleiche Bilder zuzuordnen wird auch genutzt, um autistischen Kindern neue Wörter beizubringen (<a href="https://doi.org/10.1177/23969415241258699" rel="noopener">eine kleine Studie, auf Englisch</a>), und hier hat jedes Spiel wenige Schritte, die immer gleich bleiben. Als Therapiemittel wurden unsere Karten aber nicht geprüft: Jedes Kind ist anders, den besten Rat geben die Fachleute, die es begleiten.' },
    { q: 'Darf ich sie in Kita und Schule verwenden?', aHtml: 'Ja, ihr könnt so viele Exemplare drucken, wie die Gruppe braucht. Die Namen stehen in Großbuchstaben, passend für Kinder, die gerade lesen lernen.' },
    { q: 'Woher kommen die Bilder und Texte?', aHtml: 'Aus <a href="/de/discovery/">Kidamame Discovery</a>, unserer Natur-App: Es sind dieselben Illustrationen und Fakten, die Kinder beim Erkunden der Biome entdecken.' }
  ],
  cta: {
    title: 'Vom Papier in die App',
    desc: 'In Kidamame Discovery erkunden Kinder sechs Biome und tippen dabei auf Tiere, Pflanzen und Landschaften. Das erste ist kostenlos, ohne Werbung und ohne Abo.'
  }
};

const kit = (k) => ({
  head: {
    title: [`${k.name} zum Ausdrucken: Karten und Bingo`],
    description: `Kostenloses Set mit ${k.who}: 18 Motive als 3-teilige Karten nach Montessori-Vorbild und Bilder-Bingo. PDF ohne Anmeldung.`,
    keywords: `${k.name} zum Ausdrucken, 3-teilige Karten Tiere, Nomenklaturkarten Montessori PDF, Tier-Bingo zum Ausdrucken, ${k.name} für Kinder`
  },
  h1Html: `${k.name} <em>zum Ausdrucken</em>`,
  leadHtml: `Ein kostenloses Set mit ${k.who}: <strong>18 Motive als 3-teilige Karten</strong> und ein <strong>Bilder-Bingo</strong>. Die PDFs könnt ihr sofort herunterladen, ohne Anmeldung.`,
  heroAlt: (names) => `Illustrierte Karten mit Namen: ${names}.`,
  downloads: {
    title: 'Set herunterladen',
    button: 'PDF herunterladen',
    pages: 'Seiten',
    license,
    items: {
      cards: { title: '3-teilige Karten', age: 'Ab 3 Jahren', text: '18 Motive aus dem Biom: Zu jedem gibt es eine vollständige Karte, eine Bildkarte, ein Namenskärtchen und eine Wissenskarte zum gemeinsamen Lesen. Die ersten zwei Seiten erklären, wozu die Karten gut sind und wie man spielt.', alt: (names) => `Die 18 vollständigen Karten im Set, darunter: ${names}.` },
      bingo: { title: 'Bilder-Bingo', age: 'Ab 4 Jahren', text: `Sechs Spielpläne mit sechs großen Bildern und ${k.tiles} Kärtchen zum Ziehen: alle Bilder der Karten und noch ein paar mehr. Für 2 bis 6 Kinder, auch wenn sie noch nicht lesen.`, alt: () => 'PDF-Seite mit zwei Bingo-Spielplänen mit je sechs Bildern.' }
    }
  },
  pictures: { title: 'Die 18 Karten im Set', text: 'Zu jeder Karte gibt es etwas zum Staunen: dieselben Fakten, die Kinder in unserer App entdecken.' },
  otherTitle: 'Weitere Sets',
  cta: {
    title: k.app,
    desc: `In Kidamame Discovery erkunden Kinder ${k.place} und fünf weitere Biome. Das erste ist kostenlos, ohne Werbung und ohne Abo.`
  }
});

// Classroom bingo with the pictures of every biome (its own page, plus a card on the overview and on every kit page).
const mega = {
  head: {
    title: 'Tier-Bingo zum Ausdrucken für die Klasse: gratis PDF',
    description: 'Kostenloses Bilder-Bingo für die ganze Klasse: 108 Tiere, Pflanzen und Orte aus sechs Biomen, 30 verschiedene Karten, Kontrolltafel und Kärtchen.',
    keywords: 'Tier-Bingo zum Ausdrucken, Bingo für die Klasse, Bilder-Bingo Grundschule, Bingokarten PDF kostenlos, Biome im Unterricht'
  },
  h1Html: 'Tier-Bingo für die Klasse <em>zum Ausdrucken</em>',
  leadHtml: '<strong>108 Bilder</strong> aus sechs Biomen, <strong>30 verschiedene Bingokarten</strong> und eine Kontrolltafel. Für Schule, Kita, Ferienbetreuung und Kindergeburtstag. Das PDF gleich herunterladen, ohne Anmeldung.',
  heroAlt: (names) => `Zwei Bingokarten neben illustrierten Karten: ${names}.`,
  download: {
    title: 'Bingo herunterladen',
    button: 'PDF herunterladen',
    pages: 'Seiten',
    age: 'Ab 5 Jahren · bis zu 30 Kinder',
    text: 'Eine Anleitung mit Varianten, die Kontrolltafel, 108 Kärtchen zum Ausschneiden und 30 Bingokarten mit sechzehn Bildern, zwei pro Blatt. Jedes Biom hat eine eigene Farbe.',
    alt: 'PDF-Seite mit zwei Bingokarten mit je sechzehn Bildern aus verschiedenen Biomen.',
    callerAlt: 'Kontrolltafel mit den 108 Bildern nach Biomen sortiert, jedes mit einem Kästchen zum Abhaken.',
    license
  },
  insideTitle: 'Was im PDF steckt',
  inside: [
    ['30 verschiedene Karten', 'Je sechzehn Bilder aus allen sechs Biomen. Zwei Karten haben nie mehr als vier Bilder gemeinsam.'],
    ['Die Kontrolltafel', 'Die 108 Bilder nach Biomen sortiert, mit einem Kästchen zum Abhaken: So lässt sich sofort prüfen, wer gewonnen hat.'],
    ['108 Kärtchen', 'Zum Ausschneiden und Ziehen aus dem Beutel, mit dem Namen des Bildes und der Farbe seines Bioms.']
  ],
  howTo: { title: 'So wird gespielt', variantsTitle: 'Varianten für die Klasse', printTitle: 'So wird gedruckt' },
  picturesTitle: 'Die 108 Bilder, Biom für Biom',
  picturesText: 'Jedes Biom hat auch ein eigenes Set, mit 3-teiligen Karten und einem leichteren Bingo für Jüngere.',
  kitLink: 'Zum Set',
  faqTitle: 'Häufige Fragen',
  faqs: [
    { q: 'Für wie viele Kinder?', aHtml: 'Es gibt 30 verschiedene Karten, eine pro Kind. Bei größeren Gruppen zu zweit spielen oder die Karten zweimal drucken: Dann können mehrere Kinder gleichzeitig gewinnen.' },
    { q: 'Wie lange dauert ein Spiel?', aHtml: 'Mit 30 Karten ist die erste Reihe meist nach 20 bis 30 aufgerufenen Bildern voll, also nach wenigen Minuten. Für eine volle Karte braucht es fast alle Kärtchen, etwa eine Viertelstunde: Bei wenig Zeit nach der ersten Reihe oder den vier Ecken aufhören.' },
    { q: 'Geht das auch mit Jüngeren?', aHtml: 'Gedacht ist es ab 5 Jahren. Mit Drei- und Vierjährigen die Variante „Nur die Farbe“ ausprobieren oder das Bingo eines einzelnen Bioms nehmen, mit Spielplänen aus sechs Bildern: Es steckt in jedem Set auf der Seite <a href="/de/zum-ausdrucken/">Zum Ausdrucken</a>.' },
    { q: 'Darf ich es in der Schule verwenden?', aHtml: 'Ja, es ist kostenlos für den privaten Gebrauch und den Unterricht: Drucken Sie so viele Exemplare, wie Sie brauchen. Weiterverkauf ist nicht erlaubt. Um es anderen Lehrkräften zu zeigen, teilen Sie den Link zu dieser Seite.' }
  ],
  otherTitle: 'Die Sets der einzelnen Biome',
  cta: index.cta,
  feature: {
    eyebrow: 'Für die Klasse',
    title: 'Tier-Bingo für die Klasse',
    text: '108 Bilder aus allen Biomen, 30 verschiedene Karten und eine Kontrolltafel. Bis zu 30 Kinder, ab 5 Jahren.',
    button: 'Zum Klassen-Bingo'
  }
};

module.exports = { index, kit, mega };
