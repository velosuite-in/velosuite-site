import { Link } from 'react-router-dom'
import { WifiOff, HardDrive, MousePointerClick, IndianRupee } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { WhatsApp, Email } from '../components/Links.jsx'
import { APPS } from '../data/apps.js'

const principles = [
  { icon: WifiOff, title: 'Works without internet', text: 'Bill, check stock and read reports even when the connection is down.' },
  { icon: HardDrive, title: 'Your data stays with you', text: 'Shop data is kept on your own computer. It is never sent to us.' },
  { icon: MousePointerClick, title: 'No training needed', text: 'Simple screens: search, type the quantity, press a key. A new person can start on day one.' },
  { icon: IndianRupee, title: 'Made for Indian shops', text: 'GST bills, khata credit ledgers and help on WhatsApp are part of how we build.' },
]

export default function Home() {
  return (
    <>
      <Seo
        title="VeloSuite: Simple Billing Software for Indian Shops"
        description="VeloSuite makes simple, offline billing and stock software for Indian shops. Start with Dawaji, made for medical shops and pharmacies."
        ogDescription="Offline billing and stock software for Indian shops. Start with Dawaji for medical shops."
        path="/"
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-tint">
        <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_620px] lg:gap-16">
          <div>
            <h1 className="h-display text-[2.6rem] sm:text-6xl">Simple software for Indian shops.</h1>
            <p className="lead mt-6">
              VeloSuite makes billing and stock software that runs on your own computer, works without internet, and keeps your data with you. Our first app is Dawaji, made for medical shops.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dawaji/download" className="btn btn-green">Download Dawaji free</Link>
              <a href="#apps" className="btn btn-line">Explore the suite</a>
            </div>
            <p className="mt-5 text-sm text-ink-2">Windows 10 and 11. Free Basic plan with no time limit.</p>
          </div>
          <div className="frame">
            <img src="/assets/shots/dashboard-v2.webp" width="2400" height="1926" alt="Dawaji dashboard showing today's sales, how customers paid and top selling items" decoding="async" fetchpriority="high" className="block w-full" />
          </div>
        </div>
      </section>

      {/* Apps */}
      <section id="apps" className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="h-section text-3xl sm:text-5xl">Our apps</h2>
          <p className="lead mt-3">One app is ready today. More are coming in the same simple style.</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {APPS.map((a) => (
              <article key={a.slug} className="flex flex-col overflow-hidden rounded-2xl bg-paper-2">
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <img src={a.icon} width="56" height="56" alt="" className="size-14 rounded-xl" />
                  <h3 className="mt-5 text-3xl font-bold tracking-tight">{a.name}</h3>
                  <p className="mt-1 font-semibold text-brand">For {a.audience.toLowerCase()}</p>
                  <p className="mt-3 max-w-md leading-relaxed text-ink-2">{a.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to={a.href} className="btn btn-green btn-sm">Learn more</Link>
                    <Link to={a.download} className="btn btn-line btn-sm">Download</Link>
                  </div>
                </div>
                <div className="px-7 sm:px-9">
                  <div className="frame rounded-b-none">
                    <img src="/assets/shots/billing-v2.webp" width="2400" height="1350" alt="Dawaji billing screen with four medicines in a bill" loading="lazy" decoding="async" className="block w-full" />
                  </div>
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-center rounded-2xl border-2 border-dashed border-line p-7 sm:p-9">
              <div className="grid size-14 place-items-center rounded-xl border border-line text-3xl text-ink-2" aria-hidden="true">+</div>
              <h3 className="mt-5 text-3xl font-bold tracking-tight">Your shop's app</h3>
              <p className="mt-3 max-w-md leading-relaxed text-ink-2">Tell us what kind of shop you run and what you need. What you write to us decides what we build next.</p>
              <div className="mt-6">
                <WhatsApp text="Hello, I run a shop and I would like to know about your next app." className="btn btn-line btn-sm">Tell us on WhatsApp</WhatsApp>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-paper-2 py-16 sm:py-24">
        <div className="wrap">
          <h2 className="h-section max-w-2xl text-3xl sm:text-5xl">One way of working, in every app we make.</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <div key={p.title}>
                <span className="grid size-12 place-items-center rounded-full bg-tint text-brand"><p.icon size={22} strokeWidth={1.8} /></span>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="on-dark bg-bottle-900 py-16 text-white sm:py-24">
        <div className="wrap-narrow text-center">
          <h2 className="h-section text-3xl sm:text-5xl">Questions, or a different kind of shop?</h2>
          <p className="lead mx-auto mt-4">Message us on WhatsApp or write an e-mail. We read every message.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsApp text="Hello, I would like to know more about VeloSuite." className="btn btn-brass">Chat on WhatsApp</WhatsApp>
            <Email who="hello" className="btn btn-line-dark">Send an e-mail</Email>
          </div>
        </div>
      </section>
    </>
  )
}
