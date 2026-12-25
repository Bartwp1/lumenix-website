import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import BriefForm from '../components/BriefForm'
import SavingsCalculator from '../components/SavingsCalculator'
import Seo from '../components/Seo'

const faqs = [
  {
    question: 'Can savings really remain after commission?',
    answer: 'Yes, when the benefits of a lower comparable supplier cost, negotiation, freight coordination, and avoided errors exceed the commission and other project costs. The result depends on your actual quotes and order pattern, so no saving is guaranteed.',
  },
  {
    question: 'Which costs are included in this calculator?',
    answer: 'It includes alternative ex-factory cost, domestic China freight, international freight and destination costs, other project costs, and commission. It does not estimate customs classifications, FX, defect rates, staff time, or future price changes.',
  },
  {
    question: 'How is commission calculated?',
    answer: 'The example applies the rate to the alternative ex-factory price plus domestic China freight to the 3PL or port, matching the Lumenix commission base. Your actual commission is negotiated and agreed in writing before work begins.',
  },
  {
    question: 'What does a negative result mean?',
    answer: 'A negative net difference means the alternative route costs more after commission. That is useful information: it may be better to keep the current supplier or change the scope instead of assuming an agent is worthwhile.',
  },
]

export default function CostCalculatorPage() {
  return (
    <>
      <Seo
        path="/after-commission-savings-calculator/"
        title="After-Commission Sourcing Savings Calculator | Lumenix"
        description="Calculate total landed cost and net savings or additional cost after sourcing commission. Compare factory pricing, freight, other costs and transparent fees."
        kind="article"
        heading="What could you save after sourcing commission?"
        faqs={faqs}
      />
      <article className="content-page">
        <header className="content-hero">
          <p className="eyebrow">(interactive tool / after-commission cost)</p>
          <h1>What could you save after sourcing commission?</h1>
          <div className="direct-answer">
            <p className="eyebrow">(direct answer)</p>
            <p>Use this calculator to compare your current total landed cost with an alternative supplier route. It shows the alternative total after commission, the net saving or additional cost, and the assumptions behind the result.</p>
          </div>
          <div className="article-byline">
            <span>Formula reviewed by Bartosz Pawlak</span>
            <span>Reviewed 25 December 2026</span>
            <span>Illustrative estimate, not a quote</span>
          </div>
        </header>

        <div className="calculator-page-body">
          <SavingsCalculator />
          <section className="calculator-explanation">
            <h2>Why the complete cost matters</h2>
            <p>A factory quotation is only one part of procurement. A useful comparison includes the supplier’s product price, domestic and international freight, samples, inspections, fulfilment, duties, payment charges, substitutions, delays, defects, and the internal work required to manage them.</p>
            <p>When the benefits of better comparable pricing, negotiation, freight coordination, and error prevention exceed commission and other project costs, an established business can still save money after Lumenix is paid. If those benefits do not cover the fee, the calculator will show an additional cost instead.</p>
            <div className="calculator-next-steps">
              <h3>What to do with the result</h3>
              <ul className="content-list">
                <li>Use the same product specification, quantity, destination, and delivery terms on both sides.</li>
                <li>Check whether domestic freight, inspection, fulfilment, duties, and payment costs are included or excluded.</li>
                <li>Consider whether a supplier, material, packaging, or product change would invalidate the comparison.</li>
                <li>Review uncertain figures with your customs broker, inspector, or internal procurement owner before committing.</li>
              </ul>
            </div>
            <Link to="/china-sourcing-agent-cost/" className="related-link">
              <span>READ THE COMPLETE COST GUIDE</span>
              <strong>See every fee line to include before choosing a route</strong>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </section>
        </div>
      </article>
      <BriefForm />
    </>
  )
}
