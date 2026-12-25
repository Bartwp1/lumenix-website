import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <Seo path="/404/" title="Page not found | Lumenix" description="The requested Lumenix page could not be found." kind="notfound" noindex />
      <p className="eyebrow">(404 / wrong route)</p>
      <h1>This route does not lead to a supplier.</h1>
      <p>The page may have moved or the address may be incomplete. Return to the sourcing office and choose a valid route.</p>
      <Link to="/" className="button button--accent"><ArrowLeft aria-hidden="true" /> Back to the homepage</Link>
    </section>
  )
}
