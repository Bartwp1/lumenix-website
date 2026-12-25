export type Faq = {
  question: string
  answer: string
}

export type ContentSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
  note?: string
}

export type PageContent = {
  path: string
  title: string
  description: string
  eyebrow: string
  h1: string
  answer: string
  kind: 'service' | 'article' | 'about'
  reviewed: string
  sections: ContentSection[]
  faqs: Faq[]
  related: {
    href: string
    label: string
    title: string
  }
}

export const pageContents: PageContent[] = [
  {
    path: '/supplier-verification-china/',
    title: 'Chinese Supplier Verification & Factory Checks | Lumenix',
    description: 'Supplier verification in China with registration checks, manufacturer screening, certificate-to-model matching, samples and independent inspection options.',
    eyebrow: 'SERVICE / SUPPLIER VERIFICATION',
    h1: 'Check the evidence. Not just the listing.',
    answer: 'Lumenix checks Chinese suppliers through a documented sequence: entity and registration review, manufacturer-versus-trader screening, capability questions, product-certificate matching, sample coordination, and optional factory or independent inspection. The verification level and its limits are recorded before you commit to a purchase order.',
    kind: 'service',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'What a useful verification actually answers',
        paragraphs: [
          'A supplier page is a starting point, not proof. The purpose of verification is to establish who you would buy from, whether they can make the specified product, what evidence applies to that exact product, and which risks still need to be closed before payment or production.',
        ],
        bullets: [
          'Who is the legal seller, and is the business registration consistent with the quotation and payment details?',
          'Is the party a manufacturer, a trader, or a coordinated supply channel—and is that role disclosed?',
          'Can the supplier meet the written material, size, packaging, quantity, compliance, and lead-time requirements?',
          'Do certificates and test reports name the same legal entity, product family, and exact model being quoted?',
          'What remains unconfirmed until a sample, video check, factory visit, or independent inspection?',
        ],
      },
      {
        heading: 'Four verification levels',
        paragraphs: ['Each level answers a different question. A higher level does not make the earlier checks unnecessary.'],
        table: {
          headers: ['Level', 'What is checked', 'What it does not prove'],
          rows: [
            ['01 / SCREEN', 'Registration, business history, supplier role, catalogue fit, communication, and quotation consistency', 'Physical production capability or finished-product quality'],
            ['02 / MATCH', 'Specifications, certificate number, issuing body, legal applicant, product family, and exact model coverage', 'That a document is genuine or that every production batch conforms'],
            ['03 / SAMPLE', 'Product specification, construction, dimensions, branding, packaging, and written approval criteria', 'Consistency across a later bulk production run'],
            ['04 / INSPECT', 'Factory visit, video evidence, or independent pre-shipment inspection against an agreed checklist', 'Future batches or issues outside the inspection scope'],
          ],
        },
        note: 'The appropriate level depends on product risk, order value, destination requirements, and whether the supplier relationship is new.',
      },
      {
        heading: 'A real screening result: certificate claims were not enough',
        paragraphs: [
          'In an anonymised safety-footwear and workwear project, seven candidate products were checked for visible certification evidence. Only one candidate displayed a certificate document. That document named a different applicant and covered different models from those being sold. No candidate was accepted as certification-verified at that screening gate.',
          'This is why Lumenix does not turn a standards reference in a product title into an “EU certified” claim. The next step is to obtain the declaration and test report for the exact model, then check the document with the issuing laboratory before sampling or a purchase order.',
        ],
      },
      {
        heading: 'What you receive',
        bullets: [
          'A comparable supplier shortlist with open questions clearly marked.',
          'A specification and evidence matrix rather than a collection of screenshots.',
          'Certificate and test-report checks at the level available during the project.',
          'Sampling recommendations and explicit stop/go conditions.',
          'Optional coordination of factory evidence or third-party inspection.',
        ],
        note: 'Client and supplier identities, commercial terms, source links, and internal documents remain confidential.',
      },
      {
        heading: 'Boundaries that matter',
        paragraphs: [
          'Verification reduces uncertainty; it does not remove it. A registration check does not prove product quality, a certificate for one model does not cover another, and an approved sample does not guarantee every later batch. The importer remains responsible for destination-market approval, customs classification, and legal compliance unless a qualified specialist is separately appointed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Lumenix physically inspect every factory?',
        answer: 'No. The work can include desktop screening, document matching, supplier video evidence, factory visits, or independent inspection. The agreed scope states which level applies to your project.',
      },
      {
        question: 'Can you reject a supplier with a certificate?',
        answer: 'Yes. A certificate may belong to another legal entity, cover different models, use another standard, or be unsuitable for your destination. It must match the product being purchased before it supports a compliance claim.',
      },
      {
        question: 'Does verification include product testing?',
        answer: 'Document review and inspection coordination can be included by agreement. Laboratory testing is a separate third-party service and is only arranged when the product and destination require it.',
      },
      {
        question: 'Will I see the unresolved risks?',
        answer: 'Yes. Missing evidence and conflicting information are recorded as open items rather than filled with assumptions. You can see what is known, what is not, and what should happen next.',
      },
    ],
    related: {
      href: '/case-studies/ppe-certificate-check/',
      label: 'READ THE EVIDENCE',
      title: 'Seven PPE candidates: why one certificate still was not enough',
    },
  },
  {
    path: '/weekly-replenishment-china/',
    title: 'China Replenishment & Reorder Management | Lumenix',
    description: 'Repeat-order and weekly replenishment coordination in China: SKU controls, MOQ checks, production follow-up, QC, freight handoff and exception reporting.',
    eyebrow: 'SERVICE / REPLENISHMENT',
    h1: 'A reorder system. Not a repeated scramble.',
    answer: 'Lumenix coordinates recurring orders from Chinese suppliers by carrying the approved specification, SKU variants, price tiers, MOQ rules, production status, QC requirements, and freight handoff into every reorder. The aim is a repeatable operating cadence with exceptions surfaced early, not a new sourcing exercise each time stock runs low.',
    kind: 'service',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'What stays consistent between orders',
        paragraphs: [
          'A fast reorder is only useful when it repeats the right product. Lumenix keeps the commercial and product decisions visible so a lower price, a changed listing, or a supplier substitution does not silently change what arrives.',
        ],
        table: {
          headers: ['Control', 'What is rechecked', 'Why it matters'],
          rows: [
            ['Specification', 'Approved product, material, dimensions, style, packaging, and branding', 'Prevents a familiar listing from hiding a changed product'],
            ['SKU and variant', 'Model, size, colour, mount, compatibility, and quantity per line', 'Reduces wrong-variant and short-shipment errors'],
            ['Commercial rules', 'Price tier, MOQ pooling, payment route, and domestic freight', 'Makes the total order cost comparable'],
            ['Production and QC', 'Lead time, status, sample reference, and inspection requirement', 'Surfaces delays and quality exceptions before dispatch'],
            ['Handoff', 'Consolidation, 3PL or port details, documents, and delivery confirmation', 'Keeps the order connected to the next operational step'],
          ],
        },
      },
      {
        heading: 'The replenishment cycle',
        table: {
          headers: ['Stage', 'Action', 'Output'],
          rows: [
            ['01 / TRIGGER', 'Confirm the required SKUs, quantities, destination, and needed-by date', 'A reorder brief with no assumed variants'],
            ['02 / VALIDATE', 'Recheck availability, specification, price tier, MOQ, and supplier instructions', 'A validated order sheet and exception list'],
            ['03 / PLACE', 'Confirm the purchase order and production or stock-picking timeline', 'An agreed order and milestone record'],
            ['04 / FOLLOW', 'Chase production, resolve substitutions, and coordinate the agreed QC gate', 'Status updates and documented decisions'],
            ['05 / HANDOFF', 'Coordinate domestic freight, consolidation, port or 3PL receiving', 'A traceable shipment handoff'],
          ],
        },
      },
      {
        heading: 'Lessons from a multi-variant accessory reorder',
        paragraphs: [
          'An anonymised camera-accessory project required different mounts, dimensions, product styles, and branding rules across one reorder. The checks included whether MOQs applied per variant or across the order, whether quantity tiers pooled, and whether a lower-priced alternative met the same specification.',
          'The important lesson is operational: price comparison comes after variant compatibility and specification matching. A supplier switch can make commercial sense, but only when every line is revalidated rather than copied from the previous basket.',
        ],
      },
      {
        heading: 'What you receive each cycle',
        bullets: [
          'A line-by-line order sheet with quantities and open decisions.',
          'A record of substitutions, specification changes, and approvals.',
          'Production or stock-picking updates at agreed milestones.',
          'QC coordination when included in the project scope.',
          'A domestic freight and receiving handoff with the relevant documents.',
        ],
        note: 'Order frequency depends on your demand and the supplier’s stock or production cycle. “Weekly replenishment” describes the operating cadence, not a guaranteed factory lead time.',
      },
    ],
    faqs: [
      {
        question: 'Can you manage orders with many variants?',
        answer: 'Yes. Variant-level quantities, compatibility, branding, MOQ rules, and price tiers can be checked line by line. Complex orders are validated before placement rather than treated as one repeated product.',
      },
      {
        question: 'Does every reorder need a new sample?',
        answer: 'Not necessarily. The approved reference and change history determine whether another sample is needed. A material, supplier, construction, packaging, or specification change may justify a new approval gate.',
      },
      {
        question: 'Can replenishment include FBA or a 3PL handoff?',
        answer: 'Yes. Domestic freight and receiving requirements can be coordinated for a 3PL, port, or FBA-prep route. International freight, duties, fulfilment, and inspections are separate pass-through costs unless agreed otherwise.',
      },
      {
        question: 'What happens when a supplier changes a product?',
        answer: 'The change is recorded as an exception. Lumenix confirms the difference and obtains your decision before the order proceeds; an alternative is not silently treated as equivalent.',
      },
    ],
    related: {
      href: '/guides/multi-sku-reorder-management/',
      label: 'READ THE CHECKLIST',
      title: 'How to prevent variant, MOQ and branding errors in multi-SKU reorders',
    },
  },
  {
    path: '/china-sourcing-agent-cost/',
    title: 'China Sourcing Agent Cost & Fee Guide | Lumenix',
    description: 'Understand China sourcing agent fees: commission bases, minimum charges, deposits, samples, inspections, freight, duties, FX and total landed-cost comparisons.',
    eyebrow: 'BUYER GUIDE / COST',
    h1: 'Compare the whole cost. Not just the commission.',
    answer: 'A China sourcing agent can charge a commission, a fixed project fee, a retainer, or a combination. To compare offers properly, separate the service fee from product cost, domestic and international freight, samples, inspections, fulfilment, duties, payment charges, and FX. Lumenix negotiates its commission case by case and confirms it in writing before work begins.',
    kind: 'article',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'The cost lines to put side by side',
        paragraphs: ['Two proposals with the same headline commission can produce different totals. Use one scope and one destination when comparing them.'],
        table: {
          headers: ['Cost line', 'Question to ask', 'Lumenix approach'],
          rows: [
            ['Commission', 'What value is the percentage calculated on?', 'Negotiated case by case; based on supplier ex-factory price plus domestic China freight to the 3PL or port'],
            ['Minimum fee', 'Is there a minimum charge for a small order?', 'RMB 500 commission per purchase order'],
            ['Commitment deposit', 'When is it required, and what does it pay for?', 'Amount confirmed in the proposal; non-refundable and held as prepaid commission credit, never applied to goods or freight'],
            ['Samples', 'Are product and courier costs separated?', 'Passed through at cost'],
            ['Inspection and testing', 'Who defines the checklist, and which third party performs it?', 'Arranged at cost when included in the scope'],
            ['Freight and fulfilment', 'Which legs, receiving work, and destination services are included?', 'Passed through at cost with supporting paperwork'],
            ['Customs and duties', 'Who is importer of record, and what is excluded?', 'Not included in commission; destination charges pass through'],
            ['Payment and FX', 'Which rate, card fee, bank charge, or conversion adjustment applies?', 'The available payment route and applicable charges are confirmed before settlement'],
          ],
        },
      },
      {
        heading: 'A simple comparison formula',
        paragraphs: [
          'For each proposal, calculate: product cost + domestic China freight + sourcing fee + samples + inspection or testing + international freight + fulfilment + payment/FX charges + customs and duties. Keep quantity, product specification, destination, and delivery terms identical across the comparison.',
          'If you only compare the agent’s percentage, you may miss a higher factory quote, an excluded inspection, an unfavourable exchange rate, or a freight route that does not include the receiving work you need.',
        ],
        note: 'Landed-cost calculations depend on the product, HS classification, destination, and current charges. Lumenix does not treat an illustrative formula as a customs or tax quotation.',
      },
      {
        heading: 'When a fixed fee or retainer may make more sense',
        bullets: [
          'A fixed scope can suit supplier verification, a one-off sourcing brief, or a defined comparison exercise.',
          'A retainer can suit ongoing coordination where the work is not proportional to order value.',
          'A commission can suit purchase-order-based sourcing where the base and minimum are clearly defined.',
          'A hybrid can suit implementation work followed by recurring order management.',
        ],
        paragraphs: ['The useful question is not which model sounds cheapest. It is which model makes the scope, incentives, exclusions, and total expected cost clearest for your order pattern.'],
      },
      {
        heading: 'Questions to ask any sourcing agent',
        bullets: [
          'Will I see the original supplier quotation and your fee separately?',
          'Do you receive money or another benefit from the supplier?',
          'What exactly triggers your commission or project fee?',
          'Which checks are included, and which are third-party costs?',
          'Who owns the supplier relationship, specifications, and approval records?',
          'How are substitutions, failed inspections, delays, and scope changes handled?',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the Lumenix commission rate?',
        answer: 'It is negotiated case by case and agreed in writing before work starts. The base is the supplier ex-factory price plus domestic China freight to the 3PL or port, with a minimum commission of RMB 500 per purchase order.',
      },
      {
        question: 'How does the commitment deposit work?',
        answer: 'The amount is confirmed in your proposal. It is non-refundable, held as prepaid commission credit, and offset against commissions until exhausted. It is not used for goods or freight.',
      },
      {
        question: 'Are inspection and international freight included in commission?',
        answer: 'No. Samples, inspections, international freight, fulfilment, customs, and duties are separate and pass through at cost unless a different written scope applies.',
      },
      {
        question: 'Is the lowest commission usually the cheapest option?',
        answer: 'Not by itself. Compare the complete product, service, payment, freight, and destination cost under the same scope. A low headline fee can hide exclusions or another commercial margin.',
      },
    ],
    related: {
      href: '/#brief',
      label: 'BUILD A SOURCING BRIEF',
      title: 'Tell us the product, quantity, destination and deadline before comparing a quote',
    },
  },
  {
    path: '/case-studies/ppe-certificate-check/',
    title: 'PPE Certificate Verification Case Study | Lumenix',
    description: 'An anonymised screening of seven PPE candidates: how certificate applicant and model mismatches stopped unsupported EU compliance claims.',
    eyebrow: 'ANONYMISED CASE STUDY / PPE',
    h1: 'Seven PPE candidates. One certificate. Two mismatches.',
    answer: 'During a safety-footwear and workwear sourcing screen, Lumenix checked seven candidate products for visible certification evidence. Six showed no certificate document. The only displayed certificate named a different applicant and covered different models, so no candidate was accepted as certification-verified at that gate.',
    kind: 'article',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'The brief',
        paragraphs: [
          'The sourcing exercise covered high-cut safety boots, low-cut safety shoes, high-visibility coveralls, and high-visibility jackets. The screening needed to distinguish a genuine product-specific compliance trail from a standards reference in a listing title.',
          'The target checks were EN ISO 20345 for safety footwear and EN ISO 20471 for high-visibility clothing, with EN 11612 or EN 11611 also relevant where flame-resistant claims were made.',
        ],
        note: 'Client, supplier, product-listing, location, and commercial details are withheld. This case study reports the screening method and aggregated findings only.',
      },
      {
        heading: 'The screening method',
        bullets: [
          'Record the exact candidate product and model being considered.',
          'Look for an actual certificate or test document, not only a standard named in marketing copy.',
          'Transcribe the certificate name, number, issuing laboratory, applicant, standard, and covered models.',
          'Compare the applicant and model coverage with the party and product being quoted.',
          'Stop the compliance claim where evidence is missing or inconsistent.',
        ],
      },
      {
        heading: 'What the evidence showed',
        table: {
          headers: ['Finding', 'Result', 'Decision'],
          rows: [
            ['Candidate products checked', '7', 'All retained for evidence review, not approved for compliance'],
            ['Candidates with a certificate document visible', '1', 'Document examined rather than accepted at face value'],
            ['Candidates with no certificate document visible', '6', 'Recorded as “no certificate shown”, including title-only claims'],
            ['Applicant mismatch on the displayed certificate', 'Yes', 'The named legal applicant differed from the seller'],
            ['Model-coverage mismatch', 'Yes', 'The certified models differed from the models being sold'],
            ['Candidates accepted as certification-verified at this gate', '0', 'Exact-model declaration and test evidence required before proceeding'],
          ],
        },
      },
      {
        heading: 'Why the mismatch matters',
        paragraphs: [
          'A certificate is evidence for a defined applicant, product, standard, and scope. It cannot automatically be transferred to a different seller or a different model. Matching those fields is a basic gate before the document can support a product-specific compliance statement.',
          'The next step in this project was to request the EU Declaration of Conformity and test report for the exact model, identify the testing laboratory, and verify the document with the issuer before paying for samples or placing a purchase order.',
        ],
        note: 'This was a desktop evidence screen, not laboratory authentication or a legal conformity assessment. It demonstrates why unsupported claims were stopped; it does not certify or reject the products themselves.',
      },
      {
        heading: 'The reusable buyer checklist',
        bullets: [
          'Exact manufacturer and seller legal names.',
          'Exact product family and orderable model numbers.',
          'Applicable standard and destination-market requirement.',
          'Declaration of Conformity and complete test report.',
          'Certificate number, issuing body, issue date, and current status.',
          'A direct verification route with the issuing laboratory.',
          'A sampling and inspection decision based on the remaining risk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does “CE” in a product title prove certification?',
        answer: 'No. A title claim is not the same as a valid product-specific declaration and supporting test evidence. The exact legal entity, model, standard, and document scope still need to match.',
      },
      {
        question: 'Were the seven suppliers declared fraudulent?',
        answer: 'No. The screen found missing or mismatched evidence, not proof of fraud. Candidates were not accepted as certification-verified until the exact documents could be checked.',
      },
      {
        question: 'What would change the screening result?',
        answer: 'A valid declaration and test report for the exact model, consistent applicant details, confirmation with the issuing body, and any further product or destination review required for the purchase.',
      },
    ],
    related: {
      href: '/supplier-verification-china/',
      label: 'SEE THE SERVICE',
      title: 'Supplier verification with the evidence level and limitations stated',
    },
  },
  {
    path: '/guides/clothing-supplier-comparison/',
    title: 'How to Compare Chinese Clothing Suppliers | Lumenix',
    description: 'Compare Chinese clothing suppliers using equivalent specifications, MOQs, tier pricing, sizing, materials, packaging weights, lead times and sample gates.',
    eyebrow: 'BUYER GUIDE / APPAREL',
    h1: 'Nine clothing candidates. One comparable brief.',
    answer: 'To compare Chinese clothing suppliers properly, send the same written specification to every candidate and normalise their answers by material, construction, colour and size MOQ, quantity tier, measurements, packaging, lead time, and sample conditions. Lumenix used this approach in an anonymised nine-candidate apparel comparison before recommending sampling priorities.',
    kind: 'article',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'Start with equivalence, not the cheapest listing',
        paragraphs: [
          'Two garments can look similar in a photograph and still differ in fabric weight, composition, measurements, construction, colour range, packaging, and minimum order rules. A quotation is only comparable when those differences are visible.',
          'Reference photographs can explain the target, but the written specification governs. Record where a candidate matches, differs, or has not answered.',
        ],
      },
      {
        heading: 'The comparison matrix',
        table: {
          headers: ['Field', 'What to record', 'Common comparison error'],
          rows: [
            ['Material', 'Composition, fabric weight, finish, stretch, lining, and care instructions', 'Comparing a fabric name without weight or construction'],
            ['Measurements', 'Size range, garment dimensions, tolerance, and fit notes', 'Assuming the same letter size means the same measurements'],
            ['Colourways', 'Available colours and MOQ per colour or size', 'Treating total order quantity as automatically poolable'],
            ['Pricing', 'Quantity tier, sample price, exclusions, and validity', 'Comparing different quantities or incomplete specifications'],
            ['Construction', 'Seams, closures, prints, embroidery, labels, and packaging', 'Assuming a visually similar item is equivalent'],
            ['Logistics', 'Package weight, carton information, domestic freight, and lead time', 'Comparing ex-factory prices without delivery implications'],
            ['Evidence', 'Supplier answers, unresolved contradictions, and missing information', 'Filling gaps with assumptions'],
          ],
        },
      },
      {
        heading: 'What the nine-candidate exercise produced',
        paragraphs: [
          'The anonymised apparel project organised nine wholesale candidates into a single sourcing record. Product photos, listed prices and conditions, MOQs, materials, package weights, colour galleries, size charts, care notes, fit caveats, and sampling recommendations were compared side by side.',
          'The value was not simply having nine options. It was being able to see where a lower price came with a different fabric, an uncertain measurement, a restrictive colour MOQ, or an unanswered fulfilment question.',
        ],
        note: 'Supplier names, source links, client details, and commercially sensitive prices are not published.',
      },
      {
        heading: 'Set the sample gate before ordering',
        bullets: [
          'Write the measurements and tolerances the sample must meet.',
          'Confirm the exact fabric, colour, size, construction, labels, and packaging being sampled.',
          'Record which details still require supplier confirmation.',
          'Photograph and measure the received sample against the same matrix.',
          'Approve a reference sample before bulk production and keep later changes written.',
        ],
      },
      {
        heading: 'Questions worth sending every candidate',
        bullets: [
          'Is your MOQ per style, colour, size, or pooled across the order?',
          'What changes at each quantity tier, and what exactly is excluded?',
          'Can you provide garment measurements rather than only body-size labels?',
          'What are the fabric composition and fabric weight for this exact item?',
          'What are the sample and bulk lead times, including packaging?',
          'Which details in our specification cannot you meet?',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many clothing suppliers should I compare?',
        answer: 'There is no universal number. The goal is a useful range of genuinely comparable options. Nine candidates can provide depth, but only if each answer is normalised against the same specification.',
      },
      {
        question: 'Should I choose the lowest quoted unit price?',
        answer: 'Only after confirming equivalent materials, measurements, construction, MOQs, packaging, freight, and quality requirements. A lower quote can represent a different product rather than a better offer.',
      },
      {
        question: 'Does a good sample remove production risk?',
        answer: 'No. A sample establishes the approval reference. Bulk production still needs a written specification, change control, and an appropriate inspection plan.',
      },
    ],
    related: {
      href: '/supplier-verification-china/',
      label: 'VERIFY A SUPPLIER',
      title: 'Add registration, document, capability and inspection checks to the comparison',
    },
  },
  {
    path: '/guides/multi-sku-reorder-management/',
    title: 'Multi-SKU Reorder Management from China | Lumenix',
    description: 'Prevent variant, MOQ, price-tier, branding, substitution and freight errors when managing multi-SKU replenishment orders from Chinese suppliers.',
    eyebrow: 'OPERATIONS GUIDE / REORDERS',
    h1: 'The reorder is easy. Getting every variant right is not.',
    answer: 'A reliable multi-SKU reorder revalidates every line against the approved product, variant, quantity, branding rule, MOQ logic, quantity tier, and delivery route. Do not copy the previous basket and assume the listing, supplier, or pooled pricing rules remain unchanged.',
    kind: 'article',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'Six checks that prevent avoidable reorder errors',
        table: {
          headers: ['Check', 'Question', 'Action before ordering'],
          rows: [
            ['Variant compatibility', 'Does this exact mount, size, model, colour, or style match the approved product?', 'Confirm every variant against the SKU record, not only the listing title'],
            ['MOQ logic', 'Is the minimum per variant, per listing, or pooled across the order?', 'Test and record the actual rule before fixing quantities'],
            ['Quantity tiers', 'Does the discount apply per line or across combined variants?', 'Recalculate the total after the real quantities are entered'],
            ['Branding and style', 'Is the item branded or unbranded, and is the construction exactly right?', 'Approve the visible branding and product style explicitly'],
            ['Substitution', 'Has the supplier or listing changed since the previous order?', 'Treat any alternative as a new comparison, not an automatic equivalent'],
            ['Freight and receiving', 'Does domestic freight or the delivery city change the best route?', 'Compare goods plus freight to the actual receiving point'],
          ],
        },
      },
      {
        heading: 'A lesson from an accessory reorder',
        paragraphs: [
          'In an anonymised camera-accessory reorder, the order included different mounts, sizes, eyecups, caps, and branding requirements. MOQ and price-tier questions changed the basket, while branding and construction requirements ruled out some apparent alternatives.',
          'The final route was not a simple copy of the first supplier basket. Each line needed to survive compatibility, branding, MOQ, pricing, and freight checks. That is the operating discipline a recurring order system should preserve.',
        ],
      },
      {
        heading: 'The order sheet should expose exceptions',
        bullets: [
          'Mark any quantity below the supplier’s stated MOQ instead of hiding it in the total.',
          'Record inferred or unconfirmed prices as unconfirmed until checkout or written supplier confirmation.',
          'Separate product substitutions from price changes so the buyer can approve both deliberately.',
          'Show goods, domestic freight, and receiving destination together.',
          'Keep the final approved variant and quantity record for the next reorder.',
        ],
      },
      {
        heading: 'When to bring back the sample gate',
        paragraphs: [
          'A repeat order does not automatically need another sample. It does need a new approval when the supplier, material, construction, compatibility, branding, packaging, or another product-defining detail changes. The decision should be based on the change, not on how familiar the listing looks.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can MOQs be pooled across product variants?',
        answer: 'Sometimes, but not universally. Confirm whether the supplier applies the minimum per variant, per listing, or across the combined order before setting quantities.',
      },
      {
        question: 'Why can a repeat order be more expensive than expected?',
        answer: 'Common causes include a changed price tier, a variant-specific MOQ, a different product option, domestic freight, a supplier switch, or a substitution that does not match the previous specification.',
      },
      {
        question: 'What is the most useful reorder record?',
        answer: 'A line-level sheet with the approved variant, quantity, branding, specification reference, price rule, supplier confirmation, exceptions, and receiving route. It should show decisions, not just totals.',
      },
    ],
    related: {
      href: '/weekly-replenishment-china/',
      label: 'SEE THE SERVICE',
      title: 'Turn the checklist into a managed recurring replenishment cycle',
    },
  },
  {
    path: '/about/',
    title: 'Bartosz Pawlak & Lumenix Global Sourcing | About',
    description: 'Meet Bartosz Pawlak, founder of Lumenix Global Sourcing Limited, a Hong Kong-registered sourcing agency working with suppliers across mainland China.',
    eyebrow: 'ABOUT / ONE ACCOUNTABLE PERSON',
    h1: 'The person you brief is the person who follows the order.',
    answer: 'Lumenix Global Sourcing Limited is a Hong Kong-registered sourcing agency led by Director and CEO Bartosz Pawlak. The company supports ecommerce brands, creators, agencies, and wholesale buyers with supplier discovery, verification, negotiation, samples, production coordination, replenishment, and logistics handoffs across mainland China.',
    kind: 'about',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'A one-person agency with defined responsibility',
        paragraphs: [
          'There is no sales handoff. You brief Bartek directly, and he coordinates the supplier questions, comparisons, order records, exceptions, and next steps. Third-party inspectors, freight providers, and fulfilment partners are used where the scope requires them, with their roles separated from the sourcing work.',
        ],
      },
        {
          heading: 'Company details',
          table: {
            headers: ['Item', 'Details'],
            rows: [
              ['Legal entity', 'Lumenix Global Sourcing Limited'],
              ['Business registration', 'Hong Kong SAR · BR 80645634'],
              ['Director & CEO', 'Bartosz Pawlak (“Bartek”)'],
              ['Registered address', 'RM03, 24/F, Ho King Comm Ctr, 2-16 Fayuen St, Mong Kok, Hong Kong'],
              ['Supplier network', 'Mainland China'],
              ['Client focus', 'US and European ecommerce brands, creators, agencies and wholesale buyers'],
              ['Tax wording', 'No VAT applicable (Hong Kong)'],
            ],
          },
        },
      {
        heading: 'Operating principles',
        bullets: [
          'Write down what is verified, what is assumed, and what remains open.',
          'Compare equivalent specifications before comparing prices.',
          'State commission and pass-through costs separately.',
          'Record substitutions and obtain approval rather than silently accepting them.',
          'Keep client and supplier identities confidential in public case studies.',
        ],
      },
      {
        heading: 'Clear role boundaries',
        paragraphs: [
          'Lumenix coordinates sourcing and order work; it does not turn a supplier document into a legal compliance guarantee. Destination-market approval, importer-of-record duties, customs classification, and legal or tax advice remain with the client or their appointed specialists. Physical inspection, laboratory testing, freight, and fulfilment are provided by the relevant third parties unless separately agreed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who will I communicate with?',
        answer: 'You communicate directly with Bartosz Pawlak. Specialist third parties may be introduced for inspection, freight, testing, or fulfilment, but the sourcing brief and coordination remain with Lumenix.',
      },
      {
        question: 'Is Lumenix a Hong Kong company?',
        answer: 'Yes. Lumenix Global Sourcing Limited is registered in Hong Kong SAR under BR 80645634 and works with suppliers across mainland China.',
      },
      {
        question: 'What types of products does Lumenix handle?',
        answer: 'Consumer and commercial goods including apparel, camera accessories, safety workwear, outdoor products, custom merchandise, and packaging. Product suitability and destination compliance are assessed per brief.',
      },
    ],
    related: {
      href: '/#brief',
      label: 'CONTACT BARTEK',
      title: 'Send a product, a specification, or a sourcing problem for a direct answer',
    },
  },
  {
    path: '/china-sourcing-for-established-brands/',
    title: 'China Sourcing for Established Brands | Lumenix',
    description: 'China sourcing for established businesses and procurement teams: comparable quotes, supplier verification, repeat orders and after-commission cost control.',
    eyebrow: 'FOR ESTABLISHED BUSINESSES / PROCUREMENT',
    h1: 'Your business is established. Your sourcing should be controlled.',
    answer: 'Lumenix helps established businesses and procurement teams manage Chinese suppliers through comparable quotations, evidence-led verification, order controls, and recurring replenishment. The goal is a lower total landed cost and fewer expensive surprises—not simply a cheaper factory quote.',
    kind: 'service',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'What changes when the business is already working',
        paragraphs: [
          'An established business does not need another supplier directory or a one-off introduction. It needs a repeatable way to protect margin, maintain specifications, control supplier risk, and keep inventory moving without adding another layer of management overhead.',
          'Lumenix works as the China-side coordination layer for brands, agencies, wholesalers, and procurement teams. That can mean reviewing an existing supplier, benchmarking a new quotation, managing a complex reorder, or running the full sourcing and replenishment cycle.',
        ],
      },
      {
        heading: 'How savings can remain after commission',
        paragraphs: [
          'The relevant comparison is not factory price versus factory price plus commission. It is the complete cost of each route: product, domestic and international freight, samples, inspections, fulfilment, duties, payment charges, substitutions, delays, defects, and the internal time spent managing them.',
          'A lower supplier quote can come from comparable factory pricing, MOQ and price-tier checks, supplier negotiation, freight consolidation, or avoiding a costly error. When those benefits exceed the commission, the business can still save money after Lumenix is paid. When they do not, the right answer is to say so before work starts.',
        ],
        note: 'No saving is guaranteed. The result depends on the current supplier, product, order pattern, and actual quote. The calculator lets you test your own scenario rather than relying on a marketing percentage.',
      },
      {
        heading: 'Where the commercial value comes from',
        table: {
          headers: ['Lever', 'What Lumenix does', 'Why it matters'],
          rows: [
            ['Comparable quotations', 'Normalise specification, MOQ, quantity tiers, payment, and lead times', 'Prevents a cheaper-looking but different offer from distorting the decision'],
            ['Supplier verification', 'Check entity, role, capability, certificate applicant, and exact model', 'Reduces the chance of paying for unsupported claims or the wrong product'],
            ['Order controls', 'Validate variants, branding, quantities, substitutions, and approvals', 'Avoids wrong-SKU, branding, and specification errors that create expensive rework'],
            ['Freight coordination', 'Compare domestic routes, consolidation, port and 3PL handoffs', 'Can reduce duplicated handling and make the real delivered cost visible'],
            ['Recurring operations', 'Carry approved specifications and order history into every replenishment cycle', 'Reduces repeated administration and protects consistency as volume grows'],
          ],
        },
      },
      {
        heading: 'Ways to start without changing your whole supply chain',
        bullets: [
          'Quote and landed-cost review: compare an existing quotation with the complete alternative cost.',
          'Supplier verification: check an existing or proposed supplier before the next payment.',
          'Reorder health check: look for variant, MOQ, substitution, approval, and receiving failures.',
          'Ongoing replenishment: move recurring purchase orders into a controlled weekly operating rhythm.',
          'Agency or wholesale backend: use Lumenix as the China-side coordinator for your own client or internal team.',
        ],
      },
      {
        heading: 'What your team receives',
        bullets: [
          'Comparable quotations with unresolved differences and exclusions visible.',
          'Supplier evidence and a clear record of what remains unconfirmed.',
          'Line-level order and approval records with substitutions surfaced.',
          'Production milestones, exception ownership, and next actions.',
          'Freight and receiving handoffs with the relevant documents.',
        ],
        note: 'Your team keeps final product, supplier, destination-compliance, and importer-of-record decisions. Lumenix coordinates the work and makes the trade-offs visible.',
      },
    ],
    faqs: [
      {
        question: 'Can Lumenix work with our existing supplier?',
        answer: 'Yes. The engagement can be limited to a quotation review, supplier verification, a specific reorder problem, or an independent comparison. You do not need to replace your supplier or move the whole supply chain to start.',
      },
      {
        question: 'Can an established business really save money after paying commission?',
        answer: 'It can, when the benefits of comparable factory pricing, negotiation, freight coordination, and avoided errors exceed the commission and other project costs. The only reliable way to judge that is to calculate your actual scenario rather than apply a generic percentage.',
      },
      {
        question: 'Is Lumenix only useful for recurring weekly orders?',
        answer: 'No. One-off verification, quotation benchmarking, sample coordination, and targeted order reviews are also possible. Recurring replenishment is useful when the business wants an ongoing operating cadence rather than repeated one-off projects.',
      },
      {
        question: 'Will we lose control of supplier relationships?',
        answer: 'No. Specifications, approvals, and supplier decisions remain with your team. Lumenix coordinates the evidence and order process, with roles and responsibilities agreed in writing.',
      },
    ],
    related: {
      href: '/after-commission-savings-calculator/',
      label: 'TEST YOUR SCENARIO',
      title: 'Calculate the complete alternative cost after Lumenix commission',
    },
  },
  {
    path: '/sourcing-agent-vs-factory-direct/',
    title: 'Sourcing Agent vs Factory Direct from China | Lumenix',
    description: 'When to buy direct from a Chinese factory and when a sourcing agent can reduce total cost, supplier risk and operational overhead.',
    eyebrow: 'BUYER GUIDE / FACTORY DIRECT VS AGENT',
    h1: 'Factory direct is not always cheaper. It is just a different job.',
    answer: 'Buying direct from a Chinese factory can work well when the specification is stable, the supplier is proven, and your team can manage verification, production, QC, and logistics. A sourcing agent can add value when those controls are missing, orders are complex, or the cost of errors and internal coordination exceeds the agent’s fee.',
    kind: 'article',
    reviewed: '25 December 2026',
    sections: [
      {
        heading: 'When factory direct makes sense',
        bullets: [
          'You already have a proven supplier with consistent product quality and reliable lead times.',
          'Your specification, packaging, compliance documents, and inspection criteria are stable.',
          'Your team can compare landed costs, negotiate in Chinese or manage supplier communication directly.',
          'You can follow production, resolve substitutions, arrange inspection, and coordinate freight and receiving.',
          'The order is simple enough that internal coordination does not create a hidden operational cost.',
        ],
      },
      {
        heading: 'When an agent can be worth the fee',
        bullets: [
          'You need to compare several suppliers or enter a new product category.',
          'You are unsure whether the supplier is a manufacturer, a trader, or the right capability for the product.',
          'The order has many variants, MOQ rules, compliance documents, packaging requirements, or substitutions.',
          'You need supplier verification, samples, production follow-up, QC, and a 3PL or freight handoff.',
          'A failed order, delay, or wrong specification would cost more than the sourcing fee.',
        ],
      },
      {
        heading: 'Compare the complete job, not only the price',
        table: {
          headers: ['Decision area', 'Factory direct', 'With Lumenix'],
          rows: [
            ['Supplier evaluation', 'Your team researches, verifies and compares suppliers', 'Evidence, supplier roles, documents and open risks are organised for you'],
            ['Quotation', 'You normalise MOQ, specifications, tiers, payment and lead times', 'Quotations are compared against the same written brief and complete cost'],
            ['Production', 'You chase milestones, substitutions and approvals', 'Order status, exceptions and next actions are coordinated'],
            ['Quality control', 'You define and arrange samples and inspection', 'Approval gates and third-party inspection can be coordinated'],
            ['Logistics', 'You arrange domestic freight, export, freight and receiving', 'Domestic routes, consolidation, port and 3PL handoffs are coordinated'],
            ['Internal time', 'Your team owns every message, document and exception', 'Your team retains decisions while Lumenix coordinates the operating record'],
          ],
        },
      },
      {
        heading: 'The honest trade-off',
        paragraphs: [
          'An agent is not automatically better. If the supplier is proven and your team already has a controlled process, direct procurement may be the most efficient route. If the comparison is incomplete or the order needs local coordination, the agent’s value can exceed its fee.',
          'The decision should be made with the complete landed cost, the operational work required, and the cost of likely errors—not with a general claim that factories are always cheaper or agents are always safer.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does using a sourcing agent mean losing the factory relationship?',
        answer: 'No. The purpose is to coordinate evidence, specifications, orders, and exceptions while your team retains final supplier and product decisions. The exact relationship and communication responsibilities are agreed in the engagement scope.',
      },
      {
        question: 'Can Lumenix review a factory I already use?',
        answer: 'Yes. A review can be limited to the existing supplier, a quotation, a certificate, a sample, or a recurring order problem without requiring you to change factory.',
      },
      {
        question: 'How do I calculate whether the agent fee is worth it?',
        answer: 'Compare your current total landed cost with the alternative ex-factory cost, domestic and international freight, other project costs, and the commission. Include the operational cost and expected error risk where relevant. The calculator on this site provides the basic formula.',
      },
    ],
    related: {
      href: '/after-commission-savings-calculator/',
      label: 'COMPARE THE NUMBERS',
      title: 'Test whether the alternative route costs more or less after commission',
    },
  },
]

export const pageByPath = Object.fromEntries(pageContents.map((page) => [page.path, page])) as Record<string, PageContent>
