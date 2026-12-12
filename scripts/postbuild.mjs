// Cloudflare serves /404.html for unknown URLs, so copy the generated 404 page there.
import { copyFileSync, existsSync, rmSync, readdirSync } from 'node:fs'
if (existsSync('dist/404/index.html')) {
  copyFileSync('dist/404/index.html', 'dist/404.html')
  rmSync('dist/404', { recursive: true, force: true })
  console.log('dist/404.html ready')
}
for (const f of readdirSync('dist')) if (f.startsWith('static-loader-data-manifest')) rmSync('dist/' + f)
