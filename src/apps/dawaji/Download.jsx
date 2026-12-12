import { useEffect, useState } from 'react'
import { Copy, Check, AlertTriangle, Download as DlIcon } from 'lucide-react'
import Seo from '../../components/Seo.jsx'
import PageHero from '../../components/PageHero.jsx'
import { WhatsApp, Email, inlineLink } from '../../components/Links.jsx'
import { DAWAJI, SITE, dawajiFile } from '../../config.js'

const LABEL = { x64: '64-bit', arm64: 'ARM' }

function Hash({ arch }) {
  const [copied, setCopied] = useState(false)
  const value = DAWAJI.HASHES[arch]
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* ignore */ }
  }
  return (
    <div className="mt-3 flex flex-col gap-2 rounded-xl border border-line bg-paper p-4 sm:flex-row sm:items-center">
      <b className="w-16 shrink-0">{LABEL[arch]}</b>
      <code className="min-w-0 flex-1 break-all text-[13px] text-ink-2">{value}</code>
      <button type="button" onClick={copy} className="btn btn-line btn-sm shrink-0">
        {copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}

export default function Download() {
  const [agree, setAgree] = useState(false)
  const [arch, setArch] = useState('x64')
  const [sure, setSure] = useState(false)
  const [note, setNote] = useState('')
  const [notWindows, setNotWindows] = useState(false)

  useEffect(() => {
    const ua = navigator.userAgent || ''
    setArch(/ARM64|aarch64/i.test(ua) ? 'arm64' : 'x64')
    const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ''
    if (!/win/i.test(plat) && !/Windows/i.test(ua)) setNotWindows(true)
    if (navigator.userAgentData?.getHighEntropyValues) {
      navigator.userAgentData.getHighEntropyValues(['architecture', 'bitness']).then((v) => {
        if (v.architecture === 'arm') { setArch('arm64'); setSure(true) }
        else if (v.architecture === 'x86' && v.bitness === '32') setNote('Your Windows looks like 32-bit. Dawaji needs 64-bit Windows 10 or 11.')
        else if (v.architecture === 'x86') { setArch('x64'); setSure(true) }
      }).catch(() => {})
    }
  }, [])

  const which = note || (notWindows ? 'Choose below only if you are downloading for a Windows computer.' : sure ? 'This looks like the right one for your computer.' : 'Not sure? Use the 64-bit one, or pick below.')
  const lock = (e) => { if (!agree) e.preventDefault() }
  const dis = !agree

  return (
    <>
      <Seo
        title="Download Dawaji for Windows (64-bit and ARM)"
        description="Download Dawaji billing and stock software for Windows 10 and 11. Step-by-step install guide, the Windows protected your PC warning explained, and SHA-256 checks."
        ogTitle="Download Dawaji for Windows"
        ogDescription="Free download. Works on Windows 10 and 11. Install guide included."
        siteName="Dawaji"
        path="/dawaji/download"
      />
      <PageHero title="Download Dawaji">Billing and stock software for medical shops. Works without internet. Windows 10 or 11.</PageHero>

      <div className="wrap-narrow py-14 sm:py-20">
        {notWindows && (
          <div className="mb-10 flex gap-3 rounded-xl border border-brass-500/50 bg-brass-200/50 p-5" role="note">
            <AlertTriangle className="mt-0.5 shrink-0 text-brass-700" size={20} />
            <p><b>This looks like a device that is not Windows.</b> Dawaji works on <b>Windows 10 and 11</b> only for now. Open this page on your Windows computer to download it. A Mac version may come later.</p>
          </div>
        )}

        <h2 className="text-3xl font-bold tracking-tight">Step 1. Read this first (2 minutes)</h2>
        <div className="mt-6 space-y-9 rounded-2xl border border-line bg-white p-6 sm:p-9">
          <div>
            <h3 className="text-lg font-semibold">Before you start</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-2 marker:text-brass-500">
              <li>Your computer must have <b className="text-ink">Windows 10 or Windows 11</b>. Windows 7 and 8 do not work.</li>
              <li>You need about <b className="text-ink">500 MB</b> free space and the file is about 140 MB.</li>
              <li>Not sure if your computer is 64-bit or ARM? Press the Windows key, type <b className="text-ink">About your PC</b>, open it and read <b className="text-ink">System type</b>. Most computers are 64-bit.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">How to install</h3>
            <ol className="mt-4 space-y-4 text-ink-2">
              {[
                <><b className="text-ink">Download</b> the file with the button in Step 2. It goes to your <b className="text-ink">Downloads</b> folder.</>,
                <><b className="text-ink">Double-click</b> the file <code className="rounded bg-paper-2 px-1.5 py-0.5 text-sm text-ink">Dawaji-Setup-{DAWAJI.VERSION}-….exe</code>.</>,
                <span id="smartscreen" className="block">A <b className="text-ink">blue screen</b> may appear that says <b className="text-ink">"Windows protected your PC"</b>. This is normal for new software that is not yet code-signed. It does not by itself mean the file is unsafe.
                  <span className="mt-3 block rounded-xl border border-brass-500/50 bg-brass-200/50 p-4 text-ink">Click <b>More info</b> (small text on the left), then click the <b>Run anyway</b> button that appears.</span>
                  <span className="mt-3 block text-[0.93rem]">Why this happens: Windows SmartScreen warns about apps from publishers it does not know yet. Dawaji is not code-signed yet. To be extra sure, compare the SHA-256 fingerprint of your file with the one shown below on this page.</span>
                </span>,
                <>Windows may ask <b className="text-ink">"Do you want to allow this app to make changes?"</b>. Click <b className="text-ink">Yes</b>.</>,
                <>In the Dawaji installer click <b className="text-ink">Next</b>, keep the folder as it is (or choose another), then click <b className="text-ink">Install</b> and then <b className="text-ink">Finish</b>.</>,
                <>Open <b className="text-ink">Dawaji</b> from the Desktop icon or the Start menu.</>,
              ].map((c, i) => (
                <li key={i} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="num grid size-7 place-items-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                  <div className="pt-0.5 leading-relaxed">{c}</div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-lg font-semibold">The first time you open Dawaji</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-2 marker:font-semibold marker:text-brass-700">
              <li>Read and accept the <b className="text-ink">Terms and Privacy</b> screen.</li>
              <li>Create the <b className="text-ink">owner</b> login: your name and a <b className="text-ink">PIN</b>. Write the PIN down and keep it safe.</li>
              <li>Type your <b className="text-ink">shop name</b>. It is printed on every bill.</li>
              <li>Choose <b className="text-ink">Take the tour and practise first</b>. You practise on a copy, so your real shop data stays clean.</li>
              <li>Choose a <b className="text-ink">second place for backups</b> (a pen drive or a Google Drive folder). If the computer breaks or is stolen, your bills are safe.</li>
            </ol>
          </div>

          <div>
            <h3 className="text-lg font-semibold">If something goes wrong</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-2 marker:text-brass-500">
              <li><b className="text-ink">No "Run anyway" button?</b> Close the screen. Right-click the downloaded file, choose <b className="text-ink">Properties</b>, tick <b className="text-ink">Unblock</b> at the bottom, click <b className="text-ink">OK</b>, then open the file again.</li>
              <li><b className="text-ink">"This app can't run on your PC"?</b> You downloaded the wrong kind. Use the other button (64-bit or ARM) in Step 2.</li>
              <li><b className="text-ink">The file disappeared after download?</b> Your antivirus may have moved it. Open the antivirus, restore the file, and try again.</li>
              <li><b className="text-ink">Still stuck?</b> Send us the message you see on the screen (a photo from your phone is fine) on <WhatsApp className={inlineLink}>WhatsApp</WhatsApp> or at <Email className={inlineLink} />.</li>
            </ul>
          </div>
        </div>

        <h2 className="mt-16 text-3xl font-bold tracking-tight">Step 2. Download</h2>
        <div className="relative mt-6 rounded-2xl border-2 border-brand bg-tint p-6 sm:p-9">
          <label className="relative flex cursor-pointer items-center gap-3 text-lg">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="size-5 accent-[#1b6b4d]" />
            I have read the steps above.
          </label>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={dawajiFile(arch)} onClick={lock} aria-disabled={dis} tabIndex={dis ? -1 : 0} download className="btn btn-green">
              <DlIcon size={18} /> Download for Windows ({LABEL[arch]})
            </a>
            <span className="text-sm text-ink-2" aria-live="polite">{which}</span>
          </div>
          <p className="relative mt-4 text-sm text-ink-2">Version {DAWAJI.VERSION}. Free Standard trial for 30 days, then the free Basic plan.</p>
          <p className="relative mt-8 font-semibold">Other kinds of computer</p>
          <div className="relative mt-3 flex flex-wrap gap-3">
            <a href={dawajiFile('x64')} onClick={lock} aria-disabled={dis} tabIndex={dis ? -1 : 0} download className="btn btn-line btn-sm">64-bit (most computers)</a>
            <a href={dawajiFile('arm64')} onClick={lock} aria-disabled={dis} tabIndex={dis ? -1 : 0} download className="btn btn-line btn-sm">ARM (Snapdragon / Surface Pro X)</a>
          </div>
        </div>

        <h2 className="mt-16 text-3xl font-bold tracking-tight">Check the file (optional)</h2>
        <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-9">
          <p className="leading-relaxed text-ink-2">To be sure the file is exactly the one we published, compare its fingerprint (SHA-256). Open PowerShell in your Downloads folder and run, for example:</p>
          <p className="mt-3"><code className="rounded bg-paper-2 px-2 py-1 text-sm">Get-FileHash .\Dawaji-Setup-{DAWAJI.VERSION}-x64.exe</code></p>
          <p className="mt-3 leading-relaxed text-ink-2">The long text it shows (the Hash) must match the line below for your kind of computer.</p>
          <Hash arch="x64" />
          <Hash arch="arm64" />
        </div>

        <p className="mt-10 text-ink-2">
          Need help? <WhatsApp className={inlineLink}>WhatsApp {SITE.WHATSAPP_SHOW}</WhatsApp> or <Email className={inlineLink} />
        </p>
      </div>
    </>
  )
}
