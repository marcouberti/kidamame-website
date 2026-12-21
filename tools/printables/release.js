/**
 * Uploads the PDFs of the printable kits to the GitHub release the site links to.
 *
 *   node tools/printables/release.js           upload the PDFs that changed (needs the GitHub CLI, logged in)
 *   node tools/printables/release.js --dry     only say what would be uploaded
 *   node tools/printables/release.js --stats   downloads of each PDF (no login needed)
 *
 * Takes the files from tools/printables/out/, written by build.js. Links never change, but GitHub restarts the download
 * count of a file that is replaced: the old count is printed before the upload.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { KITS, PRINTABLE_PATHS, PDF_RELEASE } = require('../../src/data/printables/kits');

const { repo, tag } = PDF_RELEASE;
const API = `https://api.github.com/repos/${repo}/releases`;

// Every PDF the site links to, with the size it shows.
function sitePdfs() {
  return Object.keys(PRINTABLE_PATHS).flatMap((lang) => [...KITS.map((k) => k.id), 'mega'].flatMap((id) => {
    const data = require(`../../src/data/printables/${id}.${lang}.json`);
    return [data.cards, data.bingo, data.pdf].filter(Boolean).map(({ file, bytes }) => ({ file, bytes, lang, source: path.join(__dirname, 'out', lang, file) }));
  }));
}

async function github(url) {
  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub answered ${response.status} to ${url}`);
  return response.json();
}

async function publishedAssets() {
  const release = await github(`${API}/tags/${tag}`);
  if (!release) return null;
  const assets = [];
  for (let page = 1; ; page++) {
    const list = await github(`${API}/${release.id}/assets?per_page=100&page=${page}`);
    assets.push(...list);
    if (list.length < 100) return new Map(assets.map((a) => [a.name, a]));
  }
}

async function main() {
  const pdfs = sitePdfs();
  const assets = await publishedAssets();

  if (process.argv.includes('--stats')) {
    if (!assets) throw new Error(`There is no "${tag}" release yet`);
    const rows = pdfs.map(({ file, lang }) => ({ lang, file, downloads: assets.get(file)?.download_count ?? 0 }));
    console.table(rows.sort((a, b) => b.downloads - a.downloads));
    console.log(`Total: ${rows.reduce((sum, r) => sum + r.downloads, 0)}`);
    return;
  }

  if (new Set(pdfs.map((p) => p.file)).size !== pdfs.length) throw new Error('Two PDFs have the same name: a release has no folders');
  for (const { file, bytes, source } of pdfs) {
    if (!fs.existsSync(source)) throw new Error(`Missing ${source}: run build.js`);
    if (fs.statSync(source).size !== bytes) throw new Error(`${file} is not the version the site describes: run build.js with --web`);
  }
  const changed = pdfs.filter(({ file, source }) => {
    const digest = crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex');
    return assets?.get(file)?.digest !== `sha256:${digest}`;
  });
  for (const { file } of changed) {
    const old = assets?.get(file);
    console.log(old ? `replace ${file} (${old.download_count} downloads so far)` : `add     ${file}`);
  }
  console.log(`${changed.length} of ${pdfs.length} PDFs to upload`);
  if (process.argv.includes('--dry')) return;

  const gh = (...args) => execFileSync('gh', [...args, '--repo', repo], { stdio: 'inherit' });
  if (!assets) {
    // Never "latest": that is the press kit.
    gh('release', 'create', tag, '--latest=false', '--title', 'Printable kits (PDF)',
      '--notes', 'PDF files of the free printable kits at https://www.kidamame.com/printables/. Free for personal and classroom use. Not for resale.');
  }
  for (let i = 0; i < changed.length; i += 10) {
    gh('release', 'upload', tag, ...changed.slice(i, i + 10).map((p) => p.source), '--clobber');
  }
  console.log('Done');
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
