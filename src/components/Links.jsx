import { SITE, DAWAJI, waLink } from '../config.js'

export function WhatsApp({ text, children, className = '', show }) {
  return (
    <a href={waLink(text)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {show ? SITE.WHATSAPP_SHOW : null}
    </a>
  )
}

export function Email({ who = 'dawaji', className = '', children }) {
  const addr = who === 'hello' ? SITE.EMAIL_HELLO : DAWAJI.EMAIL
  return (
    <a href={`mailto:${addr}`} className={className}>
      {children || addr}
    </a>
  )
}

export const inlineLink = 'font-medium text-brand underline decoration-brand/30 underline-offset-4 transition hover:decoration-brand'
