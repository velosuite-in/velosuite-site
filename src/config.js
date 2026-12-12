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
  VERSION: '1.0.1',
  RELEASE_NOTES: 'Arrow keys now work in stock suggestions',
  EMAIL: 'dawaji@velosuite.in', // Dawaji help
  // Standard plan prices in Rs. CONFIRM before publishing.
  PRICE: '4,999', // first year, launch price
  PRICE_REGULAR: '5,999', // each year after that
  PRICE_MONTH: '599', // monthly
  // SHA-256 of each installer (from dist/SHA256SUMS.txt).
  // In PowerShell: Get-FileHash .\Dawaji-Setup-<version>-x64.exe
  HASHES: {
    x64: 'beafe30ea19b669cbe1642ab903c95e13ebefc38652b6122a52991b635776a82',
    arm64: '40184a35f86a06e544aa3a30885d433ce4d0a7cff9c783d862908c05fb59931b',
  },
}

export const dawajiFile = (arch) =>
  `https://${DAWAJI.DOMAIN}${DAWAJI.PATH}/downloads/Dawaji-Setup-${DAWAJI.VERSION}-${arch}.exe`

export const waLink = (text) =>
  `https://wa.me/${SITE.WHATSAPP}?text=${encodeURIComponent(text || 'Hello, I need help with Dawaji.')}`
