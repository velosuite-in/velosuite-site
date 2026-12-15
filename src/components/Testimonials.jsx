import { TESTIMONIALS } from '../data/testimonials.js'

// Shows nothing until src/data/testimonials.js has real quotes.
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null
  return (
    <section className="py-16 sm:py-24">
      <div className="wrap">
        <h2 className="h-section max-w-2xl text-3xl sm:text-5xl">What shop owners say</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name + t.shop} className="flex flex-col rounded-2xl bg-paper-2 p-7">
              <blockquote className="flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5 text-ink-2">
                <span className="font-bold text-ink">{t.name}</span>, {t.shop}, {t.city}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
