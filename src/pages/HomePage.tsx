import { ArrowDown, ArrowUpRight, Check, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import BriefForm from '../components/BriefForm'
import LineReveal from '../components/LineReveal'
import ResponsiveImage from '../components/ResponsiveImage'
import Seo from '../components/Seo'
import type { Faq } from '../content/pages'

const homeFaqs: Faq[] = [
  {
    question: 'What products can Lumenix source?',
    answer: 'Consumer and commercial goods including apparel, camera accessories, safety workwear, outdoor products, custom merchandise, and packaging. Suitability, supplier capability, and destination requirements are assessed for each brief.',
  },
  {
    question: 'How do you verify a Chinese supplier?',
    answer: 'The scope can include registration and history checks, manufacturer-versus-trader screening, capability questions, certificate-to-model matching, samples, supplier video evidence, factory visits, and independent inspection. The agreed level and limitations are stated.',
  },
  {
    question: 'Is there a minimum order?',
    answer: 'Factories set their own product MOQs. Lumenix has a minimum commission of RMB 500 per purchase order. Quantity tiers, colour and size MOQs, and pooling rules are checked for the actual order.',
  },
  {
    question: 'How does the commitment deposit work?',
    answer: 'The amount is confirmed in your proposal. It is non-refundable, held as prepaid commission credit, and offset against commissions until exhausted. It is not applied to goods or freight.',
  },
  {
    question: 'Can you coordinate FBA, 3PL, or customer fulfilment?',
    answer: 'Yes. Lumenix coordinates domestic China freight and handoffs to a 3PL or port, supports international freight booking, and can discuss direct-to-customer fulfilment through ParcelFire. Route-specific costs and terms are confirmed per shipment.',
  },
  {
    question: 'Will I see supplier problems or only the recommended option?',
    answer: 'You see the relevant comparisons, unresolved questions, substitutions, and approval conditions. Missing information is marked as unconfirmed rather than filled with assumptions.',
  },
]

const services = [
  {
    number: '01',
    title: 'Supplier discovery & verification',
    text: 'Registration and history checks, manufacturer-versus-trader screening, capability questions, certificate matching, and clear unresolved risks.',
    meta: 'OUTPUT / SHORTLIST + EVIDENCE MATRIX',
    href: '/supplier-verification-china/',
  },
  {
    number: '02',
    title: 'Quotation & negotiation',
    text: 'Comparable specifications, MOQ rules, quantity tiers, lead times, payment terms, and domestic freight negotiated in Chinese.',
    meta: 'OUTPUT / NORMALISED QUOTATIONS',
    href: '/china-sourcing-agent-cost/',
  },
  {
    number: '03',
    title: 'Samples & inspections',
    text: 'Sample coordination, approval criteria, specification checks, and third-party inspection arranged at cost when required.',
    meta: 'OUTPUT / APPROVAL GATE',
    href: '/supplier-verification-china/#section-2',
  },
  {
    number: '04',
    title: 'Purchase order management',
    text: 'PO placement, line-level order records, production follow-up, substitution approvals, and milestone updates.',
    meta: 'OUTPUT / ORDER + EXCEPTION RECORD',
    href: '/weekly-replenishment-china/',
  },
  {
    number: '05',
    title: 'Logistics & 3PL coordination',
    text: 'Domestic freight, consolidation, port or 3PL receiving, international booking support, and FBA-ready handoff.',
    meta: 'OUTPUT / RECEIVING HANDOFF',
    href: '/weekly-replenishment-china/#section-2',
  },
  {
    number: '06',
    title: 'Weekly replenishment',
    text: 'Recurring orders with approved specifications, variant controls, MOQ and price-tier checks, QC gates, and freight coordination.',
    meta: 'OUTPUT / REPEATABLE REORDER CYCLE',
    href: '/weekly-replenishment-china/',
  },
]

export default function HomePage() {
  return (
    <>
      <Seo
        path="/"
        title="China Sourcing Agent for Ecommerce Brands | Lumenix"
        description="China sourcing agent for ecommerce brands. Supplier verification, negotiation, samples, production coordination and weekly replenishment, led by Bartosz Pawlak."
        faqs={homeFaqs}
      />

      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">(Hong Kong / mainland China · founder-led)</p>
          <h1><LineReveal text="Your China sourcing office. From first sample to weekly restock." /></h1>
          <div className="home-hero__answer">
            <p>Lumenix helps ecommerce brands, creators, agencies, and wholesale buyers assess Chinese suppliers, negotiate comparable quotations, coordinate production, and manage recurring orders.</p>
            <p>You work directly with Bartosz Pawlak from the first brief to the shipment handoff.</p>
          </div>
          <div className="hero-actions">
            <a className="button button--accent" href="#brief">Start a sourcing brief <ArrowUpRight aria-hidden="true" /></a>
            <Link className="text-link" to="/supplier-verification-china/">See how verification works <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className="home-hero__media">
          <ResponsiveImage name="gallery-port" alt="Container port with gantry cranes and stacked containers" eager sizes="(max-width: 900px) 100vw, 55vw" />
          <figcaption>
            <span>(route / factory → port or 3PL)</span>
            <span>Hong Kong HQ · BR 80645634</span>
          </figcaption>
        </figure>
        <a className="hero-scroll" href="#proof" aria-label="Scroll to project evidence"><ArrowDown aria-hidden="true" /></a>
      </section>

      <section id="proof" className="proof-strip" aria-label="Selected project evidence">
        <div><strong>7</strong><span>PPE candidates checked<br />in one evidence screen</span></div>
        <div><strong>9</strong><span>apparel candidates compared<br />before sampling</span></div>
        <div><strong>1</strong><span>accountable person<br />from brief to handoff</span></div>
        <p>(anonymised project records / no client or supplier identities)</p>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <p className="eyebrow">(services / scope before adjectives)</p>
          <h2>Everything between the product brief and the repeat order.</h2>
          <p>Choose a defined piece of work or connect the full sourcing cycle. Each stage has an output and an approval gate.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <Link to={service.href} className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="service-meta">{service.meta}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="business-home">
        <div className="business-home__heading">
          <p className="eyebrow">(for established businesses / procurement teams)</p>
          <h2>Better total cost. Fewer expensive surprises.</h2>
        </div>
        <div className="business-home__body">
          <p>Established businesses do not need another supplier directory. They need comparable quotations, supplier evidence, controlled reorders, and a clear view of what each route costs after commission.</p>
          <p>When better factory pricing, negotiation, freight coordination, and avoided errors exceed the fee, savings can remain after Lumenix is paid. When they do not, the honest answer is to keep the current route.</p>
          <div className="business-home__links">
            <Link to="/china-sourcing-for-established-brands/" className="text-link">See the business case <ArrowUpRight aria-hidden="true" /></Link>
            <Link to="/after-commission-savings-calculator/" className="text-link">Calculate after-commission savings <ArrowUpRight aria-hidden="true" /></Link>
            <Link to="/resources/" className="text-link">Download buyer templates <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section id="evidence" className="evidence-section">
        <div className="section-heading section-heading--light">
          <p className="eyebrow">(field notes / evidence over claims)</p>
          <h2>What the work looks like when the answer is not convenient.</h2>
        </div>

        <article className="evidence-feature">
          <div className="evidence-feature__copy">
            <p className="eyebrow">(case study / PPE certification)</p>
            <h3>A certificate existed. It still did not support the product claim.</h3>
            <p>Seven safety-footwear and workwear candidates were screened. Only one displayed a certificate document—and its applicant and covered models did not match the offer. No candidate was accepted as certification-verified at that gate.</p>
            <Link to="/case-studies/ppe-certificate-check/" className="text-link text-link--light">Read the full evidence trail <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="evidence-ledger" aria-label="PPE screening summary">
            <div><span>Candidates checked</span><strong>7</strong></div>
            <div><span>Certificate documents visible</span><strong>1</strong></div>
            <div><span>Applicant matched</span><strong><X aria-label="No" /></strong></div>
            <div><span>Exact models matched</span><strong><X aria-label="No" /></strong></div>
            <div><span>Accepted as verified at this gate</span><strong>0</strong></div>
            <p>(a screening result, not a fraud accusation or laboratory verdict)</p>
          </div>
        </article>

        <article className="evidence-feature evidence-feature--reverse">
          <div className="evidence-feature__copy">
            <p className="eyebrow">(comparison / apparel)</p>
            <h3>Nine candidates became useful when their differences became visible.</h3>
            <p>Materials, fabric details, size charts, colourways, MOQs, price conditions, package weights, care instructions, and sampling caveats were organised into one comparison. The goal was not more options—it was a defensible sampling decision.</p>
            <Link to="/guides/clothing-supplier-comparison/" className="text-link text-link--light">Use the comparison framework <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="comparison-sheet" aria-label="Apparel comparison framework">
            {['Material & construction', 'Measurements & tolerance', 'MOQ per colour / size', 'Price conditions', 'Packaging & freight', 'Open questions'].map((item, index) => (
              <div key={item}><span>0{index + 1}</span><strong>{item}</strong><Check aria-hidden="true" /></div>
            ))}
            <p>(one written brief / normalised supplier answers)</p>
          </div>
        </article>
      </section>

      <section className="verification-home">
        <div className="section-heading">
          <p className="eyebrow">(verification / four different levels)</p>
          <h2>“Verified” should tell you what was actually checked.</h2>
          <p>Registration screening, document matching, sample approval, and physical inspection answer different questions. Lumenix states which level applies instead of using one vague label for all of them.</p>
          <Link to="/supplier-verification-china/" className="text-link">See the complete methodology <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="verification-steps">
          {[
            ['01', 'Screen', 'Entity, history, role, catalogue fit and quotation consistency'],
            ['02', 'Match', 'Specification, applicant, standard, certificate and exact model'],
            ['03', 'Sample', 'Product, measurements, construction, branding and packaging'],
            ['04', 'Inspect', 'Factory evidence or independent inspection against a checklist'],
          ].map(([number, title, text]) => (
            <div key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section className="documentary-section">
        <figure className="documentary-image">
          <ResponsiveImage name="gallery-line" alt="Welder at work on a production line" />
          <figcaption><span>(production)</span><span>Coordination, specification and inspection scope</span></figcaption>
        </figure>
        <div className="documentary-copy">
          <p className="eyebrow">(the operating principle)</p>
          <h2>A good quotation is the start of the control process.</h2>
          <p>Once the price is agreed, the product still needs to be made to the same specification, with changes approved and the shipment handed to the right receiving route.</p>
          <ol>
            <li><span>01</span><div><strong>Brief & compare</strong><p>Written specification, equivalent quotes, unresolved differences.</p></div></li>
            <li><span>02</span><div><strong>Verify & sample</strong><p>Supplier evidence, exact documents, product approval gate.</p></div></li>
            <li><span>03</span><div><strong>Order & follow</strong><p>Line-level PO, production milestones, substitutions and exceptions.</p></div></li>
            <li><span>04</span><div><strong>Inspect & hand off</strong><p>Agreed QC, domestic freight, 3PL or port receiving.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="pricing-home">
        <div className="section-heading">
          <p className="eyebrow">(pricing / transparent by line item)</p>
          <h2>Know which charge is which.</h2>
          <p>The commission is negotiated before work starts. Other project costs are separated so the factory, service, inspection, freight, and destination charges can be compared properly.</p>
          <Link to="/china-sourcing-agent-cost/" className="text-link">Read the complete cost guide <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <dl className="pricing-ledger">
          <div><dt>Commission</dt><dd>Negotiated case by case, based on ex-factory price plus domestic China freight to the 3PL or port</dd></div>
          <div><dt>Minimum</dt><dd>RMB 500 commission per purchase order</dd></div>
          <div><dt>Commitment deposit</dt><dd>Amount confirmed in the proposal; non-refundable prepaid commission credit, never goods or freight</dd></div>
          <div><dt>Pass-through costs</dt><dd>Samples, inspections, international freight, fulfilment, customs and duties at cost</dd></div>
          <div><dt>Standard terms</dt><dd>Net 30 · Telegraphic transfer · No VAT applicable (Hong Kong)</dd></div>
        </dl>
      </section>

      <section className="partner-section">
        <div className="partner-copy">
          <p className="eyebrow">(optional fulfilment partner)</p>
          <h2>After sourcing, the order still needs to reach its destination.</h2>
          <p>Through ParcelFire, Lumenix can discuss China-based pick, pack, and international customer fulfilment alongside the sourcing workflow. Partner-advertised terms include delivery to 100+ markets and pick & pack from $0.10; availability, timing, storage, and total price are confirmed for the actual route.</p>
          <a href="https://www.parcelfire.co/" target="_blank" rel="noreferrer" className="text-link text-link--light">Visit ParcelFire <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <figure className="partner-media">
          <ResponsiveImage name="gallery-3pl" alt="Consolidation warehouse with packed goods ready for dispatch" />
          <figcaption>(3PL / consolidation & fulfilment handoff)</figcaption>
        </figure>
      </section>

      <section className="home-faq" id="faq">
        <div className="section-heading">
          <p className="eyebrow">(straight answers)</p>
          <h2>Before you send the brief.</h2>
        </div>
        <div className="faq-list">
          {homeFaqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <BriefForm />
    </>
  )
}
