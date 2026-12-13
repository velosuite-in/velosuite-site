import LegalPage from '../../components/LegalPage.jsx'
import { WhatsApp, Email, inlineLink } from '../../components/Links.jsx'
import { SITE } from '../../config.js'

const sections = [
  { h: '1. Who this is from', body: `Dawaji is billing and stock software for medical shops, made by ${SITE.OWNER} ("we", "us"). By clicking "I agree" you accept these terms for this computer. If you accept for a shop or a company, you confirm you are allowed to do so for it.` },
  { h: '2. Your licence', body: 'We give you a personal, non-transferable, non-exclusive right to use Dawaji on this one computer for your own shop. A paid licence key works only on the computer it was made for. You may not copy, sell, rent, share, reverse-engineer or change the software or a licence key, or try to remove or get around its limits.' },
  { h: '3. Free trial, Basic plan and paid plans', body: 'A new computer gets one free 30-day trial of the Standard plan. After the trial, or when a paid licence ends, you move to the free Basic plan, which has the limits the app shows you. A paid plan removes the limits for the period you paid for. Your data is never deleted or hidden because a plan ends. Fees already paid are not refundable unless the law says so or we agree in writing.' },
  { h: '4. Your records are your responsibility', body: 'Your bills, stock, customer and GST records belong to you and stay on your computer. Keep backups (the app makes them, and you can choose a second folder or a pen drive) and keep your PIN private. Check the numbers on your bills and GST reports before you rely on them, and ask your CA if you are unsure. Dawaji helps you prepare records but does not replace your own checking or professional advice.' },
  { h: '5. Medicines and the law', body: 'You are responsible for following every law that applies to your shop, including drug licence and prescription rules (for example the Schedule H1 and X registers), GST rules and data protection rules. Dawaji does not give medical advice and does not check prescriptions, doses or drug interactions for you.' },
  { h: '6. Acceptable use', body: 'Use Dawaji only for lawful business. Do not use it to keep false records or to avoid tax or licence rules.' },
  { h: '7. No guarantee and limit of responsibility', body: 'We work hard to make Dawaji reliable, but software can have faults and a computer can fail. Dawaji is provided "as is". As far as the law allows, we are not responsible for lost profit, lost data or indirect loss, and our total responsibility for any claim is limited to the amount you paid us for Dawaji in the last 12 months.' },
  { h: '8. Updates and support', body: (<>We may release updates. The app tells you when one is ready and you choose when to install it. Support is by WhatsApp (<WhatsApp className={inlineLink}>{SITE.WHATSAPP_SHOW}</WhatsApp>) or e-mail (<Email className={inlineLink} />). We may change these terms in a new version of the app, and you will be asked to accept the new version.</>) },
  { h: '9. Ending', body: 'You may stop using Dawaji at any time by uninstalling it. Your data stays in your data folder until you delete it. We may end your licence if you seriously break these terms.' },
  { h: '10. Law and courts', body: `These terms follow the laws of India. Courts at ${SITE.CITY} have jurisdiction, subject to any rights you have under the Consumer Protection Act, 2019.` },
]

export default function Terms() {
  return (
    <LegalPage
      seo={{
        title: 'Terms of use | Dawaji',
        description: 'Terms of use for Dawaji billing and stock software: licence, plans, your responsibilities and support.',
        path: '/dawaji/terms',
      }}
      title="Terms of use"
      intro="These are the same terms you accept when you first open the Dawaji app."
      sections={sections}
    />
  )
}
