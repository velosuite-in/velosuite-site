import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | VeloSuite" description="This page could not be found." path="/404" noindex />
      <section className="min-h-[60vh] bg-paper-2 py-28 text-center">
        <div className="wrap-narrow">
          <p className="num text-7xl font-bold tracking-tight text-brand">404</p>
          <h1 className="h-section mt-6 text-4xl">Page not found</h1>
          <p className="lead mx-auto mt-4">Yeh page nahi mila. The link may be old or mistyped.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-green">Go to home page</Link>
            <Link to="/dawaji/download" className="btn btn-line">Download Dawaji</Link>
          </div>
        </div>
      </section>
    </>
  )
}
