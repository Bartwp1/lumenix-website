import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

const legalContent = {
  privacy: {
    path: '/privacy/',
    title: 'Privacy Policy | Lumenix Global Sourcing',
    description: 'How Lumenix handles sourcing brief information, WhatsApp and email enquiries, website data, confidentiality and privacy requests.',
    h1: 'Privacy, without the legal fog.',
    updated: '25 December 2026',
    sections: [
      ['Information you choose to provide', 'When you contact Lumenix, you may provide your name, contact details, company, product specifications, quantities, destination, supplier information, documents, photographs, and commercial requirements. The website brief builder prepares text in your browser; it does not transmit or store that text on a Lumenix server. Information leaves the page only when you choose WhatsApp, email, or another communication channel.'],
      ['How information is used', 'Information is used to respond to enquiries, assess and deliver sourcing work, coordinate suppliers and appointed service providers, maintain order and approval records, meet legal or accounting obligations, and protect the legitimate business interests of Lumenix and its clients. Lumenix does not sell enquiry or project information.'],
      ['Suppliers, clients, and confidentiality', 'Supplier outreach is limited to the information needed to assess and perform the work. Client identities are not disclosed to suppliers unless explicitly authorised. Public case studies remove client and supplier identities, source links, locations, commercially sensitive pricing, and internal document metadata.'],
      ['Third-party services', 'WhatsApp, email providers, inspection companies, laboratories, freight providers, 3PLs, fulfilment partners, and other appointed services process information under their own terms and privacy practices. Only information reasonably needed for the selected service should be shared. External websites linked from this site are not controlled by Lumenix.'],
      ['Retention and security', 'Business and project records are retained only as long as reasonably needed for the engagement, legal obligations, dispute handling, and legitimate operational history. Reasonable organisational and technical safeguards are used, but no internet communication or storage method can be guaranteed completely secure.'],
      ['Your choices and requests', 'You may request access, correction, or deletion of personal information, subject to legal and contractual record-keeping requirements. You may also object to a particular use or ask for an explanation of how information is being handled. Contact bartek@lumenixsourcing.com to make a request.'],
      ['Cookies and analytics', 'This version of the website does not set advertising cookies or include analytics trackers. Essential infrastructure or third-party services you choose to open may have their own logs and cookies. This policy will be updated if measurement or marketing technology is added.'],
      ['Contact', 'Lumenix Global Sourcing Limited · BR 80645634 · RM03, 24/F, Ho King Comm Ctr, 2-16 Fayuen St, Mong Kok, Hong Kong · bartek@lumenixsourcing.com.'],
    ],
  },
  terms: {
    path: '/terms/',
    title: 'Website Terms | Lumenix Global Sourcing',
    description: 'Terms for using the Lumenix website, including informational content, quotations, supplier verification limits, third parties and intellectual property.',
    h1: 'The website explains the work. Your agreement defines it.',
    updated: '25 December 2026',
    sections: [
      ['Informational content', 'This website provides general information about Lumenix and its sourcing services. It is not a quotation, sourcing agreement, legal opinion, customs ruling, tax opinion, laboratory report, or destination-market compliance certification. Guides are general and may not fit your product or destination.'],
      ['Proposals and engagement terms', 'Services, commission, deposits, deliverables, timing, payment routes, exclusions, and third-party costs are confirmed in a written proposal or agreement. If website wording differs from a signed agreement, the signed agreement governs the engagement. Do not pay for work based only on a website description.'],
      ['Supplier verification and product claims', 'Verification reduces uncertainty but cannot eliminate it. Registration checks do not prove product quality. Certificates must match the relevant legal entity, product, model, standard, and scope. Samples do not guarantee later production. Inspection and testing cover only their defined scope. No website content declares an unnamed supplier or product certified, fraudulent, or legally compliant.'],
      ['Client responsibilities', 'Unless separately agreed in writing, the client is responsible for final product and supplier approval, destination-market requirements, importer-of-record obligations, customs classification, duties and taxes, and appointment of legal, regulatory, tax, and technical specialists where needed.'],
      ['Third parties', 'Factories, inspectors, laboratories, freight providers, 3PLs, fulfilment partners, communication platforms, and linked websites are independent third parties. Their availability, pricing, coverage, terms, and performance are subject to confirmation with them. Lumenix coordinates agreed work but does not guarantee a third party’s decision or performance.'],
      ['Case studies and confidentiality', 'Case studies are anonymised and describe particular project evidence at a particular stage. They are not representative performance guarantees. Client and supplier identities, source links, commercially sensitive terms, and internal records are not published without an appropriate basis.'],
      ['Intellectual property', 'The Lumenix name, website copy, original comparison frameworks, diagrams, and site design may not be republished as another company’s work. You may share links and use the general checklists internally. Third-party names and materials remain the property of their respective owners.'],
      ['Contact', 'Questions about these terms can be sent to Bartosz Pawlak at bartek@lumenixsourcing.com or Lumenix Global Sourcing Limited, RM03, 24/F, Ho King Comm Ctr, 2-16 Fayuen St, Mong Kok, Hong Kong.'],
    ],
  },
}

export default function LegalPage({ type }: { type: keyof typeof legalContent }) {
  const page = legalContent[type]
  return (
    <>
      <Seo path={page.path} title={page.title} description={page.description} kind="legal" />
      <article className="legal-page">
        <p className="eyebrow">(company information / {type})</p>
        <h1>{page.h1}</h1>
        <p className="legal-updated">Last updated {page.updated}</p>
        <div className="legal-body">
          {page.sections.map(([heading, text], index) => (
            <section key={heading}>
              <span>/{String(index + 1).padStart(2, '0')}</span>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <Link className="text-link" to="/">Return to the homepage</Link>
      </article>
    </>
  )
}
