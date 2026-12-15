import { Link } from 'react-router-dom'
import { WifiOff, HardDrive, MousePointerClick, IndianRupee, Check } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { WhatsApp, Email } from '../components/Links.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { APPS } from '../data/apps.js'
import { DAWAJI } from '../config.js'

const principles = [
  { icon: WifiOff, title: 'Works without internet', text: 'Bill, check stock and read reports even when the connection is down.' },
  { icon: HardDrive, title: 'Your data stays with you', text: 'Shop data is kept on your own computer and never sent to us. Dawaji backs it up every day, and can copy it to a pen drive or a Google Drive folder.' },
  { icon: MousePointerClick, title: 'No training needed', text: 'Simple screens: search, type the quantity, press a key. A new person can start on day one.' },
  { icon: IndianRupee, title: 'Made for Indian shops', text: 'GST bills, khata credit ledgers and help on WhatsApp are part of how we build.' },
]

export default function Home() {
  return (
    <>
      <Seo
        title="VeloSuite: Dawaji Billing and Stock Software for Medical Shops"
        description="Dawaji by VeloSuite is offline billing and stock software for medical shops and pharmacies in India. GST bills, expiry alerts, khata, Schedule H1 / X registers and daily backups. Free Basic plan."
        ogDescription="Dawaji: offline GST billing, stock, expiry alerts and khata for medical shops. Free Basic plan."
        path="/"
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-tint">
        <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_620px] lg:gap-16">
          <div>
            <h1 className="h-display text-[2.6rem] sm:text-6xl">Billing and stock software for medical shops.</h1>
            <p className="lead mt-6">
              Dawaji, from VeloSuite. GST bills, expiry alerts, khata and Schedule H1 / X registers. It works without internet, and your data stays on your own computer with a backup every day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dawaji/download" className="btn btn-green">Download Dawaji free</Link>
              <Link to="/dawaji/" className="btn btn-line">See what you get</Link>
            </div>
            <p className="mt-5 text-sm text-ink-2">
              Windows 10 and 11. Free Basic plan with no time limit. Standard is Rs {DAWAJI.PRICE} for the first year after a 30-day free trial. No hidden charges.
            </p>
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
          <p className="lead mt-3">Each app is built for one kind of shop, in the same simple style.</p>

          <div className="mt-10 space-y-6">
            {APPS.map((a) => (
              <article key={a.slug} className="grid overflow-hidden rounded-2xl bg-paper-2 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <img src={a.icon} width="56" height="56" alt="" className="size-14 rounded-xl" />
                  <h3 className="mt-5 text-3xl font-bold tracking-tight">{a.name}</h3>
                  <p className="mt-1 font-semibold text-brand">For {a.audience.toLowerCase()}</p>
                  <p className="mt-3 max-w-md leading-relaxed text-ink-2">{a.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to={a.href} className="btn btn-green btn-sm">Learn more</Link>
                    <Link to={a.download} className="btn btn-line btn-sm">Download</Link>
                  </div>
                </div>
                <div className="px-7 pt-2 sm:px-10 lg:pr-10 lg:pt-10">
                  <div className="frame rounded-b-none">
                    <img src="/assets/shots/billing-v2.webp" width="2400" height="1350" alt="Dawaji billing screen with four medicines in a bill" loading="lazy" decoding="async" className="block w-full" />
                  </div>
                </div>
              </article>
            ))}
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

      <Testimonials />

      {/* Pricing at a glance */}
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="h-section max-w-3xl text-3xl sm:text-5xl">What it costs, in plain words.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line p-7 sm:p-9">
              <h3 className="text-2xl font-bold tracking-tight">Basic</h3>
              <p className="num mt-1 text-4xl font-bold tracking-tight">Rs 0 <span className="text-base font-normal text-ink-2">forever</span></p>
              <p className="mt-3 leading-relaxed text-ink-2">900 bills a month, 50 customers, 20 on khata, backups included. Not a trial: use it as long as you like.</p>
            </div>
            <div className="rounded-2xl border-2 border-brand p-7 sm:p-9">
              <h3 className="text-2xl font-bold tracking-tight">Standard</h3>
              <p className="num mt-1 text-4xl font-bold tracking-tight">Rs {DAWAJI.PRICE} <span className="text-base font-normal text-ink-2">first year, launch price</span></p>
              <p className="mt-3 leading-relaxed text-ink-2">No limits, purchases, expiry alerts, phone view and import from old software. Every new computer starts with 30 days of Standard free.</p>
            </div>
          </div>
          <ul className="mt-8 space-y-3 text-ink-2">
            {['On day 31 you move to Basic. Nothing is deleted or hidden.', 'No card needed to start.', 'No hidden charges. Buy Standard only if you need it.'].map((t) => (
              <li key={t} className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-brand" />{t}</li>
            ))}
          </ul>
          <div className="mt-8">
            <Link to="/dawaji/#pricing" className="btn btn-line btn-sm">See the full comparison</Link>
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
