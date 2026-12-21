const ejs = require('ejs');
const fs = require('fs-extra');
const path = require('path');
const homeCopy = require('./src/data/pages/home');
const discoveryCopy = require('./src/data/pages/discovery');
const pressKitCopy = require('./src/data/pages/press-kit');
const printablesCopy = require('./src/data/pages/printables');
const guidesHubCopy = require('./src/data/guides-hub');
const { SUPPORTED_LANGS, GUIDES, getGuidesMeta, resolveGuideViewModel } = require('./src/data/guides');
const { SITE_URL, LANG_CONFIG, TRANSLATION_GROUPS, getPageI18n } = require('./src/data/i18n');
const UI_STRINGS = require('./src/data/ui-strings');
const { getStoreBadges } = require('./src/data/store-badges');

const srcDir = path.join(__dirname, 'src', 'pages');
const templatesDir = path.join(__dirname, 'src', 'templates');
const outDir = __dirname; // Output to root

async function getEjsFiles(dir, baseDir = dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    let results = [];
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            const nested = await getEjsFiles(fullPath, baseDir);
            results = results.concat(nested);
        } else if (entry.isFile() && entry.name.endsWith('.ejs')) {
            results.push(path.relative(baseDir, fullPath));
        }
    }
    return results;
}

function getWebPath(relTemplate) {
    const posixRel = relTemplate.split(path.sep).join('/');
    const dir = path.posix.dirname(posixRel);
    const fileName = path.posix.basename(posixRel, '.ejs');

    if (fileName === 'index') {
        return dir === '.' ? '/' : `/${dir}/`;
    }
    return dir === '.' ? `/${fileName}/` : `/${dir}/${fileName}/`;
}

function escapeXml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

async function generateSitemap(publicPages) {
    const defaultLastmod = '2026-12-08';
    const pageMap = new Map(publicPages.map((p) => [p.relPath, p]));
    const emitted = new Set();
    const orderedUrls = [];

    // Emit translated groups first using their defined priority and changefreq
    for (const group of TRANSLATION_GROUPS) {
        for (const relPath of Object.values(group.urls)) {
            if (pageMap.has(relPath) && !emitted.has(relPath)) {
                orderedUrls.push({
                    relPath,
                    priority: group.priority,
                    changefreq: group.changefreq,
                    lastmod: pageMap.get(relPath).lastmod,
                    alternates: pageMap.get(relPath).alternates
                });
                emitted.add(relPath);
            }
        }
    }

    // Emit remaining public pages (any page without translations)
    const remaining = publicPages
        .filter((p) => !emitted.has(p.relPath))
        .sort((a, b) => a.relPath.localeCompare(b.relPath));

    for (const item of remaining) {
        orderedUrls.push({
            relPath: item.relPath,
            priority: '0.6',
            changefreq: 'monthly',
            lastmod: item.lastmod,
            alternates: item.alternates
        });
    }

    const lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '        xmlns:xhtml="http://www.w3.org/1999/xhtml">'
    ];

    for (const entry of orderedUrls) {
        lines.push('  <url>');
        lines.push(`    <loc>${escapeXml(SITE_URL + entry.relPath)}</loc>`);
        for (const alt of entry.alternates) {
            lines.push(
                `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
            );
        }
        lines.push(`    <lastmod>${entry.lastmod || defaultLastmod}</lastmod>`);
        lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
        lines.push(`    <priority>${entry.priority}</priority>`);
        lines.push('  </url>');
    }

    lines.push('</urlset>');
    await fs.writeFile(path.join(outDir, 'sitemap.xml'), lines.join('\n') + '\n');
    console.log(`Generated sitemap.xml with ${orderedUrls.length} URLs.`);
}

async function build() {
    try {
        // Ensure source exists
        if (!fs.existsSync(srcDir)) {
            console.error('Source directory not found:', srcDir);
            return;
        }

        // Get all .ejs files in src/pages (including subdirectories like guides/ and it/)
        const templates = await getEjsFiles(srcDir);
        const publicPages = [];
        const excludedPaths = new Set(['/cookie/', '/privacy/', '/terms/']);

        for (const relTemplate of templates) {
            const filePath = path.join(srcDir, relTemplate);
            const relDir = path.dirname(relTemplate);
            const fileName = path.basename(relTemplate, '.ejs');
            const relPath = getWebPath(relTemplate);
            const i18n = getPageI18n(relPath);

            let outFile;
            if (fileName === 'index') {
                const targetDir = relDir === '.' ? outDir : path.join(outDir, relDir);
                await fs.ensureDir(targetDir);
                outFile = path.join(targetDir, 'index.html');
                console.log(`Compiling ${relTemplate} to ${path.relative(outDir, outFile)}...`);
            } else {
                const subDir = relDir === '.'
                    ? path.join(outDir, fileName)
                    : path.join(outDir, relDir, fileName);
                await fs.ensureDir(subDir);
                outFile = path.join(subDir, 'index.html');
                console.log(`Compiling ${relTemplate} to ${path.relative(outDir, outFile)}...`);
            }

            const data = {
                year: new Date().getFullYear(),
                guides: getGuidesMeta(i18n.lang),
                lang: i18n.lang,
                langConfig: i18n.langConfig,
                ui: UI_STRINGS[i18n.lang],
                stores: getStoreBadges(i18n.lang),
                allLangs: Object.values(LANG_CONFIG),
                alternates: i18n.alternates,
                switchUrls: i18n.switchUrls,
                currentPath: relPath
            };

            const html = await ejs.renderFile(filePath, data, {
                root: path.join(__dirname, 'src')
            });

            await fs.writeFile(outFile, html);
            console.log(`Generated ${outFile}`);

            if (!excludedPaths.has(relPath)) {
                publicPages.push({
                    relPath,
                    alternates: i18n.alternates
                });
            }
        }

        // Data-driven single-template rendering for Home, Discovery, Press Kit, Guides Hub, and all 19 SEO Guides
        const homeTemplate = path.join(templatesDir, 'home.ejs');
        const discoveryTemplate = path.join(templatesDir, 'discovery.ejs');
        const hubTemplate = path.join(templatesDir, 'guides-hub.ejs');
        const guideTemplate = path.join(templatesDir, 'guide.ejs');
        const pressKitTemplate = path.join(templatesDir, 'press-kit.ejs');
        const printablesIndexTemplate = path.join(templatesDir, 'printables-index.ejs');
        const printableTemplate = path.join(templatesDir, 'printable.ejs');
        const printableMegaTemplate = path.join(templatesDir, 'printable-mega.ejs');

        async function renderLocalizedTemplate(templateFile, relPath, extraData, targetPublicPages) {
            const pageI18n = getPageI18n(relPath);
            const segments = relPath.split('/').filter(Boolean);
            const targetDir = segments.length ? path.join(outDir, ...segments) : outDir;
            await fs.ensureDir(targetDir);
            const outFile = path.join(targetDir, 'index.html');
            const html = await ejs.renderFile(templateFile, {
                year: new Date().getFullYear(),
                guides: extraData.guides,
                canonicalUrl: SITE_URL + relPath,
                lang: pageI18n.lang,
                langConfig: pageI18n.langConfig,
                ui: UI_STRINGS[pageI18n.lang],
                stores: getStoreBadges(pageI18n.lang),
                allLangs: Object.values(LANG_CONFIG),
                alternates: pageI18n.alternates,
                switchUrls: pageI18n.switchUrls,
                currentPath: relPath,
                ...extraData
            }, {
                root: path.join(__dirname, 'src')
            });
            await fs.writeFile(outFile, html);
            console.log(`Generated ${outFile}`);
            targetPublicPages.push({ relPath, alternates: pageI18n.alternates, lastmod: extraData.lastmod });
            return pageI18n;
        }

        for (const lang of SUPPORTED_LANGS) {
            const guidesForLang = getGuidesMeta(lang);
            const lc = LANG_CONFIG[lang];

            // Render localized Home, Discovery, and Guides Hub
            await renderLocalizedTemplate(homeTemplate, lc.homePath, {
                guides: guidesForLang,
                home: homeCopy[lang]
            }, publicPages);

            await renderLocalizedTemplate(discoveryTemplate, lc.discoveryPath, {
                guides: guidesForLang,
                page: discoveryCopy[lang]
            }, publicPages);

            await renderLocalizedTemplate(pressKitTemplate, lc.pressKitPath, {
                guides: guidesForLang,
                page: pressKitCopy[lang]
            }, publicPages);

            // Printable kits (free PDFs): overview, one page per biome and the classroom bingo
            const printables = printablesCopy[lang];
            await renderLocalizedTemplate(printablesIndexTemplate, printables.index.path, {
                guides: guidesForLang,
                page: printables.index,
                kits: printables.kits,
                mega: printables.mega,
                lastmod: printables.index.published
            }, publicPages);
            for (const printable of printables.kits) {
                await renderLocalizedTemplate(printableTemplate, printable.path, {
                    guides: guidesForLang,
                    page: printable,
                    printables,
                    lastmod: printable.published
                }, publicPages);
            }
            await renderLocalizedTemplate(printableMegaTemplate, printables.mega.path, {
                guides: guidesForLang,
                page: printables.mega,
                printables,
                lastmod: printables.mega.published
            }, publicPages);

            const hubI18n = await renderLocalizedTemplate(hubTemplate, lc.guidesPath, {
                guides: guidesForLang,
                hub: guidesHubCopy[lang]
            }, publicPages);

            // Render each of the 19 Guides in this language from a single shared template
            for (const rawGuide of GUIDES) {
                const guideVm = resolveGuideViewModel(rawGuide, lang, hubI18n.langConfig);
                const guideRelPath = `${lc.guidesPath}${guideVm.slug}/`;
                await renderLocalizedTemplate(guideTemplate, guideRelPath, {
                    guides: guidesForLang,
                    guide: guideVm
                }, publicPages);
            }
        }

        await generateSitemap(publicPages);
        console.log('Build completed successfully.');
    } catch (err) {
        console.error('Build failed:', err);
        process.exit(1);
    }
}

build();
