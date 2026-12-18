// Official store badges, one per site language. Use the artwork exactly as supplied by Apple and
// Google: no recolouring, cropping, rescaling of single elements or animation.
// Apple:  https://developer.apple.com/app-store/marketing/guidelines/ (min. 40px high on screen)
// Google: https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/ (min. 28px high)
// Both ask for clear space of at least 1/4 of the badge height.

const APP_STORE_URL = 'https://apps.apple.com/app/id6770446769';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kidamame.discovery.app';

const apple = (folder, file) =>
  `/images/stores_badges/apple/${folder}/Download_on_App_Store/Black_lockup/SVG/Download_on_the_App_Store_Badge_${file}.svg`;
const google = (code) =>
  `/images/stores_badges/google/Badge_GetItOnGP_${code}_Digital_Fullcolor_GooglePlay.svg`;

// Widths are the artwork's own proportions at HEIGHT (the French Apple badge is wider).
const HEIGHT = 52;
const APPLE_WIDTH = 156;
const GOOGLE_WIDTH = 175;

const badge = (appleSrc, googleSrc, appleWidth = APPLE_WIDTH) => ({
  apple: { url: APP_STORE_URL, src: appleSrc, width: appleWidth, height: HEIGHT },
  google: { url: PLAY_STORE_URL, src: googleSrc, width: GOOGLE_WIDTH, height: HEIGHT }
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
  return badges;
}

module.exports = { getStoreBadges };
