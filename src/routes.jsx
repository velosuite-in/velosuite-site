import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SuiteContact from './pages/SuiteContact.jsx'
import NotFound from './pages/NotFound.jsx'
import DawajiHome from './apps/dawaji/DawajiHome.jsx'
import DawajiDownload from './apps/dawaji/Download.jsx'
import DawajiContact from './apps/dawaji/Contact.jsx'
import DawajiTerms from './apps/dawaji/Terms.jsx'
import DawajiPrivacy from './apps/dawaji/Privacy.jsx'

// URLs are the same as the old site (/dawaji/, /dawaji/download, ...) because the
// Dawaji app, printed bill QR codes and search results already point at them.
// A future app (say "Foo") gets its own folder of routes: /foo/, /foo/download, ...
export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home />, entry: 'src/pages/Home.jsx' },
      { path: 'contact', element: <SuiteContact /> },
      { path: 'dawaji', element: <DawajiHome /> },
      { path: 'dawaji/download', element: <DawajiDownload /> },
      { path: 'dawaji/contact', element: <DawajiContact /> },
      { path: 'dawaji/terms', element: <DawajiTerms /> },
      { path: 'dawaji/privacy', element: <DawajiPrivacy /> },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
