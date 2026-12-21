const { getGuideTranslationGroups } = require('./guides');
const { PRINTABLE_PATHS, getPrintableTranslationGroups } = require('./printables/kits');
const SITE_URL = 'https://www.kidamame.com';

const LANG_CONFIG = {
  en: {
    code: 'en',
    ogLocale: 'en_US',
    prefix: '',
    homePath: '/',
    discoveryPath: '/discovery/',
    guidesPath: '/guides/',
    pressKitPath: '/press-kit/',
    printablesPath: PRINTABLE_PATHS.en,
    label: 'EN',
    nativeName: 'English'
  },
  it: {
    code: 'it',
    ogLocale: 'it_IT',
    prefix: '/it',
    homePath: '/it/',
    discoveryPath: '/it/discovery/',
    guidesPath: '/it/guide/',
    pressKitPath: '/it/press-kit/',
    printablesPath: PRINTABLE_PATHS.it,
    label: 'IT',
    nativeName: 'Italiano'
  },
  fr: {
    code: 'fr',
    ogLocale: 'fr_FR',
    prefix: '/fr',
    homePath: '/fr/',
    discoveryPath: '/fr/discovery/',
    guidesPath: '/fr/guides/',
    pressKitPath: '/fr/kit-presse/',
    printablesPath: PRINTABLE_PATHS.fr,
    label: 'FR',
    nativeName: 'Français'
  },
  de: {
    code: 'de',
    ogLocale: 'de_DE',
    prefix: '/de',
    homePath: '/de/',
    discoveryPath: '/de/discovery/',
    guidesPath: '/de/ratgeber/',
    pressKitPath: '/de/pressemappe/',
    printablesPath: PRINTABLE_PATHS.de,
    label: 'DE',
    nativeName: 'Deutsch'
  },
  es: {
    code: 'es',
    ogLocale: 'es_ES',
    prefix: '/es',
    homePath: '/es/',
    discoveryPath: '/es/discovery/',
    guidesPath: '/es/guias/',
    pressKitPath: '/es/kit-de-prensa/',
    printablesPath: PRINTABLE_PATHS.es,
    label: 'ES',
    nativeName: 'Español'
  },
  pt: {
    code: 'pt',
    ogLocale: 'pt_PT',
    prefix: '/pt',
    homePath: '/pt/',
    discoveryPath: '/pt/discovery/',
    guidesPath: '/pt/guias/',
    pressKitPath: '/pt/kit-de-imprensa/',
    printablesPath: PRINTABLE_PATHS.pt,
    label: 'PT',
    nativeName: 'Português'
  }
};

const TRANSLATION_GROUPS = [
  {
    id: 'home',
    priority: '1.0',
    changefreq: 'weekly',
    urls: {
      en: '/',
      it: '/it/',
      fr: '/fr/',
      de: '/de/',
      es: '/es/',
      pt: '/pt/'
    }
  },
  {
    id: 'discovery',
    priority: '0.9',
    changefreq: 'monthly',
    urls: {
      en: '/discovery/',
      it: '/it/discovery/',
      fr: '/fr/discovery/',
      de: '/de/discovery/',
      es: '/es/discovery/',
      pt: '/pt/discovery/'
    }
  },
  {
    id: 'guides-index',
    priority: '0.7',
    changefreq: 'weekly',
    urls: {
      en: '/guides/',
      it: '/it/guide/',
      fr: '/fr/guides/',
      de: '/de/ratgeber/',
      es: '/es/guias/',
      pt: '/pt/guias/'
    }
  },
  {
    id: 'press-kit',
    priority: '0.8',
    changefreq: 'monthly',
    urls: {
      en: '/press-kit/',
      it: '/it/press-kit/',
      fr: '/fr/kit-presse/',
      de: '/de/pressemappe/',
      es: '/es/kit-de-prensa/',
      pt: '/pt/kit-de-imprensa/'
    }
  },
  ...getPrintableTranslationGroups(),
  ...getGuideTranslationGroups()
];

function detectLangFromPath(relPath) {
  for (const cfg of Object.values(LANG_CONFIG)) {
    if (cfg.prefix && relPath.startsWith(cfg.prefix + '/')) {
      return cfg.code;
    }
  }
  return 'en';
}

function getPageI18n(relPath) {
  const lang = detectLangFromPath(relPath);
  const group = TRANSLATION_GROUPS.find((g) => Object.values(g.urls).includes(relPath));

  if (group) {
    const alternates = Object.entries(group.urls).map(([code, p]) => ({
      hreflang: code,
      href: SITE_URL + p,
      ogLocale: LANG_CONFIG[code].ogLocale
    }));
    alternates.push({
      hreflang: 'x-default',
      href: SITE_URL + group.urls.en
    });

    const switchUrls = { ...group.urls };
    return {
      lang,
      langConfig: LANG_CONFIG[lang],
      alternates,
      switchUrls
    };
  }

  const switchUrls = {};
  for (const [code, cfg] of Object.entries(LANG_CONFIG)) {
    switchUrls[code] = code === 'en' ? relPath : cfg.homePath;
  }

  return {
    lang,
    langConfig: LANG_CONFIG[lang],
    alternates: [],
    switchUrls
  };
}

module.exports = {
  SITE_URL,
  LANG_CONFIG,
  TRANSLATION_GROUPS,
  detectLangFromPath,
  getPageI18n
};
