/* ============================================================
   VeloSuite settings. Change things HERE, in one place.
   New Dawaji release: change VERSION, RELEASE_NOTES and the two HASHES.
   public/dawaji/version.json is rebuilt from this file on every build.
   ============================================================ */
export const SITE = {
  DOMAIN: 'velosuite.in',
  URL: 'https://velosuite.in',
  EMAIL_HELLO: 'hello@velosuite.in', // VeloSuite pages
  WHATSAPP: '917992340712', // digits only, with country code
  WHATSAPP_SHOW: '+91 79923 40712',
  CITY: 'Ranchi', // Terms page: "Courts at ..." (must match legal.js in the app)
  OWNER: 'MD Ayan Akhtar',
  YEAR: 2026,
}

export const DAWAJI = {
  DOMAIN: SITE.DOMAIN,
  PATH: '/dawaji',
  VERSION: '1.1.2',
  RELEASE_NOTES: 'Up/Down arrows loop in all suggestion lists. Add Stock reordered (Schedule first). Composition typing fixed. Item type tags in billing search. Separate H1, X and H registers fill automatically, with Rx ticks and X receipts,supplier DL, manufacturer on bills.',
  EMAIL: 'dawaji@velosuite.in', // Dawaji help
  // Standard plan prices in Rs. CONFIRM before publishing.
  PRICE: '4,999', // first year, launch price
  PRICE_REGULAR: '5,999', // each year after that
  PRICE_MONTH: '599', // monthly
  // SHA-256 of each installer (from dist/SHA256SUMS.txt).
  // In PowerShell: Get-FileHash .\Dawaji-Setup-<version>-x64.exe
  HASHES: {
    x64: '2bd4552778bbdc81279d0bc536d878c027917618c1ac2b6d17a20974481b4f14',
    arm64: 'a20e98f4fa73bc3faba77d25bd883b93285d12ff3215808cd64a0c442dbc3981',
  },
}

export const dawajiFile = (arch) =>
  `https://${DAWAJI.DOMAIN}${DAWAJI.PATH}/downloads/Dawaji-Setup-${DAWAJI.VERSION}-${arch}.exe`

export const waLink = (text) =>
  `https://wa.me/${SITE.WHATSAPP}?text=${encodeURIComponent(text || 'Hello, I need help with Dawaji.')}`
