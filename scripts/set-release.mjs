// Usage: node scripts/set-release.mjs <version> "<release notes>" <path to SHA256SUMS.txt>
// Updates VERSION, RELEASE_NOTES and both SHA-256 hashes in src/config.js from the real build output.
import { readFileSync, writeFileSync } from 'node:fs'
const [version, notes, sums] = process.argv.slice(2)
if (!version || !notes || !sums) { console.error('Usage: node scripts/set-release.mjs 1.1.2 "What is new" /path/to/dist/SHA256SUMS.txt'); process.exit(1) }
const text = readFileSync(sums, 'utf8')
const hash = (arch) => {
  const m = text.match(new RegExp(`^([0-9a-fA-F]{64})\\s+\\*?Dawaji-Setup-${version.replace(/\./g, '\\.')}-${arch}\\.exe\\s*$`, 'm'))
  if (!m) { console.error(`No ${arch} hash for version ${version} in ${sums}. Is this the right SHA256SUMS.txt?`); process.exit(1) }
  return m[1].toLowerCase()
}
const x64 = hash('x64'), arm64 = hash('arm64')
const file = 'src/config.js'
let s = readFileSync(file, 'utf8')
const q = (t) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"
const sub = (re, rep) => { if (!re.test(s)) { console.error('config.js layout changed, could not update', re); process.exit(1) } s = s.replace(re, rep) }
sub(/VERSION: '[^']*'/, `VERSION: '${version}'`)
sub(/RELEASE_NOTES: '(?:[^'\\]|\\.)*'/, () => `RELEASE_NOTES: ${q(notes)}`)
sub(/x64: '[0-9a-f]{64}'/, `x64: '${x64}'`)
sub(/arm64: '[0-9a-f]{64}'/, `arm64: '${arm64}'`)
writeFileSync(file, s)
console.log('Updated', file, '→', version, '\n x64  ', x64, '\n arm64', arm64)
