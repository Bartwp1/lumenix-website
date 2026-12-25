import assert from 'node:assert/strict'
import { calculateSavings } from '../src/lib/savings-calculator.ts'

const illustrative = calculateSavings({
  currentTotal: 20000,
  alternativeExFactory: 15000,
  domestic: 500,
  international: 2500,
  other: 400,
  rate: 6,
})
assert.equal(illustrative.commission, 930)
assert.equal(illustrative.assistedTotal, 19330)
assert.equal(illustrative.netDifference, 670)
assert.equal(illustrative.percentage, 3.35)

const zeros = calculateSavings({ currentTotal: 0, alternativeExFactory: 0, domestic: 0, international: 0, other: 0, rate: 0 })
assert.deepEqual(zeros, { commission: 0, assistedTotal: 0, netDifference: 0, percentage: 0 })

const additionalCost = calculateSavings({ currentTotal: 1000, alternativeExFactory: 1500, domestic: 100, international: 200, other: 50, rate: 10 })
assert.equal(additionalCost.commission, 160)
assert.equal(additionalCost.assistedTotal, 2010)
assert.equal(additionalCost.netDifference, -1010)
assert.equal(additionalCost.percentage, -101)

const clamped = calculateSavings({ currentTotal: 1000, alternativeExFactory: 500, domestic: 0, international: 0, other: 0, rate: -5 })
assert.equal(clamped.commission, 0)
assert.equal(clamped.assistedTotal, 500)
assert.equal(clamped.netDifference, 500)

console.log('Savings calculator tests passed.')
