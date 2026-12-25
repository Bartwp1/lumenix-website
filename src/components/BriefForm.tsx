import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'

type Brief = {
  product: string
  quantity: string
  destination: string
  deadline: string
  stage: string
  details: string
}

const initialBrief: Brief = {
  product: '',
  quantity: '',
  destination: '',
  deadline: '',
  stage: 'New supplier search',
  details: '',
}

export default function BriefForm() {
  const [brief, setBrief] = useState<Brief>(initialBrief)
  const [errors, setErrors] = useState<Partial<Record<keyof Brief, string>>>({})
  const [summary, setSummary] = useState('')
  const [copied, setCopied] = useState(false)

  const update = (field: keyof Brief, value: string) => {
    setBrief((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof Brief, string>> = {}
    if (!brief.product.trim()) nextErrors.product = 'Tell us what you want to source.'
    if (!brief.quantity.trim()) nextErrors.quantity = 'Add an estimated quantity or order pattern.'
    if (!brief.destination.trim()) nextErrors.destination = 'Add the destination country or receiving location.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const text = [
      'Hello Bartek, I would like to discuss this sourcing brief:',
      '',
      `Product: ${brief.product.trim()}`,
      `Quantity / order pattern: ${brief.quantity.trim()}`,
      `Destination: ${brief.destination.trim()}`,
      `Needed by: ${brief.deadline.trim() || 'Not fixed yet'}`,
      `Stage: ${brief.stage}`,
      `Additional details: ${brief.details.trim() || 'None added yet'}`,
      '',
      'Please let me know what information you need next.',
    ].join('\n')
    setSummary(text)
  }

  const copy = async () => {
    await navigator.clipboard.writeText(summary)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="brief" className="brief-section" aria-labelledby="brief-title">
      <div className="brief-intro">
        <p className="eyebrow">(your sourcing brief)</p>
        <h2 id="brief-title">Give the first conversation some useful detail.</h2>
        <p>Build a brief here, then send it through WhatsApp or email. Nothing is transmitted by this website while you type.</p>
        <div className="brief-expectation">
          <span>(what happens next)</span>
          <p>Bartek reviews the product and order shape, identifies missing information, and tells you the practical next step. No sales handoff.</p>
        </div>
      </div>

      {summary ? (
        <div className="brief-result" aria-live="polite">
          <p className="eyebrow">(your brief is ready)</p>
          <pre>{summary}</pre>
          <div className="brief-result__actions">
            <a className="button button--accent" href={`https://wa.me/8615914302034?text=${encodeURIComponent(summary)}`} target="_blank" rel="noreferrer">
              Send on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="button button--outline" href={`mailto:bartek@lumenixsourcing.com?subject=${encodeURIComponent(`Sourcing brief: ${brief.product}`)}&body=${encodeURIComponent(summary)}`}>
              Send by email <ArrowUpRight aria-hidden="true" />
            </a>
            <button className="button button--outline" type="button" onClick={copy}>
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy brief'}
            </button>
          </div>
          <button className="text-button" type="button" onClick={() => setSummary('')}>Edit this brief</button>
        </div>
      ) : (
        <form className="brief-form" onSubmit={submit} noValidate>
          <div className="form-field form-field--wide">
            <label htmlFor="brief-product">Product or reference <span>(required)</span></label>
            <input id="brief-product" value={brief.product} onChange={(event) => update('product', event.target.value)} placeholder="e.g. safety footwear, apparel, camera accessories" aria-describedby={errors.product ? 'brief-product-error' : undefined} aria-invalid={Boolean(errors.product)} />
            {errors.product && <p className="form-error" id="brief-product-error">{errors.product}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="brief-quantity">Quantity or order pattern <span>(required)</span></label>
            <input id="brief-quantity" value={brief.quantity} onChange={(event) => update('quantity', event.target.value)} placeholder="e.g. 500 units per style" aria-describedby={errors.quantity ? 'brief-quantity-error' : undefined} aria-invalid={Boolean(errors.quantity)} />
            {errors.quantity && <p className="form-error" id="brief-quantity-error">{errors.quantity}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="brief-destination">Destination <span>(required)</span></label>
            <input id="brief-destination" value={brief.destination} onChange={(event) => update('destination', event.target.value)} placeholder="Country, 3PL, port or FBA route" aria-describedby={errors.destination ? 'brief-destination-error' : undefined} aria-invalid={Boolean(errors.destination)} />
            {errors.destination && <p className="form-error" id="brief-destination-error">{errors.destination}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="brief-deadline">Needed by <span>(optional)</span></label>
            <input id="brief-deadline" value={brief.deadline} onChange={(event) => update('deadline', event.target.value)} placeholder="A date or launch window" />
          </div>
          <div className="form-field">
            <label htmlFor="brief-stage">Current stage</label>
            <select id="brief-stage" value={brief.stage} onChange={(event) => update('stage', event.target.value)}>
              <option>New supplier search</option>
              <option>Verify an existing supplier</option>
              <option>Compare quotations</option>
              <option>Sample or product development</option>
              <option>Recurring replenishment</option>
              <option>Logistics or 3PL coordination</option>
            </select>
          </div>
          <div className="form-field form-field--wide">
            <label htmlFor="brief-details">Specification or open questions <span>(optional)</span></label>
            <textarea id="brief-details" rows={4} value={brief.details} onChange={(event) => update('details', event.target.value)} placeholder="Materials, dimensions, compliance needs, packaging, supplier concerns or a link you want to discuss" />
          </div>
          <button className="button button--accent form-submit" type="submit">Build my brief <ArrowUpRight aria-hidden="true" /></button>
          <p className="form-note">No form data is stored or sent until you choose WhatsApp or email.</p>
        </form>
      )}
    </section>
  )
}
