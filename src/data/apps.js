// The app registry. To add a new app to the suite, add one object here:
// the home page, navigation and footer pick it up automatically.
// Then add its pages under src/apps/<slug>/ and register the routes in src/routes.jsx.
export const APPS = [
  {
    slug: 'dawaji',
    name: 'Dawaji',
    status: 'available', // 'available' | 'soon'
    audience: 'Medical shops and pharmacies',
    summary:
      'Billing, stock, expiry alerts, khata and Schedule H1 / X registers. Free Basic plan, 30-day Standard trial.',
    icon: '/assets/icon-128.png',
    platform: 'Windows 10 and 11',
    href: '/dawaji/',
    download: '/dawaji/download',
  },
]
