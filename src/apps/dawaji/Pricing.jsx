import { Link } from 'react-router-dom'
import { Check, Minus } from 'lucide-react'
import { DAWAJI } from '../../config.js'
import { WhatsApp } from '../../components/Links.jsx'

const rows = [
  ['Bills each month', '900', 'Unlimited'],
  ['Saved customers', '50', 'Unlimited'],
  ['Customers on credit (khata)', '20 at a time', 'Unlimited'],
  ['Returns and cancelled bills', '10 a month', 'Unlimited'],
  ['Staff logins besides the owner', '1', 'Unlimited'],
  ['Purchases and supplier entry', false, true],
  ['Import from supplier PDFs, sheets and old software', false, true],
  ['Stock and expiry alerts', false, true],
  ['Dashboard and activity history', 'Last 7 days', 'Full history'],
  ['Owner phone view', false, true],
  ['Dawaji advert on your bills', 'Yes', 'No'],
]

const cell = (v) =>
  v === true ? (<><Check size={18} className="inline text-brand" aria-hidden="true" /><span className="sr-only">Included</span></>)
  : v === false ? (<><Minus size={18} className="inline text-ink-2/50" aria-hidden="true" /><span className="sr-only">Not included</span></>)
  : v

export default function Pricing() {
  return (
    <>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-2xl border border-line bg-white p-8 sm:p-10">
          <span className="w-fit rounded-full bg-paper-2 px-3 py-1 text-sm font-bold text-ink-2">Free forever</span>
          <h3 className="mt-5 text-3xl font-bold tracking-tight">Basic</h3>
          <p className="num mt-2 text-5xl font-bold tracking-tight">Rs 0</p>
          <ul className="mt-8 flex-1 space-y-3 text-ink-2">
            {['900 bills a month', '50 customers', '20 khata customers', '10 returns a month', '1 staff login', '7 days of history on screen', 'A small Dawaji ad and QR on printed bills'].map((t) => (
              <li key={t} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-brand" />{t}</li>
            ))}
          </ul>
          <Link to="/dawaji/download" className="btn btn-line mt-9">Download free</Link>
        </div>

        <div className="flex flex-col rounded-2xl border-2 border-brand bg-white p-8 sm:p-10">
          <span className="w-fit rounded-full bg-brand px-3 py-1 text-sm font-bold text-white">30-day free trial</span>
          <h3 className="mt-5 text-3xl font-bold tracking-tight">Standard</h3>
          <p className="num mt-2 text-5xl font-bold tracking-tight">
            Rs {DAWAJI.PRICE} <span className="text-base font-normal text-ink-2">first year, launch price</span>
          </p>
          <p className="mt-2 text-sm text-ink-2">Regular price Rs {DAWAJI.PRICE_REGULAR} a year, or Rs {DAWAJI.PRICE_MONTH} a month.</p>
          <ul className="mt-8 flex-1 space-y-3 text-ink-2">
            {['No limit on bills, customers, khata, returns and staff logins', 'Purchases, expiry and stock alerts, and import from old software', 'Owner phone view and full history', 'No Dawaji ad on your bills', 'One licence for one shop computer'].map((t) => (
              <li key={t} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-brand" />{t}</li>
            ))}
          </ul>
          <Link to="/dawaji/download" className="btn btn-green mt-9">Start 30-day trial</Link>
          <p className="mt-4 text-sm text-ink-2">
            To buy a licence, message us on{' '}
            <WhatsApp text="Hello, I want to buy the Dawaji Standard licence." className="font-semibold text-brand underline underline-offset-4">WhatsApp</WhatsApp>.
          </p>
        </div>
      </div>

      <h3 className="mt-16 text-2xl font-bold tracking-tight">Basic and Standard side by side</h3>
      <div className="relative mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <caption className="sr-only">Comparison of the Basic and Standard plans</caption>
          <thead>
            <tr className="border-b border-line bg-paper-2/60 text-sm">
              <th scope="col" className="px-5 py-4 font-semibold">What you get</th>
              <th scope="col" className="px-5 py-4 font-semibold">Basic</th>
              <th scope="col" className="px-5 py-4 font-semibold text-brand">Standard</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, b, s]) => (
              <tr key={label} className="border-b border-line last:border-0">
                <th scope="row" className="px-5 py-3.5 font-normal">{label}</th>
                <td className="px-5 py-3.5 text-ink-2">{cell(b)}</td>
                <td className="bg-tint/60 px-5 py-3.5 font-semibold">{cell(s)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
