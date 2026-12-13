import LegalPage from '../../components/LegalPage.jsx'
import { Email, inlineLink } from '../../components/Links.jsx'

const sections = [
  { h: '1. Who is responsible', body: 'For the shop and customer details you enter into Dawaji, your shop decides what is collected and why, so your shop is the "data fiduciary" under the Digital Personal Data Protection Act, 2023. We make the software and do not receive that data.' },
  { h: '2. Your data stays on your computer', body: 'Bills, stock, customers, staff, prescriptions details and settings are stored only on this computer, in your own data folder. We do not receive them and we cannot see them.' },
  { h: '3. Backups', body: 'The app saves backups on this computer, and in a second folder only if you choose one. They are not sent anywhere else. Keep backup copies somewhere safe, because they hold the same customer details.' },
  { h: '4. The phone view', body: 'If you switch on the owner phone view, your summary is shown on your own Wi-Fi network only, behind a private link and your owner PIN. Use it only on your shop private Wi-Fi, not a guest or public network, and switch it off when you do not need it.' },
  { h: '5. What the app contacts online', body: 'The app checks one small file on our website to see if a newer version exists. This shows our server your internet address and the app name, and nothing from your shop. WhatsApp buttons open WhatsApp with a message you can read before you send it. Licence keys are checked on your computer without the internet.' },
  { h: '6. Your customers and patients', body: 'Collect only the details you need, tell your customers why you need them, and get their consent where the law requires it. Keep the details private, protect the computer with a PIN and Windows login, correct or erase a person details when they ask, and tell the people affected if their details are ever leaked. Do not keep details longer than the law and your business need require (for example the Schedule H1 register must be kept for the period the Drugs Rules require).' },
  { h: '7. Children', body: 'If you record a child details, do it only as the law allows, for example with a parent or guardian consent where it is needed.' },
  { h: '8. Questions and complaints', body: (<>Write to us at <Email className={inlineLink} /> or on WhatsApp. We will answer within a reasonable time.</>) },
]

export default function Privacy() {
  return (
    <LegalPage
      seo={{
        title: 'Privacy | Dawaji',
        description: 'How Dawaji handles data: shop data stays on your computer and is never sent to us.',
        path: '/dawaji/privacy',
      }}
      title="Privacy"
      intro="This is the same privacy text you see inside the Dawaji app."
      sections={sections}
    />
  )
}
