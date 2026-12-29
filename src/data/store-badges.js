// Official store badges, one per site language. Use the artwork exactly as supplied by Apple and
// Google: no recolouring, cropping, rescaling of single elements or animation.
// Apple:  https://developer.apple.com/app-store/marketing/guidelines/ (min. 40px high on screen)
// Google: https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/ (min. 28px high)
// Both ask for clear space of at least 1/4 of the badge height.

const APP_STORE_ID = '6770446769';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kidamame.discovery.app';

// Campaigns, one per site language ("web-en", "web-it", ...): they show how many downloads the site brings.
// Apple only counts a campaign when the link carries the account's provider token, the "pt" number in any link
// made in App Store Connect > Analytics > Acquisition > Campaigns. It is not a secret: it is public in every campaign link.
// If it is ever emptied, the plain link is used.
// Google Play needs no token: Play Console reads utm_source and utm_campaign from the link.
const APPLE_PROVIDER_TOKEN = '128919588';
const campaignFor = (lang) => `web-${lang}`;

const appleCampaign = (lang) =>
  APPLE_PROVIDER_TOKEN ? `pt=${APPLE_PROVIDER_TOKEN}&ct=${campaignFor(lang)}&mt=8` : '';
const appStoreUrl = (lang) =>
  APPLE_PROVIDER_TOKEN
    ? `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?${appleCampaign(lang)}`
    : `https://apps.apple.com/app/id${APP_STORE_ID}`;
const playStoreUrl = (lang) => `${PLAY_STORE_URL}&utm_source=kidamame.com&utm_campaign=${campaignFor(lang)}`;

const apple = (folder, file) =>
  `/images/stores_badges/apple/${folder}/Download_on_App_Store/Black_lockup/SVG/Download_on_the_App_Store_Badge_${file}.svg`;
const google = (code) =>
  `/images/stores_badges/google/Badge_GetItOnGP_${code}_Digital_Fullcolor_GooglePlay.svg`;

// Widths are the artwork's own proportions at HEIGHT (the French Apple badge is wider).
const HEIGHT = 52;
const APPLE_WIDTH = 156;
const GOOGLE_WIDTH = 175;

const badge = (appleSrc, googleSrc, appleWidth = APPLE_WIDTH) => ({
  apple: { src: appleSrc, width: appleWidth, height: HEIGHT },
  google: { src: googleSrc, width: GOOGLE_WIDTH, height: HEIGHT }
});

const STORE_BADGES = {
  en: badge(apple('US', 'US-UK_RGB_blk_092917'), google('enus')),
  it: badge(apple('IT', 'IT_RGB_blk_100317'), google('itit')),
  fr: badge(apple('FR', 'FR_RGB_blk_100517'), google('frfr'), 164),
  de: badge(apple('DE', 'DE_RGB_blk_092917'), google('dede')),
  es: badge(apple('ES', 'ES_RGB_blk_100217'), google('eses')),
  pt: badge(apple('PTBR', 'PTBR_RGB_blk_092917'), google('ptbr'))
};

function getStoreBadges(lang) {
  const badges = STORE_BADGES[lang];
  if (!badges) throw new Error(`No store badges for language "${lang}"`);
  return {
    apple: { ...badges.apple, url: appStoreUrl(lang), campaign: appleCampaign(lang) },
    google: { ...badges.google, url: playStoreUrl(lang) }
  };
}

module.exports = { getStoreBadges };
