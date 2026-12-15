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
  VERSION: '1.1.0',
  RELEASE_NOTES: 'Recent bills list and +/- quantity buttons at the billing counter. Schedule H/H1/X can now be set while adding stock or a purchase. Empty Stock and Purchases screens now guide you. Update links are now signed, plus fixes for PDF saving and the clock check',
  EMAIL: 'dawaji@velosuite.in', // Dawaji help
  // Standard plan prices in Rs. CONFIRM before publishing.
  PRICE: '4,999', // first year, launch price
  PRICE_REGULAR: '5,999', // each year after that
  PRICE_MONTH: '599', // monthly
  // SHA-256 of each installer (from dist/SHA256SUMS.txt).
  // In PowerShell: Get-FileHash .\Dawaji-Setup-<version>-x64.exe
  HASHES: {
    x64: '4e0506dc5cbeaf435fee3ca4de97133491b8af76caf466dae909b40e0d662a6f',
    arm64: '42be73f37dd96ba54aef7dfbe633ea36c7711ad9a222d5d3c2be960352b2ea5d',
  },
}

export const dawajiFile = (arch) =>
  `https://${DAWAJI.DOMAIN}${DAWAJI.PATH}/downloads/Dawaji-Setup-${DAWAJI.VERSION}-${arch}.exe`

export const waLink = (text) =>
  `https://wa.me/${SITE.WHATSAPP}?text=${encodeURIComponent(text || 'Hello, I need help with Dawaji.')}`
