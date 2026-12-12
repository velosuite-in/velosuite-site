// Writes public/dawaji/version.json from src/config.js so the app's update check
// and the website can never disagree. Runs automatically before dev and build.
import { writeFileSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'

const root = resolve(dirname(new URL(import.meta.url).pathname), '..')
const { DAWAJI } = await import(pathToFileURL(resolve(root, 'src/config.js')).href)

const file = (arch) =>
  `https://${DAWAJI.DOMAIN}${DAWAJI.PATH}/downloads/Dawaji-Setup-${DAWAJI.VERSION}-${arch}.exe`

const out = {
  version: DAWAJI.VERSION,
  notes: DAWAJI.RELEASE_NOTES,
  url: file('x64'),
  urls: { x64: file('x64'), arm64: file('arm64') },
}
mkdirSync(resolve(root, 'public/dawaji'), { recursive: true })
writeFileSync(resolve(root, 'public/dawaji/version.json'), JSON.stringify(out, null, 2) + '\n')
console.log('version.json written for Dawaji', DAWAJI.VERSION)
