/**
 * Printable kits (PDF) from the app's texts and illustrations.
 *
 *   node tools/printables/build.js [kit] [lang] [--web]      e.g. node tools/printables/build.js arctic it
 *
 * [kit] is a file in kits/, "mega" (classroom bingo with every biome), "index" (pictures of the overview page,
 * run it after "mega") or "all"; [lang] is a language or "all".
 * Reads the app project (read only), writes drafts to tools/printables/out/, which is git-ignored.
 * With --web it also writes what the site pages need (then run `npm run build`):
 *   images/printables/<kit>/*                  pictures, previews, hero and social image
 *   src/data/printables/<kit>.<lang>.json      names, facts, instructions, PDF size and pages
 *   src/data/printables/mega.<lang>.json       the same for the classroom bingo
 * The PDFs are not committed: the site links to a GitHub release, see release.js.
 *
 * What goes where: kits/ picks elements and illustrations, copy/ has the printed copy of each language,
 * src/data/printables/kits.js has the names of the biomes and the page slugs.
 *
 * KIDAMAME_APP_DIR  app project    (default: ../kidamame-discovery-unity)
 * CHROME_PATH       Chrome binary  (default: Google Chrome on macOS)
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const { KITS, MEGA, PRINTABLE_PATHS } = require('../../src/data/printables/kits');

const ROOT = path.resolve(__dirname, '../..');
const APP = path.resolve(process.env.KIDAMAME_APP_DIR || path.join(ROOT, '../kidamame-discovery-unity'));
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = path.join(__dirname, 'out');
const LANGS = Object.keys(PRINTABLE_PATHS);
const SITE = 'www.kidamame.com';

const web = process.argv.includes('--web');
const [kitArg = 'all', langArg = 'all'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));

// "all" runs one process per kit and language, so each run below deals with a single pair.
if (kitArg === 'all' || langArg === 'all') {
  for (const l of langArg === 'all' ? LANGS : [langArg]) {
    for (const k of kitArg === 'all' ? [...KITS.map((x) => x.id), 'mega', ...(web ? ['index'] : [])] : [kitArg]) {
      execFileSync(process.execPath, [__filename, k, l, ...(web ? ['--web'] : [])], { stdio: 'inherit' });
    }
  }
  process.exit();
}

const kitName = kitArg;
const lang = langArg;
if (!LANGS.includes(lang)) throw new Error(`Unknown language "${lang}"`);

/* ---------- app data ---------- */

function parseUnityString(raw) {
  const s = raw.replace(/\\?\n\s*/g, ' ').trim();
  if (s.startsWith('"')) {
    return JSON.parse(s.replace(/\\x([0-9a-f]{2})/gi, '\\u00$1').replace(/\\ /g, ' ')).replace(/ {2,}/g, ' ');
  }
  return s.startsWith("'") ? s.slice(1, -1).replace(/''/g, "'") : s;
}

function loadTable(name, language) {
  const dir = path.join(APP, 'Assets/Localization/Scenes');
  const shared = fs.readFileSync(path.join(dir, `${name} Shared Data.asset`), 'utf8');
  const keys = Object.fromEntries([...shared.matchAll(/- m_Id: (\d+)\s+m_Key: (.*)/g)].map((m) => [m[1], m[2].trim()]));
  const table = {};
  const text = fs.readFileSync(path.join(dir, `${name}_${language}.asset`), 'utf8');
  for (const block of text.split(/\n  - m_Id: /).slice(1)) {
    const value = block.match(/m_Localized: ([\s\S]*?)\n    m_Metadata/);
    if (value) table[keys[block.match(/^\d+/)[0]]] = parseUnityString(value[1]);
  }
  return table;
}

const loadKit = (name) => {
  const kit = require(`./kits/${name}`);
  return { ...kit, table: loadTable(kit.table, lang) };
};

function text(kit, key) {
  if (!kit.table[key]) throw new Error(`Missing app text: ${key} (${lang})`);
  return kit.table[key].replace(/(\p{L})'(?=\p{L})/gu, '$1’');
}

// The illustrations carry author names, prompts and job ids in their metadata, and Chrome copies the JPEGs into the PDFs
// as they are. This drops the metadata segments (Exif, XMP, Photoshop, comments); the pixels and colour profile stay.
function withoutMetadata(jpeg) {
  const kept = [jpeg.subarray(0, 2)];
  let at = 2;
  while (jpeg[at] === 0xff && jpeg[at + 1] !== 0xda) {
    const end = at + 2 + jpeg.readUInt16BE(at + 2);
    if (![0xe1, 0xed, 0xfe].includes(jpeg[at + 1])) kept.push(jpeg.subarray(at, end));
    at = end;
  }
  return Buffer.concat([...kept, jpeg.subarray(at)]);
}

// Illustrations are scaled down to about 200 dpi at their printed size, which keeps the PDFs light.
function image(kit, file, size) {
  const source = path.join(APP, kit.sprites, file);
  if (!fs.existsSync(source)) throw new Error(`Missing illustration: ${source}`);
  const target = path.join(OUT, 'images', String(size), path.basename(path.dirname(kit.sprites)), `${path.parse(file).name}.jpg`);
  if (!fs.existsSync(target)) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const draft = `${target}.${process.pid}.jpg`;
    execFileSync('sips', ['-Z', size, '-s', 'format', 'jpeg', '-s', 'formatOptions', '65', source, '--out', draft], { stdio: 'ignore' });
    fs.writeFileSync(draft, withoutMetadata(fs.readFileSync(draft)));
    fs.renameSync(draft, target);
  }
  return pathToFileURL(target).href;
}

// App names are in capitals: sentence case for the site, keeping proper nouns (and every German noun) capitalised.
const PROPER = /(?<![\p{L}-])(nilo?|groenlandia|groenland|sibérie|gila|virginia|afrique|amérique|australie|harris|morpho)(?!\p{L})/gu;
const ESZETT = { Strauss: 'Strauß', Grosser: 'Großer', Weisskopfseeadler: 'Weißkopfseeadler', Edelweiss: 'Edelweiß' };
function properName(name) {
  const lower = name.toLocaleLowerCase(lang);
  const up = (s) => s[0].toLocaleUpperCase(lang) + s.slice(1);
  if (lang === 'de') return lower.replace(/\p{L}+/gu, (w) => ESZETT[up(w)] || up(w));
  return up(lang === 'pt' ? lower : lower.replace(PROPER, up));
}

/* ---------- shared markup ---------- */

// French puts a space before double punctuation: it must not break there.
const esc = (s) => (lang === 'fr' ? s.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;');
const font = (weight, file) =>
  `@font-face{font-family:Nunito;font-weight:${weight};src:url("${pathToFileURL(path.join(APP, 'Assets/Resources/Fonts', file)).href}")}`;
const qr = fs.readFileSync(path.join(__dirname, 'qr', `${lang}.svg`), 'utf8').replace(/<\?xml.*?\?>|<!DOCTYPE.*?>/g, '');

const baseCss = `
${font(500, 'Nunito-Medium.ttf')}${font(700, 'Nunito-Bold.ttf')}${font(800, 'Nunito-ExtraBold.ttf')}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:500 11pt/1.4 Nunito;color:#0F1B26}
.page{position:relative;overflow:hidden;break-after:page}
.page:last-child{break-after:auto}
h1{font-weight:800;font-size:30pt;line-height:1.1;letter-spacing:-.01em}
h2{font-weight:800;font-size:14pt;line-height:1.2;margin-bottom:3mm}
.subtitle{font-weight:700;font-size:14pt;color:#1A5F8E;margin-top:1.5mm}
.age{display:inline-block;margin-top:4mm;padding:1mm 4mm;border-radius:99px;background:#E4F0FC;color:#1A5F8E;font-weight:700;font-size:10.5pt}
.foot{position:absolute;left:0;right:0;bottom:5mm;text-align:center;font-size:8pt;color:#5d6770}
.app{display:flex;gap:5mm;align-items:center;background:#F3EFE6;border-radius:5mm;padding:5mm}
.app svg{width:24mm;height:24mm;flex:none;background:#fff;padding:1.5mm;border-radius:2mm}
.app b{display:block;font-weight:800;font-size:12pt}
.app p{font-size:10pt}
`;

// Shrinks long names and facts until they fit their box.
const fitScript = `<script>
document.fonts.ready.then(() => document.querySelectorAll('[data-fit]').forEach((box) => {
  const inner = box.firstElementChild;
  let size = parseFloat(getComputedStyle(inner).fontSize);
  const { paddingLeft, paddingRight } = getComputedStyle(box);
  const width = box.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
  const tooBig = () => inner.offsetWidth > width || inner.offsetHeight > box.clientHeight || inner.scrollWidth > inner.offsetWidth;
  while (size > 4 && tooBig()) inner.style.fontSize = (size -= 0.5) + 'px';
}));
</script>`;

const appBox = (copy) =>
  `<div class="app">${qr}<div><b>${esc(copy.app.title)}</b><p>${esc(copy.app.text)}</p></div></div>`;
const foot = (label) => `<p class="foot">${esc([label, SITE].filter(Boolean).join(' · '))}</p>`;
const html = (title, css, body) =>
  `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${baseCss}${css}</style></head><body>${body}${fitScript}</body></html>`;

/* ---------- 3-part cards ---------- */

// The three pictures of the examples: the shortest names of the hero, because the example cards are small.
const demoCards = (kit) => kit.hero
  .map((id) => kit.cards.find((x) => x.id === id))
  .sort((a, b) => text(kit, `${a.id}_title`).length - text(kit, `${b.id}_title`).length)
  .slice(0, 3);

function cardsHtml(kit, copy) {
  const c = copy.cards;
  const t = (key) => text(kit, key);
  const picture = (file) => image(kit, file, 640);
  const css = `
@page{size:297mm 210mm;margin:0}
.page{width:297mm;height:210mm}
.grid{position:absolute;left:28.5mm;top:10mm;display:grid;grid-template-columns:repeat(3,80mm);grid-auto-rows:93mm;border:.25mm dashed #9aa3ab;border-width:.25mm 0 0 .25mm}
.card{border:.25mm dashed #9aa3ab;border-width:0 .25mm .25mm 0;padding:2.5mm 2.5mm 0}
.card img{display:block;width:74.75mm;height:74.75mm;object-fit:cover;border-radius:2.5mm}
.name{height:15.5mm;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:19pt;letter-spacing:.04em;white-space:nowrap}
.cut .name{margin:0 -2.5mm;padding:0 2.5mm;position:relative;top:1mm;height:14.5mm;border-top:.25mm dashed #9aa3ab}
.fact{padding:12mm 7mm 5mm;display:flex;flex-direction:column}
.fact .text{flex:1;min-height:0}
.fact b{display:block;font-weight:800;font-size:13pt;color:#1A5F8E;letter-spacing:.03em;margin-bottom:3mm;line-height:1.2}
.fact p{font-size:12pt;line-height:1.45;text-wrap:pretty}
.guide,.games{padding:11mm 16mm}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:10mm}
.top h1{font-size:27pt}.top h1.long{font-size:21pt;white-space:nowrap}.top .age{margin-top:2.5mm}
.top .app{width:108mm;flex:none;padding:3.5mm;gap:4mm}.top .app svg{width:21mm;height:21mm}.top .app b{font-size:11pt}.top .app p{font-size:9pt;line-height:1.35}
.what{display:grid;grid-template-columns:74mm 1fr;gap:10mm;align-items:center;margin-top:6mm;padding:5mm 6mm;border-radius:5mm;background:#F3EFE6}
.what p{font-size:11pt;line-height:1.42}
.parts{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}
.parts li{font-size:8.5pt;line-height:1.3}.parts b{display:block;font-weight:800;font-size:10pt;margin-top:2mm;line-height:1.2}
.stage{height:38mm;display:flex;align-items:center;justify-content:center}
.columns{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:9mm;margin-top:6mm}
.columns h2{font-size:13pt;margin-bottom:2.5mm}
.columns ul{list-style:none;font-size:9.5pt;line-height:1.35}.columns li{margin-bottom:2.2mm}.columns li b{display:block;font-weight:800;font-size:10.5pt}
.columns .print li{padding-left:4mm;position:relative}.columns .print li::before{content:'•';position:absolute;left:0;color:#1A5F8E;font-weight:800}
.small{position:absolute;left:16mm;right:16mm;bottom:8.5mm;text-align:center;font-size:8pt;color:#5d6770}
.games h1{font-size:25pt}.games .intro{font-size:11pt;margin:1.5mm 0 4mm;max-width:235mm}
.game-list{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.game-list>li{display:grid;grid-template-columns:50mm 1fr;gap:5mm;align-items:center;border:.4mm solid #c5ccd2;border-radius:4mm;padding:3mm 4mm;height:61mm}
.game-list h2{font-size:13pt;margin-bottom:1mm;display:flex;gap:2.5mm;align-items:center}
.game-list h2 i{flex:none;width:7mm;height:7mm;border-radius:50%;background:#1A5F8E;color:#fff;font-style:normal;font-size:11pt;text-align:center;line-height:7mm}
.need{font-size:8.5pt;line-height:1.3;color:#1A5F8E;font-weight:700;margin-bottom:1.5mm}
.game-list ol{margin-left:4.5mm;font-size:9pt;line-height:1.32}.game-list ol li{margin-bottom:1mm}
.more{list-style:none;display:grid;grid-template-columns:.7fr 1.25fr 1fr;gap:7mm;font-size:9pt;line-height:1.35;margin-top:1.5mm}.more b{display:block;font-weight:800;font-size:10.5pt}
.games .more-title{font-size:12.5pt;margin:4mm 0 0}
.table{display:grid;grid-template-columns:repeat(3,var(--w));gap:1.2mm 2mm;justify-content:center;--w:14.8mm}
.mini{width:var(--w);border:.3mm solid #9aa3ab;border-radius:1mm;background:#fff;padding:.6mm;position:relative}
.mini img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:.6mm}
.mini .word{height:calc(var(--w)*.2);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:calc(var(--w)*.13);white-space:nowrap;line-height:1}
.mini.empty{background:none;border:.4mm dashed #1A5F8E}.mini.empty>*{visibility:hidden}
.mini.ok::after{content:'✓';position:absolute;right:-1.4mm;top:-1.4mm;width:4.4mm;height:4.4mm;border-radius:50%;background:#2F8A4A;color:#fff;font-weight:800;font-size:8pt;line-height:4.4mm;text-align:center}
.bubble{grid-column:1/-1;justify-self:start;background:#E4F0FC;color:#1A5F8E;border-radius:2mm;padding:1mm 2.5mm;font-weight:800;font-size:9pt;margin-bottom:1.5mm;position:relative}
.bubble::after{content:'';position:absolute;left:5mm;bottom:-1.6mm;border:1.7mm solid transparent;border-bottom:0;border-top-color:#E4F0FC}
.mini.read{padding:1.6mm;font-size:6.2pt;line-height:1.3}.mini.read b{font-size:6.6pt;color:#1A5F8E;margin:0 0 .8mm}`;

  const name = (card) => `<div class="name" data-fit><span>${esc(t(`${card.id}_title`))}</span></div>`;
  const front = (card) => `<div class="card"><img src="${picture(card.image)}" alt="">${name(card)}</div>`;
  const fact = (card) =>
    `<div class="card fact"><b>${esc(t(`${card.id}_title`))}</b><div class="text" data-fit><p>${esc(t(`${card.id}_fact_${card.fact}`))}</p></div></div>`;
  // Columns are mirrored so that, printed double-sided, each fact lands behind its own animal.
  const mirror = (list) => [0, 3].flatMap((i) => list.slice(i, i + 3).reverse());
  const sheet = (list, render, cls, label) =>
    `<div class="page ${cls}"><div class="grid">${list.map(render).join('')}</div>${foot(label)}</div>`;

  const groups = [];
  for (let i = 0; i < kit.cards.length; i += 6) groups.push(kit.cards.slice(i, i + 6));

  // Small cards that show what goes where, with three pictures of the kit.
  const demo = demoCards(kit);
  const small = (x) => `<img src="${image(kit, x.image, 360)}" alt="">`;
  const word = (x) => `<div class="word" data-fit><span>${esc(t(`${x.id}_title`))}</span></div>`;
  const mini = {
    full: (x, cls = '') => `<div class="mini ${cls}">${small(x)}${word(x)}</div>`,
    picture: (x, cls = '') => `<div class="mini ${cls}">${small(x)}</div>`,
    name: (x, cls = '') => `<div class="mini ${cls}">${word(x)}</div>`,
    fact: (x) => `<div class="mini read"><b>${esc(t(`${x.id}_title`))}</b>${esc(t(`${x.id}_fact_${x.fact}`))}</div>`,
  };
  // The last piece of games 2 and 3 is still missing: that is the child's next move.
  const row = (kind, last = '') => demo.map((x, i) => mini[kind](x, i === 2 ? last : '')).join('');
  const tables = [
    `<div class="bubble">${esc(t(`${demo[0].id}_title`))}</div>${row('full')}`,
    row('full') + row('picture', 'empty'),
    row('full') + row('picture') + row('name', 'empty'),
    row('picture') + row('name') + demo.map((x) => mini.full(x, 'ok')).join(''),
  ];
  const pairs = (list) => list.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('');

  const guide = `<div class="page guide">
<div class="top"><header><h1${c.title.length > 28 ? ' class="long"' : ''}>${esc(c.title)}</h1><p class="subtitle">${esc(c.subtitle)}</p><span class="age">${esc(c.age)}</span></header>${appBox(copy)}</div>
<div class="what"><div><h2>${esc(c.whatTitle)}</h2><p>${esc(c.what)}</p></div>
<ul class="parts">${c.parts.map(([a, b], i) =>
    `<li><div class="stage" style="--w:${i === 3 ? 34 : 28}mm">${mini[['full', 'picture', 'name', 'fact'][i]](demo[0])}</div><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ul></div>
<div class="columns"><section><h2>${esc(c.whyTitle)}</h2><ul>${pairs(c.why)}</ul></section>
<section><h2>${esc(c.whoTitle)}</h2><ul>${pairs(c.who)}</ul></section>
<section><h2>${esc(c.printTitle)}</h2><ul class="print">${c.print.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section></div>
<p class="small">${esc(c.note)} © Kidamame. ${esc(copy.license)}</p>${foot('')}</div>
<div class="page games"><h1>${esc(c.gamesTitle)}</h1><p class="intro">${esc(c.gamesIntro)}</p>
<ol class="game-list">${c.games.map((g, i) => `<li><div class="table">${tables[i]}</div>
<div><h2><i>${i + 1}</i>${esc(g.title)}</h2><p class="need">${esc(`${c.needLabel} ${g.need}`)}</p><ol>${g.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div></li>`).join('')}</ol>
<h2 class="more-title">${esc(c.moreTitle)}</h2><ul class="more">${pairs(c.more)}</ul>
${foot('')}</div>`;

  const body =
    guide +
    groups.map((g) => sheet(g, front, 'control', c.footers.control) + sheet(mirror(g), fact, 'curiosity', c.footers.curiosity)).join('') +
    groups.map((g) => sheet(g, front, 'cut', c.footers.cut)).join('');
  return html(`${c.title}: ${c.subtitle}`, css, body);
}

// Preview for the site: all the complete cards at a glance, because a single page shows only six of them.
function cardsPreviewHtml(kit) {
  const css = `
.page{width:297mm;height:210mm;display:grid;grid-template-columns:repeat(6,44.5mm);gap:3mm;justify-content:center;align-content:center}
.card{border:.3mm solid #c5ccd2;border-radius:3mm;padding:2mm 2mm 0}
.card img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:2mm}
.name{height:13mm;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:10.5pt;line-height:1.15;letter-spacing:.02em;text-wrap:balance}`;
  const card = (x) =>
    `<div class="card"><img src="${image(kit, x.image, 360)}" alt=""><div class="name" data-fit><span>${esc(text(kit, `${x.id}_title`))}</span></div></div>`;
  return html('', css, `<div class="page">${kit.cards.map(card).join('')}</div>`);
}

/* ---------- picture bingo ---------- */

// Every element of the biome (20 to 24), on 6 boards of 6: each picture is on one or two boards, and two boards never
// share more than 2. Small boards from many pictures keep ties rare: two boards finish together about one game in ten,
// against one in four with the former 9 pictures out of 18. The seed is fixed, so every language gets the same boards.
const bingoItems = (kit) => [...kit.cards, ...kit.extra];
function bingoBoards(items) {
  let seed = 7;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const shuffle = (list) => list.map((x) => [random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  for (let tries = 0; tries < 20000; tries++) {
    const uses = new Map(items.map((x) => [x, 0]));
    const boards = [];
    while (boards.length < 6) {
      const board = shuffle(items).sort((a, b) => uses.get(a) - uses.get(b)).slice(0, 6);
      board.forEach((x) => uses.set(x, uses.get(x) + 1));
      boards.push(shuffle(board));
    }
    if (boards.every((a, i) => boards.slice(i + 1).every((b) => a.filter((x) => b.includes(x)).length <= 2))) return boards;
  }
  throw new Error('Could not make the bingo boards');
}

function bingoHtml(kit, copy) {
  const c = copy.bingo;
  const items = bingoItems(kit);
  // Three rows of tiles, whatever their number.
  const columns = Math.ceil(items.length / 3);
  const css = `
@page{size:297mm 210mm;margin:0}
.page{width:297mm;height:210mm}
.tiles-page{padding:8mm 16mm}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:10mm}
.top h1{font-size:25pt}.top .subtitle{font-size:13pt;margin-top:.5mm}
.top .age{margin-top:2mm;font-size:9.5pt}
.top .app{width:104mm;padding:3mm;gap:4mm;flex:none}.top .app svg{width:20mm;height:20mm}.top .app b{font-size:10.5pt}.top .app p{font-size:8.5pt;line-height:1.35}
.steps{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:7mm;margin:4mm 0 3.5mm;font-size:9.5pt;line-height:1.35;counter-reset:s}
.steps li{counter-increment:s;padding-left:9mm;position:relative}
.steps li::before{content:counter(s);position:absolute;left:0;top:0;width:6.5mm;height:6.5mm;border-radius:50%;background:#1A5F8E;color:#fff;font-weight:800;text-align:center;line-height:6.5mm}
.steps b{display:block;font-weight:800;font-size:11pt}
.tiles{display:grid;grid-template-columns:repeat(${columns},33mm);grid-auto-rows:43mm;width:${columns * 33 + 0.25}mm;margin:auto;border:.25mm dashed #9aa3ab;border-width:.25mm 0 0 .25mm}
.cell{display:flex;flex-direction:column;align-items:center}
.cell img{display:block;object-fit:cover;border-radius:2mm}
.label{display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;letter-spacing:.02em;line-height:1.1;text-wrap:balance}
.tiles .cell{border:.25mm dashed #9aa3ab;border-width:0 .25mm .25mm 0;padding-top:2mm}
.tiles img{width:29mm;height:29mm}.tiles .label{width:30mm;height:11mm;font-size:8pt}
.small{position:absolute;left:16mm;right:16mm;bottom:8.5mm;text-align:center;font-size:8pt;color:#5d6770}
.boards{display:grid;grid-template-columns:repeat(2,129mm);gap:13mm;justify-content:center;align-content:center;padding-bottom:4mm}
.board{border:.8mm solid #1A5F8E;border-radius:5mm;padding:3mm 4mm 2mm}
.board header{display:flex;justify-content:space-between;align-items:baseline;padding:0 1mm 2mm;color:#1A5F8E;font-weight:800}
.board header b{font-size:17pt;font-weight:800}.board header span{font-size:10pt}
.board .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:2.5mm}
.board .cell{border:.3mm solid #c5ccd2;border-radius:3mm;padding-top:1.5mm}
.board img{width:55.5mm;height:41mm}.board .label{width:54mm;height:11.5mm;font-size:11.5pt}`;

  const cell = (x) =>
    `<div class="cell"><img src="${image(kit, x.image, 480)}" alt=""><div class="label" data-fit><span>${esc(text(kit, `${x.id}_title`))}</span></div></div>`;
  const board = (list, i) =>
    `<div class="board"><header><b>${esc(c.board)} ${i + 1}</b><span>${esc(c.subtitle)}</span></header><div class="grid">${list.map(cell).join('')}</div></div>`;
  const boards = bingoBoards(items).map(board);

  const body = `<div class="page tiles-page">
<div class="top"><div><h1>${esc(c.title)}</h1><p class="subtitle">${esc(c.subtitle)}</p><span class="age">${esc(c.age)}</span></div>${appBox(copy)}</div>
<ol class="steps">${c.steps.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol>
<div class="tiles">${items.map(cell).join('')}</div>
<p class="small">© Kidamame. ${esc(copy.license)}</p>${foot(c.footers.tiles)}</div>` +
    [0, 2, 4].map((i) => `<div class="page boards">${boards[i]}${boards[i + 1]}${foot(c.footers.boards)}</div>`).join('');
  return html(`${c.title}: ${c.subtitle}`, css, body);
}

/* ---------- classroom bingo: the pictures of every biome ---------- */

// One colour per biome, on boards, tiles and the caller sheet. The tiles also print the biome's name.
const BIOME_COLORS = { alps: '#6E5AA8', savannah: '#C08A12', australia: '#C2452F', arctic: '#2B86C0', sonoran: '#8A5A2E', amazon: '#2F8A4A' };
const MEGA_BOARDS = 30;

function megaItems() {
  return KITS.flatMap((k) => {
    const kit = loadKit(k.id);
    return kit.cards.map((card) => ({ kit, biome: k.id, card, name: text(kit, `${card.id}_title`) }));
  });
}

// 30 boards of 16: each has two or three pictures from every biome, each picture is on 4 or 5 boards,
// and two boards never share more than 4. The seed is fixed, so every language gets the same boards.
function megaBoards(items) {
  let seed = 11;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const shuffle = (list) => list.map((x) => [random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const uses = new Map(items.map((x) => [x, 0]));
  const biomes = KITS.map((k) => k.id);
  const load = (b) => items.filter((x) => x.biome === b).reduce((sum, x) => sum + uses.get(x), 0);
  const boards = [];
  while (boards.length < MEGA_BOARDS) {
    for (let tries = 0; ; tries++) {
      if (tries > 2000) throw new Error('Could not make the bingo boards');
      const order = shuffle(biomes).sort((a, b) => load(a) - load(b));
      const board = order.flatMap((b, i) => items.filter((x) => x.biome === b)
        .map((x) => [uses.get(x) + random() * (tries / 200), x]).sort((x, y) => x[0] - y[0])
        .slice(0, i < 4 ? 3 : 2).map((x) => x[1]));
      if (boards.every((other) => other.filter((x) => board.includes(x)).length <= 4)) {
        board.forEach((x) => uses.set(x, uses.get(x) + 1));
        boards.push(shuffle(board));
        break;
      }
    }
  }
  const counts = [...uses.values()];
  if (Math.min(...counts) < 4 || Math.max(...counts) > 5) throw new Error(`Uneven bingo boards: ${Math.min(...counts)}-${Math.max(...counts)}`);
  return boards;
}

function megaHtml(items, copy) {
  const c = copy.mega;
  const short = (biome) => KITS.find((k) => k.id === biome)[lang].short;
  const pic = (x) => image(x.kit, x.card.image, 240);
  const css = `
@page{size:297mm 210mm;margin:0}
.page{width:297mm;height:210mm}
.label{display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;letter-spacing:.02em;line-height:1.1;text-wrap:balance}
.guide{padding:12mm 16mm;display:grid;grid-template-columns:1fr 88mm;gap:12mm}
.guide h1{font-size:28pt}.guide .subtitle{font-size:13pt}
.intro{font-size:10.5pt;margin-top:3mm}
.guide section{margin-top:6mm}.guide h2{font-size:12.5pt;margin-bottom:2.5mm}
.steps{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;font-size:9.5pt;line-height:1.35;counter-reset:s}
.steps li{counter-increment:s;padding-left:8.5mm;position:relative}
.steps li::before{content:counter(s);position:absolute;left:0;top:0;width:6.5mm;height:6.5mm;border-radius:50%;background:#1A5F8E;color:#fff;font-weight:800;text-align:center;line-height:6.5mm}
.steps b,.variants b{display:block;font-weight:800;font-size:10.5pt}
.variants{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:3mm 7mm;font-size:9.5pt;line-height:1.35}
.print{margin-left:5mm;font-size:9.5pt;line-height:1.35}.print li{margin-bottom:1mm}
.right{display:flex;flex-direction:column;gap:3.5mm}
.legend{list-style:none;display:grid;gap:2mm}
.legend li{display:grid;grid-template-columns:4mm 1fr repeat(3,11mm);gap:2mm;align-items:center;font-weight:800;font-size:10pt}
.legend i{width:4mm;height:11mm;border-radius:1mm}
.legend img{width:11mm;height:11mm;border-radius:1.5mm;object-fit:cover;display:block}
.right .app{padding:4mm;gap:4mm}.right .app svg{width:21mm;height:21mm}.right .app b{font-size:11pt}.right .app p{font-size:8.5pt;line-height:1.35}
.small{font-size:8pt;color:#5d6770;line-height:1.4}
.caller{padding:9mm 12mm}
.caller header{display:flex;align-items:baseline;gap:6mm;margin-bottom:3mm}
.caller h1{font-size:20pt}.caller header p{font-size:10pt;color:#46515b}
.columns{display:grid;grid-template-columns:repeat(6,1fr);gap:4mm}
.col h2{margin:0 0 1.5mm;padding:1mm 2mm;border-radius:1.5mm;color:#fff;font-size:9.5pt;white-space:nowrap}
.col ul{list-style:none}
.col li{display:grid;grid-template-columns:4.2mm 7.6mm 1fr;gap:1.6mm;align-items:center;height:8.75mm;border-bottom:.2mm solid #dde2e6}
.col .box{width:4.2mm;height:4.2mm;border:.4mm solid #0F1B26;border-radius:1mm}
.col img{width:7.6mm;height:7.6mm;border-radius:1mm;object-fit:cover;display:block}
.col span{display:block;font-weight:700;font-size:8pt;line-height:1.1;overflow:hidden}
.tiles{position:absolute;left:9mm;top:13mm;display:grid;grid-template-columns:repeat(9,31mm);grid-auto-rows:46mm;border:.25mm dashed #9aa3ab;border-width:.25mm 0 0 .25mm}
.tile{border:.25mm dashed #9aa3ab;border-width:0 .25mm .25mm 0;padding:1.7mm 1.7mm 0;display:flex;flex-direction:column}
.tile img{width:27.3mm;height:27.3mm;object-fit:cover;border-radius:1.5mm;display:block}
.tile .label{height:9mm;font-size:7.5pt}
.tile .biome{height:4.6mm;border-radius:1mm;color:#fff;font-weight:800;font-size:6.5pt;display:flex;align-items:center;justify-content:center;white-space:nowrap}
.boards{display:grid;grid-template-columns:repeat(2,133mm);gap:9mm;justify-content:center;align-content:center;padding-bottom:5mm}
.board{border:.8mm solid #1A5F8E;border-radius:5mm;padding:2.5mm 3.5mm 3mm}
.board header{display:flex;justify-content:space-between;align-items:baseline;padding:0 1mm 2mm;color:#1A5F8E;font-weight:800}
.board header b{font-size:16pt;font-weight:800}.board header span{font-size:9.5pt}
.board .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.8mm}
.cell{border:.7mm solid;border-radius:2.5mm;padding-top:1mm;display:flex;flex-direction:column;align-items:center}
.cell img{width:26.5mm;height:26.5mm;object-fit:cover;border-radius:1.5mm;display:block}
.cell .label{width:27mm;height:8.6mm;font-size:7.5pt}`;

  const color = (x) => BIOME_COLORS[x.biome];
  const label = (x) => `<div class="label" data-fit><span>${esc(x.name)}</span></div>`;
  const biomes = KITS.map((k) => ({ id: k.id, items: items.filter((x) => x.biome === k.id) }));

  const guide = `<div class="page guide">
<div class="left"><header><h1>${esc(c.title)}</h1><p class="subtitle">${esc(c.subtitle)}</p><span class="age">${esc(c.age)}</span><p class="intro">${esc(c.intro)}</p></header>
<section><h2>${esc(c.stepsTitle)}</h2><ol class="steps">${c.steps.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol></section>
<section><h2>${esc(c.variantsTitle)}</h2><ul class="variants">${c.variants.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ul></section>
<section><h2>${esc(c.printTitle)}</h2><ul class="print">${c.print.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
</div>
<div class="right"><h2>${esc(c.legendTitle)}</h2><ul class="legend">${biomes.map((b) =>
    `<li><i style="background:${BIOME_COLORS[b.id]}"></i>${esc(short(b.id))}${b.items.slice(0, 3).map((x) => `<img src="${pic(x)}" alt="">`).join('')}</li>`).join('')}</ul>
${appBox({ app: c.app })}<p class="small">© Kidamame. ${esc(copy.license)}</p></div>
${foot('')}</div>`;

  const caller = `<div class="page caller"><header><h1>${esc(c.callerTitle)}</h1><p>${esc(c.callerHint)}</p></header>
<div class="columns">${biomes.map((b) => `<div class="col"><h2 style="background:${BIOME_COLORS[b.id]}">${esc(short(b.id))}</h2><ul>${b.items.map((x) =>
    `<li><i class="box"></i><img src="${pic(x)}" alt=""><div data-fit><span>${esc(properName(x.name))}</span></div></li>`).join('')}</ul></div>`).join('')}</div>
${foot(c.footers.caller)}</div>`;

  const tile = (x) => `<div class="tile"><img src="${pic(x)}" alt="">${label(x)}<div class="biome" style="background:${color(x)}">${esc(short(x.biome))}</div></div>`;
  const tiles = [0, 36, 72].map((i) => `<div class="page"><div class="tiles">${items.slice(i, i + 36).map(tile).join('')}</div>${foot(c.footers.tiles)}</div>`).join('');

  const cell = (x) => `<div class="cell" style="border-color:${color(x)}"><img src="${pic(x)}" alt="">${label(x)}</div>`;
  const board = (list, i) =>
    `<div class="board"><header><b>${esc(c.board)} ${i + 1}</b><span>${esc(c.title)}</span></header><div class="grid">${list.map(cell).join('')}</div></div>`;
  const boards = megaBoards(items).map(board);
  const boardPages = [];
  for (let i = 0; i < boards.length; i += 2) boardPages.push(`<div class="page boards">${boards[i]}${boards[i + 1]}${foot(c.footers.boards)}</div>`);

  return html(`${c.title}: ${c.subtitle}`, css, guide + caller + tiles + boardPages.join(''));
}

/* ---------- output ---------- */

function runChrome(markup, args) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kidamame-print-'));
  const source = path.join(tmp, 'page.html');
  fs.writeFileSync(source, markup);
  try {
    execFileSync(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${path.join(tmp, 'profile')}`,
      '--virtual-time-budget=10000', ...args, pathToFileURL(source).href], { stdio: 'ignore', timeout: 120000 });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function report(file) {
  const bytes = fs.statSync(file).size;
  console.log(`${path.relative(ROOT, file)}  ${(bytes / 1e6).toFixed(2)} MB`);
  return bytes;
}

function toPdf(name, markup) {
  const target = path.join(OUT, lang, `${name}.pdf`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  runChrome(markup, ['--no-pdf-header-footer', `--print-to-pdf=${target}`]);
  // A fixed date: the same content gives the same file, so release.js uploads only what really changed.
  const pdf = fs.readFileSync(target, 'latin1').replace(/(\/(?:Creation|Mod)Date \(D:)\d{14}/g, (_, key) => `${key}20261220000000`);
  fs.writeFileSync(target, pdf, 'latin1');
  report(target);
  return target;
}

// The format follows the extension (.webp or .jpg).
function toImage(target, markup, width, height, scale = 1) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  runChrome(markup, [`--window-size=${width},${height}`, `--force-device-scale-factor=${scale}`, `--screenshot=${target}`]);
  report(target);
}

// Six cards and a sheet laid on a table: what you get once it is printed.
const SPOTS = [[26, 330, -9], [1030, 336, 9], [196, 42, -5], [462, 24, 3], [282, 338, 4], [540, 330, -4]];
function sceneHtml(width, height, cards, sheet) {
  const card = ({ src, name }, i) => {
    const [x, y, angle] = SPOTS[i];
    return `<div class="c" style="left:${x}px;top:${y}px;rotate:${angle}deg"><img src="${src}"><b data-fit><span>${esc(name)}</span></b></div>`;
  };
  return `<!doctype html><meta charset="utf-8"><style>${font(800, 'Nunito-ExtraBold.ttf')}
*{box-sizing:border-box;margin:0}body{width:${width}px;height:${height}px;overflow:hidden;background:#DDE8E1;position:relative}
.s{position:absolute;left:50%;top:50%;width:1280px;height:640px;margin:-320px 0 0 -640px}
.c,.p{position:absolute;background:#fff;border-radius:10px;box-shadow:0 14px 34px rgba(15,27,38,.2)}
.c{width:232px;padding:9px 9px 0}.c img{display:block;width:214px;height:214px;border-radius:7px;object-fit:cover}
.c b{display:flex;align-items:center;justify-content:center;height:50px;white-space:nowrap;font:800 21px/1.2 Nunito;letter-spacing:.04em;color:#0F1B26}
.p{border-radius:4px;rotate:5deg;width:560px;left:690px;top:60px}</style>
<div class="s"><img class="p" src="${pathToFileURL(sheet).href}">${cards.map(card).join('')}</div>${fitScript}`;
}

const imagesRoot = path.join(ROOT, 'images/printables');
const heroCard = (kit, id) => ({
  src: image(kit, kit.cards.find((c) => c.id === id).image, 640),
  name: text(kit, `${id}_title`),
});

function exportScenes(dir, cards, sheet) {
  toImage(path.join(dir, `hero-${lang}.webp`), sceneHtml(1280, 640, cards, sheet), 1280, 640, 1.5);
  toImage(path.join(dir, `og-${lang}.jpg`), sceneHtml(1200, 630, cards, sheet), 1200, 630);
}

function buildKit() {
  const kit = loadKit(kitName);
  const words = KITS.find((k) => k.id === kitName)[lang];
  const copy = require(`./copy/${lang}`)({ ...words, tiles: bingoItems(kit).length });

  const onlyPage = (markup, n) => markup.replace('</style>', `.page:not(:nth-child(${n})){display:none!important}</style>`);
  const sheets = [
    ['cards', cardsHtml(kit, copy), () => cardsPreviewHtml(kit)],
    ['bingo', bingoHtml(kit, copy), (markup) => onlyPage(markup, 2)],
  ];
  const pdfs = sheets.map(([key, markup, preview]) => ({ key, markup, preview, file: toPdf(copy.files[key], markup) }));
  if (!web) return;

  const dir = path.join(imagesRoot, kitName);
  const px = (mm) => Math.round((mm * 96) / 25.4);
  const pictureFile = (c) => `${c.id.replace(/_/g, '-')}.webp`;

  // The pictures have no text on them: one set is enough for every language.
  if (lang === LANGS[0]) {
    for (const card of kit.cards) {
      toImage(path.join(dir, pictureFile(card)),
        `<body style="margin:0"><img src="${image(kit, card.image, 640)}" style="display:block;width:480px;height:480px;object-fit:cover">`, 480, 480);
    }
  }

  const data = { _generated: `node tools/printables/build.js ${kitName} ${lang} --web` };
  for (const { key, markup, preview, file } of pdfs) {
    toImage(path.join(dir, `${key}-${lang}.webp`), preview(markup), px(297), px(210));
    data[key] = {
      file: path.basename(file),
      bytes: fs.statSync(file).size,
      pages: (markup.match(/class="page/g) || []).length,
    };
  }
  exportScenes(dir, kit.hero.map((id) => heroCard(kit, id)), path.join(dir, `bingo-${lang}.webp`));

  data.bingo.tiles = bingoItems(kit).length;
  data.pictures = kit.cards.map((c) => ({
    name: properName(text(kit, `${c.id}_title`)),
    fact: text(kit, `${c.id}_fact_${c.fact}`),
    image: `/images/printables/${kitName}/${pictureFile(c)}`,
  }));
  data.heroAnimals = kit.hero.map((id) => properName(text(kit, `${id}_title`)));
  // Pictures of the examples in "How to play", with the names as printed on the cards.
  data.demo = demoCards(kit).map((c) => ({
    name: text(kit, `${c.id}_title`),
    fact: text(kit, `${c.id}_fact_${c.fact}`),
    image: `/images/printables/${kitName}/${pictureFile(c)}`,
  }));
  const target = path.join(ROOT, 'src/data/printables', `${kitName}.${lang}.json`);
  fs.writeFileSync(target, `${JSON.stringify(data, null, 2)}\n`);
  report(target);
}

const INDEX_PICKS = [['alps', 'ibex'], ['amazon', 'toucan'], ['australia', 'kangaroo'], ['arctic', 'polar_bear'], ['savannah', 'elephant'], ['sonoran', 'roadrunner']];

function buildMega() {
  const items = megaItems();
  const copy = require(`./copy/${lang}`)(KITS[0][lang]);
  const markup = megaHtml(items, copy);
  const file = toPdf(MEGA[lang].slug, markup);
  if (!web) return;

  const dir = path.join(imagesRoot, 'mega');
  const px = (mm) => Math.round((mm * 96) / 25.4);
  const onlyPage = (n) => markup.replace('</style>', `.page:not(:nth-child(${n})){display:none!important}</style>`);
  toImage(path.join(dir, `boards-${lang}.webp`), onlyPage(6), px(297), px(210));
  toImage(path.join(dir, `caller-${lang}.webp`), onlyPage(2), px(297), px(210));
  const picks = [['arctic', 'polar_bear'], ['savannah', 'elephant'], ['alps', 'marmot'], ['amazon', 'toucan'], ['sonoran', 'roadrunner'], ['australia', 'kangaroo']];
  exportScenes(dir, picks.map(([name, id]) => heroCard(loadKit(name), id)), path.join(dir, `boards-${lang}.webp`));

  const data = {
    _generated: `node tools/printables/build.js mega ${lang} --web`,
    pdf: { file: path.basename(file), bytes: fs.statSync(file).size, pages: (markup.match(/class="page/g) || []).length },
    boards: MEGA_BOARDS,
    pictures: items.length,
    steps: copy.mega.steps,
    variants: copy.mega.variants,
    print: copy.mega.print,
    heroAnimals: picks.map(([name, id]) => properName(text(loadKit(name), `${id}_title`))),
    biomes: KITS.map((k) => ({
      id: k.id,
      name: k[lang].short,
      color: BIOME_COLORS[k.id],
      pictures: items.filter((x) => x.biome === k.id).map((x) => ({
        name: properName(x.name),
        image: `/images/printables/${k.id}/${x.card.id.replace(/_/g, '-')}.webp`,
      })),
    })),
  };
  const target = path.join(ROOT, 'src/data/printables', `mega.${lang}.json`);
  fs.writeFileSync(target, `${JSON.stringify(data, null, 2)}\n`);
  report(target);
}

// Overview page: one animal per biome next to the classroom bingo.
function buildIndex() {
  exportScenes(imagesRoot, INDEX_PICKS.map(([name, id]) => heroCard(loadKit(name), id)), path.join(imagesRoot, 'mega', `boards-${lang}.webp`));
}

if (kitName === 'index') buildIndex();
else if (kitName === 'mega') buildMega();
else buildKit();
