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
  VERSION: '1.1.3',
  RELEASE_NOTES: 'Software update page with one-click update and a red badge. Medicine catalog now 2,700+ entries with Schedule H/H1/X suggestions. Supplier drug licence, manufacturer on bills, per-schedule required details.',
  EMAIL: 'dawaji@velosuite.in', // Dawaji help
  // Standard plan prices in Rs. CONFIRM before publishing.
  PRICE: '4,999', // first year, launch price
  PRICE_REGULAR: '5,999', // each year after that
  PRICE_MONTH: '599', // monthly
  // SHA-256 of each installer (from dist/SHA256SUMS.txt).
  // In PowerShell: Get-FileHash .\Dawaji-Setup-<version>-x64.exe
  HASHES: {
    x64: 'd15f5742cc84df4bdd7b44e88314fb3cb7d56d06761677c500c612dea9fa2eb6',
    arm64: '98177da01bf2b6c506877d8dccb2078eeaa28d2299dcf251e9686e5a78564cc8',
  },
}

export const dawajiFile = (arch) =>
  `https://${DAWAJI.DOMAIN}${DAWAJI.PATH}/downloads/Dawaji-Setup-${DAWAJI.VERSION}-${arch}.exe`

export const waLink = (text) =>
  `https://wa.me/${SITE.WHATSAPP}?text=${encodeURIComponent(text || 'Hello, I need help with Dawaji.')}`
