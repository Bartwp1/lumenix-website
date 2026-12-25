import { ArrowUpRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import BriefForm from '../components/BriefForm'
import Seo from '../components/Seo'

const resources = [
  {
    title: 'Supplier RFQ template',
    description: 'A structured request for product specifications, quantities, MOQs, tiered prices, lead times, packaging, samples, and supplier role.',
    file: '/resources/rfq-template.csv',
    type: 'CSV',
  },
  {
    title: 'Quotation comparison template',
    description: 'Compare equivalent supplier quotes with product cost, domestic and international freight, other costs, commission, and total landed cost.',
    file: '/resources/quote-comparison-template.csv',
    type: 'CSV',
  },
  {
    title: 'Supplier verification checklist',
    description: 'Check legal entity, supplier role, capability, certificate applicant, exact model, samples, and independent inspection requirements.',
    file: '/resources/supplier-verification-checklist.md',
    type: 'Markdown',
  },
  {
    title: 'Reorder control checklist',
    description: 'Review variants, MOQ pooling, price tiers, branding, substitutions, approvals, production milestones, and receiving details before reordering.',
    file: '/resources/reorder-control-checklist.md',
    type: 'Markdown',
  },
]

const faqs = [
  {
    question: 'Are these templates suitable for established businesses?',
    answer: 'Yes. They are designed for procurement teams, agencies, and repeat buyers that need comparable quotes, clear approval gates, and controlled recurring orders—not only first-time importers.',
  },
  {
    question: 'Do the downloads contain client or supplier information?',
    answer: 'No. They are blank operational templates and checklists with no client identities, supplier names, confidential prices, or source links.',
  },
  {
    question: 'Can I edit the templates for my own team?',
    answer: 'Yes. Adapt the fields to your product, destination, and approval process. Keep the complete specification and cost scope consistent across suppliers.',
  },
]

export default function ResourcesPage() {
  return (
    <>
      <Seo
        path="/resources/"
        title="Sourcing Templates & Buyer Resources | Lumenix"
        description="Download RFQ, quotation comparison, supplier verification and reorder control templates for established businesses and procurement teams."
        kind="article"
        heading="Practical sourcing documents for better buying decisions."
        faqs={faqs}
      />
      <article className="content-page">
        <header className="content-hero">
          <p className="eyebrow">(buyer resources / editable templates)</p>
          <h1>Practical sourcing documents for better buying decisions.</h1>
          <div className="direct-answer">
            <p className="eyebrow">(direct answer)</p>
            <p>Download structured RFQ, quotation comparison, supplier verification, and reorder control resources for your team. Each file is editable, publication-safe, and based on the controls used in real Lumenix projects.</p>
          </div>
          <div className="article-byline">
            <span>Prepared by Bartosz Pawlak</span>
            <span>Reviewed 25 December 2026</span>
            <span>No client or supplier data</span>
          </div>
        </header>

        <div className="resource-layout">
          <section className="resource-grid" aria-label="Downloadable resources">
            {resources.map((resource, index) => (
              <a className="resource-card" href={resource.file} download key={resource.file}>
                  <span className="resource-card__number">/{String(index + 1).padStart(2, '0')}</span>
                  <span className="resource-card__type">{resource.type}</span>
                  <h2>{resource.title}</h2>
                  <p>{resource.description}</p>
                  <span className="resource-card__action">Download <Download aria-hidden="true" /></span>
              </a>
            ))}
          </section>

          <section className="resource-guides">
            <h2>Put the documents in context</h2>
            <div className="resource-guide-links">
              <Link to="/china-sourcing-for-established-brands/">
                <span>(established businesses)</span>
                <strong>Control total cost and repeat operations</strong>
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to="/sourcing-agent-vs-factory-direct/">
                <span>(decision guide)</span>
                <strong>Factory direct versus using a sourcing agent</strong>
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to="/after-commission-savings-calculator/">
                <span>(interactive tool)</span>
                <strong>Calculate the alternative cost after commission</strong>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
      <BriefForm />
    </>
  )
}
