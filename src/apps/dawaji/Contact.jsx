import { Link } from 'react-router-dom'
import Seo from '../../components/Seo.jsx'
import PageHero from '../../components/PageHero.jsx'
import ContactCards from '../../components/ContactCards.jsx'
import { WhatsApp } from '../../components/Links.jsx'
import { DAWAJI } from '../../config.js'

export default function Contact() {
  return (
    <>
      <Seo
        title="Support and Contact | Dawaji"
        description="Contact Dawaji support on WhatsApp or e-mail. Help with installing, billing, backups and your Standard licence."
        ogTitle="Dawaji Support"
        ogDescription="Message us on WhatsApp or e-mail for help with Dawaji."
        siteName="Dawaji"
        path="/dawaji/contact"
      />
      <PageHero title="Support and contact">Koi problem ho to hume batayein. We reply as soon as we can.</PageHero>
      <div className="wrap-narrow space-y-12 py-14 sm:py-20">
        <ContactCards waText="Hello, I need help with Dawaji." />

        <section>
          <h2 className="text-2xl font-bold tracking-tight">Before you write, please tell us</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-2 marker:text-brass-500">
            <li>Your shop name and your Dawaji version (shown inside the app).</li>
            <li>What you were doing, and the exact message on the screen. A photo from your phone is fine.</li>
            <li>For installing problems, whether your computer is 64-bit or ARM, and which Windows you have.</li>
          </ul>
        </section>

        <section className="rounded-2xl bg-paper-2 p-7 sm:p-9">
          <h2 className="text-2xl font-bold tracking-tight">Buying the Standard licence</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-ink-2">Standard is a yearly licence, Rs {DAWAJI.PRICE} at the launch price, for one computer. To buy one, message us on WhatsApp and we will help you.</p>
          <WhatsApp text="Hello, I want to buy the Dawaji Standard licence." className="btn btn-green mt-6">Ask about Standard</WhatsApp>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">Quick links</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/dawaji/download" className="btn btn-line btn-sm">Download and install guide</Link>
            <Link to="/dawaji/terms" className="btn btn-line btn-sm">Terms of use</Link>
            <Link to="/dawaji/privacy" className="btn btn-line btn-sm">Privacy</Link>
          </div>
        </section>
      </div>
    </>
  )
}
