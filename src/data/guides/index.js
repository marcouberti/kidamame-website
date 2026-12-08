const appsCatalog = require('../apps-catalog');
const situationGuides = require('./situation');
const pillarGuides = require('./pillar');
const alternativesGuides = require('./alternatives');

const SUPPORTED_LANGS = ['en', 'it', 'fr', 'de', 'es', 'pt'];

// Kept local to avoid a circular dependency with ../i18n.
const GUIDE_BASE_PATHS = {
  en: '/guides/',
  it: '/it/guide/',
  fr: '/fr/guides/',
  de: '/de/ratgeber/',
  es: '/es/guias/',
  pt: '/pt/guias/'
};

const localeGuides = {
  fr: require('./locales/fr'),
  de: require('./locales/de'),
  es: require('./locales/es'),
  pt: require('./locales/pt')
};

const rawGuides = [...situationGuides, ...pillarGuides, ...alternativesGuides];
const GUIDES = rawGuides.map((guide) => {
  const enriched = { ...guide };
  for (const [lang, map] of Object.entries(localeGuides)) {
    const loc = map[guide.id];
    if (!loc) {
      throw new Error(`Missing ${lang} locale entry for guide "${guide.id}"`);
    }
    enriched[lang] = loc;
  }
  return enriched;
});
const GUIDES_BY_ID = Object.fromEntries(GUIDES.map((g) => [g.id, g]));

function getGuidesMeta(lang) {
  return GUIDES.map((guide) => {
    const loc = guide[lang] || guide.en;
    return {
      id: guide.id,
      slug: loc.slug,
      group: guide.group,
      badge: loc.badge,
      icon: guide.icon,
      readTime: loc.readTime,
      shortTitle: loc.shortTitle,
      title: loc.title,
      description: loc.description,
      tags: loc.tags || []
    };
  });
}

function getGuideTranslationGroups() {
  return GUIDES.map((guide) => {
    const urls = {};
    for (const lang of SUPPORTED_LANGS) {
      urls[lang] = `${GUIDE_BASE_PATHS[lang]}${guide[lang].slug}/`;
    }
    return {
      id: guide.id,
      priority: '0.6',
      changefreq: 'monthly',
      urls
    };
  });
}

function resolveGuideApp(appEntry, index, locGuide, lang, langConfig) {
  const appId = typeof appEntry === 'string' ? appEntry : appEntry[lang] || appEntry.en;
  const base = appsCatalog[appId];
  if (!base) {
    throw new Error(`Unknown app id "${appId}" in guide "${locGuide.slug}"`);
  }

  const isKidamame = Boolean(base.isKidamame);
  const override = isKidamame ? (locGuide.kidamame || {}) : ((locGuide.appOverrides && locGuide.appOverrides[appId]) || {});

  return {
    number: index + 1,
    id: base.id,
    isKidamame,
    url: isKidamame ? langConfig.discoveryPath : base.url,
    shortName: override.shortName || base.shortName[lang],
    name: override.name || base.name[lang],
    tagline: override.tagline || base.tagline[lang],
    ages: override.ages || base.ages,
    offline: override.offline || base.offline[lang],
    pricing: override.pricing || base.pricing[lang],
    pill: override.pill || base.pill[lang],
    specs: override.specs || base.specs[lang],
    paragraphs: override.paragraphs || base.paragraphs[lang],
    bullets: override.bullets || null,
    highlight: isKidamame ? null : (override.highlight || base.highlight[lang])
  };
}

function resolveGuideViewModel(guide, lang, langConfig) {
  const loc = guide[lang] || guide.en;
  const apps = guide.apps.map((entry, idx) => resolveGuideApp(entry, idx, loc, lang, langConfig));
  const relatedSlugs = (guide.relatedIds || [])
    .map((id) => GUIDES_BY_ID[id])
    .filter(Boolean)
    .map((target) => (target[lang] || target.en).slug);

  return {
    id: guide.id,
    group: guide.group,
    icon: guide.icon,
    heroImage: guide.heroImage,
    slug: loc.slug,
    title: loc.title,
    description: loc.description,
    keywords: loc.keywords,
    breadcrumb: loc.breadcrumb,
    h1Html: loc.h1Html,
    lead: loc.lead,
    heroAlt: loc.heroAlt,
    introTitle: loc.introTitle,
    introParagraphs: loc.introParagraphs,
    tableTitle: loc.tableTitle,
    tableCaption: loc.tableCaption,
    tableHeaders: loc.tableHeaders,
    listTitle: loc.listTitle,
    apps,
    closingSection: loc.closingSection || null,
    relatedSlugs
  };
}

module.exports = {
  SUPPORTED_LANGS,
  GUIDES,
  GUIDES_BY_ID,
  getGuidesMeta,
  getGuideTranslationGroups,
  resolveGuideViewModel
};
