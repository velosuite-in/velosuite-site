// Alternating text / screenshot rows. Screenshots are shown at about half their
// stored width so they stay sharp on phones and laptops with high-density screens.
const shot = (name, w, h, alt) => ({ src: `/assets/shots/${name}-v2.webp`, w, h, alt })

const features = [
  {
    id: 'billing',
    title: 'Fast billing with GST',
    text: 'Search the medicine, type the quantity, press F2. GST is worked out for you. Print the bill or save it as a PDF.',
    points: ['Cash, UPI, card, credit or split payment', 'Discount by percent, rupees or final amount', 'Hold a bill and come back to it'],
    shots: [shot('billing', 2400, 1350, 'Dawaji billing screen with four medicines in a bill, GST and payment mode')],
  },
  {
    id: 'stock',
    title: 'Stock and expiry alerts',
    standard: true,
    text: 'See what to order and which batches expire in 30, 60, 90 or 180 days. Send the order list to your supplier on WhatsApp.',
    points: ['Batch, expiry, MRP and GST for every medicine', 'Quick filters for low stock and expiring soon', 'Sell near-expiry batches first, or return them'],
    shots: [
      shot('stock', 2400, 1438, 'Dawaji stock list with batch, expiry, stock, MRP and GST for each medicine'),
      shot('expiry-alerts', 2400, 1256, 'Dawaji expiry alerts listing batches that expire soon with days left'),
    ],
  },
  {
    id: 'khata',
    title: 'Khata, your credit ledger',
    text: 'Know who owes you, receive a payment, and send a reminder. Customer ledgers stay in one place.',
    points: ['Total outstanding and overdue at a glance', 'Receive and Remind buttons on every customer', 'A statement for each customer'],
    shots: [shot('khata', 2400, 1406, 'Dawaji khata screen listing customers with dues, receive and remind buttons')],
  },
  {
    id: 'reports',
    title: 'Reports and Schedule H1 / X registers',
    text: 'Keep the registers an inspector asks for. Sales, profit and margin, day close and a GST report for your CA are built in.',
    points: ['Schedule H1 and X registers', 'Profit and margin for each item', 'Day close and GST report for your CA'],
    shots: [shot('reports', 2400, 1427, 'Dawaji sales and profit report with profit and margin for each item')],
  },
  {
    id: 'dashboard',
    title: 'A dashboard for the owner',
    text: "Today's sales, and how customers paid by cash, UPI, card and credit, at a glance.",
    points: ['Today, last 7 days or this month', 'Top selling items', 'Activity log of who did what'],
    shots: [shot('dashboard', 2400, 1926, "Dawaji dashboard showing today's sales, how customers paid and top selling items")],
  },
]

export default function FeatureRows() {
  return (
    <div className="space-y-20 sm:space-y-28">
      {features.map((f, i) => (
        <div key={f.id} className={`grid items-center gap-10 lg:gap-14 ${i % 2 ? 'lg:grid-cols-[7fr_5fr]' : 'lg:grid-cols-[5fr_7fr]'}`}>
          <div className={i % 2 ? 'lg:order-2' : ''}>
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{f.title}</h3>
            {f.standard && <span className="mt-3 inline-block rounded-full bg-brass-200 px-3 py-0.5 text-sm font-bold text-brass-700">Standard plan</span>}
            <p className="lead mt-4">{f.text}</p>
            <ul className="mt-6 space-y-2.5 text-ink-2">
              {f.points.map((p) => (
                <li key={p} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />{p}</li>
              ))}
            </ul>
          </div>
          <div className={`mx-auto w-full max-w-[760px] space-y-4 ${i % 2 ? 'lg:order-1' : ''}`}>
            {f.shots.map((s) => (
              <div key={s.src} className="frame">
                <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" decoding="async" className="block w-full" />
              </div>
            ))}
          </div>
        </div>
      ))}
      <p className="text-center text-sm text-ink-2">These are real screens from the app, shown with sample shop data.</p>
    </div>
  )
}
