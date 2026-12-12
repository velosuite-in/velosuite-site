import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import ContactCards from '../components/ContactCards.jsx'

export default function SuiteContact() {
  return (
    <>
      <Seo
        title="Contact VeloSuite"
        description="Write to VeloSuite on WhatsApp or e-mail. Questions about our apps, or tell us what your shop needs next."
        path="/contact"
      />
      <PageHero title="Contact VeloSuite">Questions about our apps, or an idea for the next one? Write to us.</PageHero>
      <div className="wrap-narrow space-y-12 py-14 sm:py-20">
        <ContactCards who="hello" waText="Hello, I would like to know more about VeloSuite." />
        <section className="rounded-2xl bg-paper-2 p-7 sm:p-9">
          <h2 className="text-2xl font-bold tracking-tight">Already using Dawaji?</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-ink-2">Installation, billing and licence help is on the Dawaji support page, with the details we need to help you quickly.</p>
          <Link to="/dawaji/contact" className="btn btn-green mt-6">Go to Dawaji support</Link>
        </section>
      </div>
    </>
  )
}
