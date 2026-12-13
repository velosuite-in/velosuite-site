import Seo from './Seo.jsx'
import PageHero from './PageHero.jsx'

// sections: [{ h: 'Heading', body: <JSX> }]
export default function LegalPage({ seo, title, intro, sections, updated = 'December 2026' }) {
  const slug = (h) => 's-' + h.split('.')[0].trim()
  return (
    <>
      <Seo {...seo} siteName="Dawaji" />
      <PageHero title={title}>{intro}</PageHero>
      <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[15rem_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24 space-y-2 border-l border-line text-sm">
            {sections.map((s) => (
              <li key={s.h}>
                <a href={`#${slug(s.h)}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-ink-2 transition hover:border-brass-500 hover:text-ink">{s.h.replace(/^\d+\.\s*/, '')}</a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="legal max-w-2xl">
          {sections.map((s, i) => (
            <section key={s.h}>
              <h2 id={slug(s.h)} className={i === 0 ? '!mt-0' : ''}>{s.h}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <p className="mt-12 text-sm text-ink-2">Last updated: {updated}.</p>
        </article>
      </div>
    </>
  )
}
