import { useState } from 'react'
import { calculateSavings } from '../lib/savings-calculator'

type CalculatorInputs = {
  currentTotal: number
  alternativeExFactory: number
  domestic: number
  international: number
  other: number
  rate: number
}

const illustrative: CalculatorInputs = {
  currentTotal: 20000,
  alternativeExFactory: 15000,
  domestic: 500,
  international: 2500,
  other: 400,
  rate: 6,
}

const fields: { key: keyof CalculatorInputs; label: string; hint: string; step: number }[] = [
  { key: 'currentTotal', label: 'Current total landed cost', hint: 'What you expect to pay through the current route, in USD', step: 100 },
  { key: 'alternativeExFactory', label: 'Alternative ex-factory cost', hint: 'The proposed supplier’s product price, in USD', step: 100 },
  { key: 'domestic', label: 'Domestic China freight', hint: 'Freight to the 3PL or port, in USD', step: 50 },
  { key: 'international', label: 'International freight & destination costs', hint: 'Freight, fulfilment, customs and duties, in USD', step: 100 },
  { key: 'other', label: 'Other project costs', hint: 'Samples, inspections and other pass-through costs, in USD', step: 50 },
  { key: 'rate', label: 'Commission rate (%)', hint: 'Applied to alternative ex-factory cost + domestic China freight', step: 0.5 },
]

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export default function SavingsCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(illustrative)
  const result = calculateSavings(inputs)
  const isSaving = result.netDifference >= 0

  return (
    <div className="calculator">
      <div className="calculator-inputs">
        <div className="calculator-heading">
          <p className="eyebrow">(illustrative scenario / edit every value)</p>
          <p>Compare the complete alternative route, including commission. Amounts are in US dollars.</p>
        </div>
        {fields.map((field) => (
          <div className="calculator-field" key={field.key}>
            <label htmlFor={`calculator-${field.key}`}>{field.label}</label>
            <div className="calculator-input-wrap">
              {field.key === 'rate' && <span aria-hidden="true">%</span>}
              <input
                id={`calculator-${field.key}`}
                type="number"
                min="0"
                step={field.step}
                value={inputs[field.key]}
                onChange={(event) => setInputs((current) => ({ ...current, [field.key]: Number(event.target.value) }))}
                aria-describedby={`calculator-${field.key}-hint`}
              />
            </div>
            <p id={`calculator-${field.key}-hint`}>{field.hint}</p>
          </div>
        ))}
        <button type="button" className="text-button" onClick={() => setInputs(illustrative)}>Reset to illustrative scenario</button>
      </div>

      <div className="calculator-result" aria-live="polite">
        <p className="eyebrow">(your calculation)</p>
        <div className="calculator-result__rows">
          <div><span>Commission</span><strong>{money.format(result.commission)}</strong></div>
          <div><span>Alternative total after commission</span><strong>{money.format(result.assistedTotal)}</strong></div>
          <div className={isSaving ? 'is-saving' : 'is-cost'}>
            <span>{isSaving ? 'Estimated net savings' : 'Estimated additional cost'}</span>
            <strong>{money.format(Math.abs(result.netDifference))}</strong>
          </div>
          <div><span>Difference vs current total</span><strong>{result.percentage.toFixed(2)}%</strong></div>
        </div>
        <p className="calculator-formula">
          Alternative total = ex-factory + domestic freight + international/destination costs + other costs + commission.
        </p>
        <p className="calculator-note">This is an estimate, not a quotation or a savings guarantee. It does not calculate customs classification, duty rates, FX, defect rates, or internal staff time. Those factors can be reviewed separately.</p>
      </div>
    </div>
  )
}
