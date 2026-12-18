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
  VERSION: '1.1.5',
  RELEASE_NOTES: 'Fixes: free-bonus purchase cost, dead-stock value, shortcut text, catalog types. New: optional Services slip book (off by default), Shop supplies expense list, expiry optional for Other items.',
  EMAIL: 'dawaji@velosuite.in', // Dawaji help
  // Standard plan prices in Rs. CONFIRM before publishing.
  PRICE: '4,999', // first year, launch price
  PRICE_REGULAR: '5,999', // each year after that
  PRICE_MONTH: '599', // monthly
  // SHA-256 of each installer (from dist/SHA256SUMS.txt).
  // In PowerShell: Get-FileHash .\Dawaji-Setup-<version>-x64.exe
  HASHES: {
    x64: '46f805675e9f3cb1e2d72671e5b87ea1e1b5084352e30f25df77f6c465e6ee82',
    arm64: '6669e1e7be546fa89b486bfd4327403a39ddc3133171a8576a309aa567d67a79',
  },
}

export const dawajiFile = (arch) =>
  `https://${DAWAJI.DOMAIN}${DAWAJI.PATH}/downloads/Dawaji-Setup-${DAWAJI.VERSION}-${arch}.exe`

export const waLink = (text) =>
  `https://wa.me/${SITE.WHATSAPP}?text=${encodeURIComponent(text || 'Hello, I need help with Dawaji.')}`
