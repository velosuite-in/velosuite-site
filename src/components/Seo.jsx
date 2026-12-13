import { Head } from 'vite-react-ssg'
import { SITE } from '../config.js'

// Per-page <title>, description, canonical URL and social preview tags.
export default function Seo({ title, description, path = '/', siteName = 'VeloSuite', ogTitle, ogDescription, noindex, jsonLd }) {
  const image = path.startsWith('/dawaji') ? 'og-dawaji.png' : 'og-velosuite.png' // Dawaji pages share the Dawaji card
  const url = SITE.URL + (path.endsWith('/') ? path : path + '/') // matches how Cloudflare serves folders
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE.URL}/assets/${image}`} />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd ? <script type="application/ld+json">{JSON.stringify(jsonLd)}</script> : null}
    </Head>
  )
}
