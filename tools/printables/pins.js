/**
 * Pinterest pins (1000 x 1500) for the printables, made from the pictures of the site pages.
 *
 *   node tools/printables/pins.js [pin ...]      e.g. node tools/printables/pins.js arctic mega   (default: all)
 *
 * Writes tools/printables/out/pins/en/ (git-ignored): one JPG per pin, plus pins.md with title, description, link and
 * alternative text to paste. Run build.js with --web first if the kits have changed.
 * English only for now. NOTE: Strictly no em dashes (use commas, colons, parentheses, or hyphens).
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const { pathToFileURL } = require('url');
const { KITS, kitPath, megaPath } = require('../../src/data/printables/kits');

const run = promisify(execFile);
const ROOT = path.resolve(__dirname, '../..');
const APP = path.resolve(process.env.KIDAMAME_APP_DIR || path.join(ROOT, '../kidamame-discovery-unity'));
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const LANG = 'en';
const OUT = path.join(__dirname, 'out/pins', LANG);
const SITE = 'https://www.kidamame.com';

// color: header; tint: table; cards: the first one is shown in its three parts; title lines are broken by hand.
const PINS = {
  mega: {
    color: '#1A5F8E', tint: '#DDE8E1',
    title: ['Classroom', 'Animal Bingo'], sub: '30 different boards · 108 pictures', note: 'For classrooms and parties, ages 5+',
    cards: [['arctic', 'Polar bear'], ['amazon', 'Toucan'], ['australia', 'Red kangaroo']],
    pinTitle: 'Free Printable Animal Bingo for the Classroom: 30 Different Boards',
    text: 'Free printable animal bingo for up to 30 players: 30 different boards, 108 calling cards and a caller sheet. Children meet animals from six biomes, from the Arctic to the Amazon rainforest. Great for kindergarten and elementary classrooms, indoor recess, rainy days and birthday parties. Ages 5 and up. Download the PDF, no sign-up needed.',
    alt: 'Two printable animal bingo boards with illustrated animals, next to polar bear, red kangaroo and toucan calling cards.',
  },
  arctic: {
    color: '#1F6FA8', tint: '#DCE9F3', title: ['Arctic', 'Animals'], cards: ['Puffin', 'Polar bear', 'Reindeer'],
    pinTitle: 'Free Arctic Animals 3-Part Cards and Bingo (Printable PDF)',
    text: 'Free Arctic animals printables for preschool and kindergarten: 18 Montessori-inspired 3-part cards with a fun fact for each picture, plus a picture bingo with 6 boards. Polar bear, narwhal, puffin, walrus, snowy owl and more. Perfect for a winter or polar animals unit. Download the PDFs, no sign-up needed.',
  },
  alps: {
    color: '#5B4A94', tint: '#E6E2F0', title: ['Alpine', 'Animals'], cards: ['Fox', 'Marmot', 'Ibex'],
    pinTitle: 'Free Mountain Animals 3-Part Cards and Bingo: The Alps (Printable PDF)',
    text: 'Free mountain animals printables: 18 Montessori-inspired 3-part cards from the Alps with a fun fact for each picture, plus a picture bingo with 6 boards. Fox, marmot, ibex, golden eagle, brown bear and more. A calm activity for preschool, kindergarten and homeschool nature study. Download the PDFs, no sign-up needed.',
  },
  savannah: {
    color: '#96600A', tint: '#F4EAD2', title: ['African Savanna', 'Animals'], cards: ['Lion', 'Giraffe', 'Zebra'],
    pinTitle: 'Free African Savanna Animals 3-Part Cards and Bingo (Printable PDF)',
    text: 'Free African savanna animals printables for preschool and kindergarten: 18 Montessori-inspired 3-part cards with a fun fact for each picture, plus a picture bingo with 6 boards. Lion, elephant, giraffe, zebra, cheetah and more. Lovely for a safari theme or a study of Africa. Download the PDFs, no sign-up needed.',
  },
  australia: {
    color: '#AE3B26', tint: '#F6E3DA', title: ['Australian', 'Animals'], cards: ['Emu', 'Red kangaroo', 'Echidna'],
    pinTitle: 'Free Australian Animals 3-Part Cards and Bingo (Printable PDF)',
    text: 'Free Australian animals printables for preschool and kindergarten: 18 Montessori-inspired 3-part cards with a fun fact for each picture, plus a picture bingo with 6 boards. Kangaroo, emu, echidna, dingo, thorny devil and more. Great for a continent study or homeschool geography. Download the PDFs, no sign-up needed.',
  },
  sonoran: {
    color: '#80502A', tint: '#F2E6D8', title: ['Desert', 'Animals'], cards: ['Coyote', 'Roadrunner', 'Desert tortoise'],
    pinTitle: 'Free Desert Animals 3-Part Cards and Bingo: Sonoran Desert (Printable PDF)',
    text: 'Free desert animals printables for preschool and kindergarten: 18 Montessori-inspired 3-part cards from the Sonoran Desert with a fun fact for each picture, plus a picture bingo with 6 boards. Coyote, roadrunner, desert tortoise, rattlesnake, saguaro cactus and more. Great for a desert habitat unit. Download the PDFs, no sign-up needed.',
  },
  amazon: {
    color: '#25763D', tint: '#DFECDD', title: ['Rainforest', 'Animals'], cards: ['Sloth', 'Toucan', 'Jaguar'],
    pinTitle: 'Free Rainforest Animals 3-Part Cards and Bingo: The Amazon (Printable PDF)',
    text: 'Free rainforest animals printables for preschool and kindergarten: 18 Montessori-inspired 3-part cards from the Amazon with a fun fact for each picture, plus a picture bingo with 6 boards. Sloth, toucan, jaguar, capybara, poison dart frog and more. Great for a rainforest habitat unit. Download the PDFs, no sign-up needed.',
  },
};

const url = (file) => pathToFileURL(path.join(ROOT, file)).href;
const data = (id) => require(`../../src/data/printables/${id}.${LANG}.json`);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const at = ([x, y, angle]) => `left:${x}px;top:${y}px;rotate:${angle}deg`;

function picture(kit, name) {
  const found = data(kit).pictures.find((p) => p.name === name);
  if (!found) throw new Error(`No picture "${name}" in ${kit}`);
  return url(found.image);
}

const card = (src, name, spot, biome) =>
  `<div class="paper card" style="${at(spot)}">${src ? `<img src="${src}">` : ''}${name ? `<b>${esc(name)}</b>` : ''}${biome ? `<em style="background:${biome.color}">${esc(biome.name)}</em>` : ''}</div>`;

// One board cut out of the preview of a page with two; box: its place in the 1123 x 794 preview.
function board(file, box, width, spot) {
  const [x, y, w, h] = box;
  const k = width / w;
  return `<div class="paper board" style="${at(spot)}"><i style="width:${width}px;height:${Math.round(h * k)}px;background:url('${url(file)}') ${-x * k}px ${-y * k}px/${1123 * k}px auto"></i></div>`;
}

function kitTable(id, pin) {
  const [a, b, c] = pin.cards;
  return board(`images/printables/${id}/bingo-${LANG}.webp`, [47, 37, 492, 705], 420, [522, 520, 4]) +
    card(picture(id, c), c, [262, 745, 4]) + card(picture(id, b), b, [36, 518, -5]) +
    card(picture(id, a), a, [44, 1068, -3]) + card(picture(id, a), '', [372, 1110, 3]) + card('', a, [686, 1262, -4]);
}

function megaTable(pin) {
  const file = `images/printables/mega/boards-${LANG}.webp`;
  // The calling cards carry the name and colour of their biome, as in the PDF.
  const spots = [[36, 1034, -5], [690, 1040, 5], [364, 1052, 2]];
  const biome = (kit) => data('mega').biomes.find((x) => x.id === kit);
  return board(file, [576, 62, 507, 651], 470, [486, 590, 5]) + board(file, [40, 62, 507, 651], 520, [38, 520, -4]) +
    pin.cards.map(([kit, name], i) => card(picture(kit, name), name, spots[i], biome(kit))).join('');
}

function pinHtml(id, pin) {
  const font = (weight, file) =>
    `@font-face{font-family:Nunito;font-weight:${weight};src:url("${pathToFileURL(path.join(APP, 'Assets/Resources/Fonts', file)).href}")}`;
  const sub = pin.sub || '3-part cards + picture bingo';
  const note = pin.note || `18 cards with fun facts · ages 3+`;
  return `<!doctype html><meta charset="utf-8"><style>${font(700, 'Nunito-Bold.ttf')}${font(800, 'Nunito-ExtraBold.ttf')}
*{box-sizing:border-box;margin:0}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:${pin.tint};font:700 36px/1.25 Nunito;color:#0F1B26}
header{position:absolute;inset:0 0 auto;height:480px;background:${pin.color};color:#fff;text-align:center;padding-top:44px}
.pill{display:inline-block;background:#FFD76A;color:#0F1B26;font-weight:800;font-size:32px;letter-spacing:.06em;border-radius:99px;padding:6px 30px}
h1{font-weight:800;font-size:116px;line-height:1;letter-spacing:-.02em;margin:18px 0 16px;white-space:nowrap}
h1 span{display:block;width:max-content;margin:auto}
.sub{font-weight:800;font-size:46px;line-height:1.15}.note{font-size:34px;margin-top:4px}
.paper{position:absolute;background:#fff;border-radius:14px;box-shadow:0 16px 36px rgba(15,27,38,.26)}
.card{width:276px;padding:11px}
.card img{display:block;width:254px;height:254px;border-radius:9px;object-fit:cover}
.card b{display:flex;align-items:center;justify-content:center;height:50px;margin-bottom:-6px;font:800 27px/1 Nunito;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}
.card em{display:block;margin-top:4px;border-radius:7px;color:#fff;text-align:center;font:800 19px/30px Nunito}
.board{padding:12px;border-radius:10px}.board i{display:block}
footer{position:absolute;inset:auto 0 0;height:84px;background:#fff;display:flex;align-items:center;justify-content:center;gap:16px;font-weight:800;font-size:36px}
footer img{width:54px;height:54px;border-radius:22.5%}
</style><header><p class="pill">FREE PRINTABLE</p><h1>${pin.title.map((x) => `<span>${esc(x)}</span>`).join('')}</h1>
<p class="sub">${esc(sub)}</p><p class="note">${esc(note)}</p></header>
${id === 'mega' ? megaTable(pin) : kitTable(id, pin)}
<footer><img src="${url('images/nav_fox_icon_120.jpg')}">kidamame.com</footer>
<script>document.fonts.ready.then(()=>{
  const fit=(el,max)=>{let s=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>max&&s>12)el.style.fontSize=(s-=1)+'px'};
  const h=document.querySelector('h1');let s=116;while([...h.children].some(x=>x.offsetWidth>900))h.style.fontSize=(s-=2)+'px';
  document.querySelectorAll('.card b').forEach(b=>fit(b,254));
})</script>`;
}

async function make(id) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kidamame-pin-'));
  const file = path.join(OUT, `${fileName(id)}.jpg`);
  try {
    fs.writeFileSync(path.join(tmp, 'pin.html'), pinHtml(id, PINS[id]));
    const shot = path.join(tmp, 'pin.png');
    await run(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${path.join(tmp, 'profile')}`,
      '--virtual-time-budget=10000', '--window-size=1000,1500', `--screenshot=${shot}`, pathToFileURL(path.join(tmp, 'pin.html')).href], { timeout: 60000 });
    await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '88', shot, '--out', file]);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  console.log(`${path.relative(ROOT, file)}  ${Math.round(fs.statSync(file).size / 1000)} KB`);
}

const kitOf = (id) => KITS.find((k) => k.id === id);
const link = (id) => SITE + (id === 'mega' ? megaPath(LANG) : kitPath(kitOf(id), LANG));
const fileName = (id) => `pin-${id === 'mega' ? 'classroom-animal-bingo' : kitOf(id)[LANG].slug}`;

function notes() {
  const alt = (id, p) => p.alt ||
    `Printable ${p.title.join(' ')} 3-part cards (${p.cards.join(', ')}) next to an illustrated picture bingo board.`;
  return `# Pinterest pins, English\n\n${Object.entries(PINS).map(([id, p], i) => {
    if (p.pinTitle.length > 100 || p.text.length > 500) throw new Error(`Text too long for Pinterest: ${id}`);
    return `## ${i + 1}. ${p.title.join(' ')}\n\nImage: \`${fileName(id)}.jpg\`\n\n` +
      [['Title', p.pinTitle], ['Description', p.text], ['Link', link(id)], ['Alt text', alt(id, p)]]
        .map(([k, v]) => `**${k}**\n\n\`\`\`text\n${v}\n\`\`\`\n`).join('\n');
  }).join('\n')}`;
}

(async () => {
  const ids = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(PINS);
  const unknown = ids.filter((id) => !PINS[id]);
  if (unknown.length) throw new Error(`Unknown pin: ${unknown.join(', ')}`);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'pins.md'), notes());
  // Four at a time: Chrome is heavy.
  const queue = [...ids];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await make(queue.shift()); }));
})();
