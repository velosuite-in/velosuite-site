import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftRight, Smartphone, ShoppingCart, Check, CalendarClock, HardDriveDownload, RotateCcw } from 'lucide-react'
import Seo from '../../components/Seo.jsx'
import FeatureRows from './FeatureRows.jsx'
import Pricing from './Pricing.jsx'
import { WhatsApp, Email, inlineLink } from '../../components/Links.jsx'
import { DAWAJI, SITE } from '../../config.js'

const faqs = [
  { q: 'Does Dawaji need internet?', text: 'No. Billing, stock, khata and reports all work without internet. The app only checks a small file now and then to see if a new version is ready.' },
  { q: 'Where is my shop data kept?', text: 'Only on your own computer. It is never sent to us, and we cannot see it. Dawaji backs it up every day, and you can add a second copy on a pen drive or a Google Drive or OneDrive folder.' },
  { q: 'What if my computer crashes or is stolen?', text: 'Dawaji saves a backup every day and when you close it. If you also choose a pen drive or a folder that syncs to Google Drive or OneDrive, every backup is copied there too. Install Dawaji on another Windows computer, restore the latest backup file, and carry on. A Standard licence works on one computer, so message us if you need to move it. Without a second copy, backups live on the same computer, so please set one up.' },
  { q: 'Which computers does it work on?', text: 'Windows 10 and Windows 11 only, in 64-bit and ARM versions. 32-bit Windows is not supported. Windows 7 and 8 do not work. There is no Mac or phone version for now.' },
  {
    q: 'Windows says "Windows protected your PC". Is it safe?',
    text: 'This warning appears for new software that is not yet code-signed. Dawaji is not code-signed yet, so Windows shows it. The download page shows the exact clicks (More info, then Run anyway) and a SHA-256 fingerprint so you can check the file.',
    a: (<>This warning appears for new software that is not yet code-signed. Dawaji is not code-signed yet, so Windows shows it. The <Link className={inlineLink} to="/dawaji/download#smartscreen">download page</Link> shows the exact clicks (More info, then Run anyway) and a SHA-256 fingerprint so you can check the file.</>),
  },
  { q: 'What happens after the 30-day trial?', text: 'You move to the free Basic plan. Nothing is deleted or hidden. If you need more, you can buy Standard at any time.' },
  { q: 'Can I move my data from Marg, Vyapar or Busy?', text: 'Yes, with the Standard plan (free for 30 days to try). Export your items, customers and suppliers as an Excel or CSV file and import them. You see a preview first, and nothing changes until you press Import.' },
  { q: 'Can I use one licence on two computers?', text: 'No. A Standard licence works on the one computer it was made for.' },
  { q: 'Does it keep Schedule H1 and X records?', text: 'Yes, it has registers for Schedule H1 and X. You remain responsible for following your drug licence and prescription rules.' },
  {
    q: 'How do I get help?',
    text: `Message us on WhatsApp ${SITE.WHATSAPP_SHOW} or e-mail ${DAWAJI.EMAIL}.`,
    a: (<>Message us on <WhatsApp className={inlineLink}>WhatsApp {SITE.WHATSAPP_SHOW}</WhatsApp> or e-mail <Email className={inlineLink} />.</>),
  },
]

const more = [
  { icon: ShoppingCart, title: 'Purchases and returns', text: 'Enter supplier bills with batch and expiry (Standard plan). Customer returns and cancelled bills work on every plan.' },
  { icon: Smartphone, title: 'Phone view', text: 'See today\'s sales and your shop summary on your phone over the shop Wi-Fi (Standard plan).' },
  { icon: ArrowLeftRight, title: 'Move from old software', text: 'Bring in items, customers and suppliers from an Excel or CSV file, in any column order (Standard plan).' },
]

const why = [
  ['A free plan that stays free.', 'Basic is not a short trial. Use it as long as you like.'],
  ['Works without internet.', 'Bill even when the connection is down.'],
  ['Your data stays with you.', 'It is stored on your computer and never sent to us, with automatic backups every day.'],
  ['Practise first.', 'Take the tour on a copy of the app so your real data stays clean.'],
  ['One simple yearly price.', 'No hidden charges, and your data is never deleted or hidden if a plan ends.'],
  ['Made for Indian medical shops.', 'GST, expiry, khata and Schedule H1 / X registers are built in.'],
]

export default function DawajiHome() {
  const [fromBill, setFromBill] = useState(false)
  useEffect(() => {
    try { setFromBill(/[?&]ref=bill\b/.test(window.location.search)) } catch { /* ignore */ }
  }, [])

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Dawaji',
      applicationCategory: 'BusinessApplication', operatingSystem: 'Windows 10, Windows 11',
      description: 'Offline billing and stock software for medical shops and pharmacies in India.',
      author: { '@type': 'Person', name: SITE.OWNER },
      offers: [
        { '@type': 'Offer', name: 'Basic', price: '0', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Standard (yearly licence, launch price)', price: DAWAJI.PRICE.replace(/,/g, ''), priceCurrency: 'INR' },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.text } })),
    },
  ]

  return (
    <>
      <Seo
        title="Dawaji: Billing and Stock Software for Medical Shops in India"
        description="Dawaji is offline billing and stock software for medical shops and pharmacies in India. GST billing, expiry alerts, khata, Schedule H1 / X registers. Works without internet. Free Basic plan."
        ogTitle="Dawaji: Billing and Stock Software for Medical Shops"
        ogDescription="Offline GST billing, stock and expiry alerts, khata and Schedule H1 / X registers for medical shops in India. Free Basic plan forever."
        siteName="Dawaji"
        path="/dawaji/"
        jsonLd={jsonLd}
      />

      {fromBill && (
        <div className="bg-brass-200 py-3 text-center text-sm font-semibold text-ink">
          <div className="wrap">Namaste! You scanned the QR on a bill made with Dawaji. Below you can see what it is and how to get it for your own shop.</div>
        </div>
      )}

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-tint">
        <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_620px] lg:gap-16">
          <div>
            <img src="/assets/icon-128.png" width="64" height="64" alt="" className="size-16 rounded-2xl shadow-md" />
            <h1 className="h-display mt-6 text-[2.5rem] sm:text-6xl">Medical shop ka billing aur stock, simple aur offline.</h1>
            <p className="lead mt-6">
              Dawaji is billing and stock software for medical shops and pharmacies in India. GST bills, expiry alerts, khata and Schedule H1 / X registers. It works even when the internet is down, and your shop data stays on your own computer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dawaji/download" className="btn btn-green">Download for Windows (free)</Link>
              <a href="#features" className="btn btn-line">See the screens</a>
            </div>
            <ul className="mt-7 grid gap-2 text-[0.98rem] text-ink-2 sm:grid-cols-2">
              {['Works without internet', 'Free Basic plan forever', 'Windows 10 / 11', 'Automatic daily backups'].map((t) => (
                <li key={t} className="flex items-center gap-2.5"><Check size={17} className="text-brand" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="frame">
            <img src="/assets/shots/dashboard-v2.webp" width="2400" height="1926" alt="Dawaji dashboard showing today's sales, how customers paid and top selling items" decoding="async" fetchpriority="high" className="block w-full" />
          </div>
        </div>
      </section>

      {/* Who */}
      <section id="who" className="py-14 sm:py-20">
        <div className="wrap">
          <h2 className="h-section max-w-3xl text-3xl sm:text-4xl">Made for the chemist's counter, from a small neighbourhood shop to a busy one with staff.</h2>
          <p className="lead mt-5">If you bill medicines every day and want to know what is in stock and what is about to expire, Dawaji is for you.</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="pb-16 sm:pb-24">
        <div className="wrap">
          <h2 className="h-section text-3xl sm:text-5xl">What you get</h2>
          <p className="lead mt-3">Everything a medical shop needs at the counter, in one simple app. Features marked <span className="rounded-full bg-brass-200 px-2.5 py-0.5 text-sm font-bold text-brass-700">Standard plan</span> are free for 30 days to try.</p>
          <div className="mt-14"><FeatureRows /></div>

          <div className="mt-24 grid gap-10 border-t border-line pt-14 md:grid-cols-3">
            {more.map((m) => (
              <div key={m.title}>
                <span className="grid size-12 place-items-center rounded-full bg-tint text-brand"><m.icon size={22} strokeWidth={1.8} /></span>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Backups */}
      <section id="backup" className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="h-section max-w-3xl text-3xl sm:text-5xl">Your data lives on your computer. Dawaji keeps it safe.</h2>
          <p className="lead mt-4 max-w-2xl">Hard disks fail and Windows goes wrong. That is why backups are part of Dawaji, in every plan including the free one.</p>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              { icon: CalendarClock, title: 'Backups happen by themselves', text: 'Dawaji saves a backup every day when it opens and again when you close it. It keeps the latest 30, plus the last copy of each day for 60 days.' },
              { icon: HardDriveDownload, title: 'A second copy somewhere else', text: 'Choose a pen drive or a folder that syncs to Google Drive or OneDrive. Every backup is copied there too, so a broken or stolen computer does not take your data with it.' },
              { icon: RotateCcw, title: 'Restore in a few clicks', text: 'Pick a backup file and restore it. Your current data is saved first, so you can undo. If the data file is ever damaged, Dawaji brings back the newest good backup by itself.' },
            ].map((m) => (
              <div key={m.title}>
                <span className="grid size-12 place-items-center rounded-full bg-tint text-brand"><m.icon size={22} strokeWidth={1.8} /></span>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{m.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-ink-2">The owner sets up the second copy once, from the gear menu under Backup and restore. It takes about a minute.</p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-paper-2 py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="h-section text-3xl sm:text-5xl">Three steps. No account, no sign-up.</h2>
            <p className="lead mt-4">You do not need internet to run it.</p>
          </div>
          <ol className="space-y-8">
            {[
              ['Download and install', <>Get the installer for your Windows computer and run it. We explain the one Windows warning on the <Link className="font-semibold text-brand underline underline-offset-4" to="/dawaji/download">download page</Link>.</>],
              ['Set up your shop', 'Create the owner PIN, type your shop name, and practise first on a copy so your real data stays clean.'],
              ['Start billing', 'Add your stock, make bills, and let the app keep backups. Your data stays on your computer.'],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line pt-6">
                <span className="num grid size-10 place-items-center rounded-full bg-brand text-lg font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Switching */}
      <section id="switch" className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="h-section max-w-3xl text-3xl sm:text-5xl">Already using Marg, Vyapar or Busy? You do not have to type everything again.</h2>
          <p className="lead mt-5">With the Standard plan, Dawaji can bring in your items, customers and suppliers from an Excel (.xlsx) or CSV file, in any column order. Nothing changes until you press Import, and you can try it free for 30 days.</p>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ['Export your lists', 'Save your item, customer and supplier lists from your old software as an Excel or CSV file.'],
              ['Open Import in Dawaji', 'Choose the file. Dawaji reads it and shows you what it found.'],
              ['Check and press Import', 'Look at the preview. If it is right, press Import. Your old software is not touched.'],
            ].map(([t, d], i) => (
              <li key={t} className="border-t border-line pt-5">
                <span className="num text-sm font-bold text-brand">Step {i + 1}</span>
                <h3 className="mt-2 text-xl font-bold tracking-tight">{t}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-ink-2">Marg, Vyapar and Busy are names of their respective owners and are used here only to say which files Dawaji can read.</p>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="bg-paper-2 py-16 sm:py-24">
        <div className="wrap">
          <h2 className="h-section text-3xl sm:text-5xl">Why shops choose Dawaji</h2>
          <ul className="mt-12 grid gap-x-16 gap-y-7 md:grid-cols-2">
            {why.map(([b, t]) => (
              <li key={b} className="flex gap-4">
                <Check size={20} className="mt-1 shrink-0 text-brand" />
                <p className="leading-relaxed text-ink-2"><b className="font-bold text-ink">{b}</b> {t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-24">
        <div className="wrap">
          <h2 className="h-section text-3xl sm:text-5xl">Simple pricing</h2>
          <p className="lead mt-4">Start free. Every new computer gets a 30-day Standard trial. After that you move to the free Basic plan, and you can buy Standard whenever you want.</p>
          <Pricing />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-paper-2 py-16 sm:py-24">
        <div className="wrap-narrow">
          <h2 className="h-section text-3xl sm:text-5xl">Questions shop owners ask</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary>{f.q}<span className="plus" aria-hidden="true" /></summary>
                <div className="pb-6 pr-10 leading-relaxed text-ink-2"><p>{f.a || f.text}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="on-dark bg-bottle-900 py-16 text-center text-white sm:py-24">
        <div className="wrap-narrow">
          <h2 className="h-section text-3xl sm:text-5xl">Ready to try Dawaji?</h2>
          <p className="lead mx-auto mt-4">Download it free, practise on a copy, and start billing today.</p>
          <Link to="/dawaji/download" className="btn btn-brass mt-8">Download for Windows</Link>
        </div>
      </section>
    </>
  )
}
