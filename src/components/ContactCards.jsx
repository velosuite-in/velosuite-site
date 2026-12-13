import { MessageCircle, Mail } from 'lucide-react'
import { WhatsApp, Email } from './Links.jsx'
import { SITE } from '../config.js'

export default function ContactCards({ who = 'dawaji', waText }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="rounded-2xl border border-line bg-white p-7">
        <MessageCircle className="text-brand" strokeWidth={1.6} />
        <h2 className="mt-4 text-xl font-semibold tracking-tight">WhatsApp (fastest)</h2>
        <p className="num mt-1 text-ink-2">{SITE.WHATSAPP_SHOW}</p>
        <WhatsApp text={waText} className="btn btn-green mt-6">Chat on WhatsApp</WhatsApp>
      </div>
      <div className="rounded-2xl border border-line bg-white p-7">
        <Mail className="text-brand" strokeWidth={1.6} />
        <h2 className="mt-4 text-xl font-semibold tracking-tight">E-mail</h2>
        <p className="mt-1 text-ink-2"><Email who={who} className="underline underline-offset-4" /></p>
        <Email who={who} className="btn btn-line mt-6">Send an e-mail</Email>
      </div>
    </div>
  )
}
