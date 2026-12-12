import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Wordmark } from './Logo.jsx'
import { APPS } from '../data/apps.js'
import { SITE, DAWAJI } from '../config.js'
import { Email, WhatsApp } from './Links.jsx'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function PromoBar() {
  return (
    <div className="bg-tint text-[0.95rem] text-ink">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 text-center">
        <span>Dawaji {DAWAJI.VERSION} is out. Free Basic plan, plus a 30-day Standard trial on every new computer.</span>
        <Link to="/dawaji/download" className="font-bold text-brand underline underline-offset-4">Download now</Link>
      </div>
    </div>
  )
}

function AppsMenu({ onClose }) {
  return (
    <div className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_20px_30px_-20px_rgb(0_0_0/0.25)]">
      <div className="wrap grid gap-10 py-8 md:grid-cols-[1.6fr_1fr]">
        <ul className="grid gap-2">
          {APPS.map((a) => (
            <li key={a.slug}>
              <Link to={a.href} onClick={onClose} className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-paper-2">
                <img src={a.icon} width="52" height="52" alt="" className="size-[52px] rounded-xl" />
                <span>
                  <span className="block text-lg font-bold">{a.name}</span>
                  <span className="block text-[0.95rem] text-ink-2">{a.audience}. {a.platform}.</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="rounded-xl bg-paper-2 p-6">
          <p className="text-lg font-bold">More apps are on the way</p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">Tell us what kind of shop you run and what you need.</p>
          <Link to="/contact" onClick={onClose} className="mt-4 inline-block font-bold text-brand underline underline-offset-4">Tell us</Link>
        </div>
      </div>
    </div>
  )
}

function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [apps, setApps] = useState(false)
  const ref = useRef(null)
  useEffect(() => { setOpen(false); setApps(false) }, [pathname])
  useEffect(() => {
    if (!apps) return
    const out = (e) => ref.current && !ref.current.contains(e.target) && setApps(false)
    const esc = (e) => e.key === 'Escape' && setApps(false)
    document.addEventListener('mousedown', out)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc) }
  }, [apps])

  const links = [
    { to: '/dawaji/#pricing', label: 'Pricing' },
    { to: '/contact', label: 'Support' },
  ]

  return (
    <header ref={ref} className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to="/" aria-label="VeloSuite home"><Wordmark /></Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              aria-expanded={apps}
              onClick={() => setApps((v) => !v)}
              className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[1.02rem] font-semibold hover:bg-paper-2"
            >
              Apps <ChevronDown size={16} className={`transition ${apps ? 'rotate-180' : ''}`} />
            </button>
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="rounded-full px-3.5 py-2 text-[1.02rem] font-semibold hover:bg-paper-2">{l.label}</Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/dawaji/download" className="btn btn-green btn-sm hidden sm:inline-flex">Download Dawaji</Link>
          <button type="button" className="grid size-10 place-items-center rounded-full border border-line md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {apps && <AppsMenu onClose={() => setApps(false)} />}

      {open && (
        <nav aria-label="Mobile" className="border-t border-line bg-white md:hidden">
          <div className="wrap flex flex-col py-2">
            <Link to="/dawaji/" className="border-b border-line py-3.5 text-lg font-semibold">Dawaji</Link>
            <Link to="/dawaji/#pricing" className="border-b border-line py-3.5 text-lg font-semibold">Pricing</Link>
            <Link to="/contact" className="border-b border-line py-3.5 text-lg font-semibold">Support</Link>
            <Link to="/dawaji/download" className="btn btn-green my-4">Download Dawaji</Link>
          </div>
        </nav>
      )}
    </header>
  )
}

// Product bar shown under the main bar on every Dawaji page.
function ProductBar() {
  const { pathname } = useLocation()
  if (!pathname.startsWith('/dawaji')) return null
  const items = [
    { to: '/dawaji/', label: 'Overview' },
    { to: '/dawaji/#features', label: 'Features' },
    { to: '/dawaji/#pricing', label: 'Pricing' },
    { to: '/dawaji/#faq', label: 'FAQ' },
    { to: '/dawaji/contact', label: 'Support' },
  ]
  return (
    <div className="sticky top-16 z-40 border-b border-line bg-paper-2/95 backdrop-blur">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <Link to="/dawaji/" className="flex items-center gap-2.5 text-lg font-bold">
          <img src="/assets/logo-56.png" width="28" height="28" alt="" className="rounded-md" />
          Dawaji
        </Link>
        <nav aria-label="Dawaji" className="hidden items-center gap-1 sm:flex">
          {items.map((i) => (
            <Link key={i.to} to={i.to} className="rounded-full px-3 py-1.5 text-[0.98rem] text-ink-2 transition hover:bg-white hover:text-ink">{i.label}</Link>
          ))}
        </nav>
        <Link to="/dawaji/download" className="btn btn-green btn-sm">Download</Link>
      </div>
    </div>
  )
}

function Footer() {
  const h = 'text-[0.95rem] font-bold'
  const a = 'text-[0.95rem] text-ink-2 transition hover:text-ink hover:underline underline-offset-4'
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/"><Wordmark /></Link>
          <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-ink-2">
            Simple software for Indian shops. It runs on your own computer, works without internet, and keeps your data with you.
          </p>
        </div>
        <nav aria-label="Apps">
          <h2 className={h}>Apps</h2>
          <ul className="mt-4 space-y-2.5">
            {APPS.map((x) => (<li key={x.slug}><Link className={a} to={x.href}>{x.name}</Link></li>))}
            <li><Link className={a} to="/dawaji/download">Download Dawaji</Link></li>
          </ul>
        </nav>
        <nav aria-label="Help">
          <h2 className={h}>Help</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link className={a} to="/contact">Contact VeloSuite</Link></li>
            <li><Link className={a} to="/dawaji/contact">Dawaji support</Link></li>
            <li><Link className={a} to="/dawaji/#faq">Dawaji questions</Link></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className={h}>Legal</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link className={a} to="/dawaji/terms">Terms of use</Link></li>
            <li><Link className={a} to="/dawaji/privacy">Privacy</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-sm text-ink-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.YEAR} VeloSuite. Made by {SITE.OWNER}, India.</p>
          <p className="num">
            <WhatsApp className="hover:text-ink hover:underline" show> </WhatsApp>
            <span className="mx-2 text-line">|</span>
            <Email who="hello" className="hover:text-ink hover:underline" />
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <PromoBar />
      <Navbar />
      <ProductBar />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
