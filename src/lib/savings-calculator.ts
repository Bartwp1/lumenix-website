export type SavingsInput = {
  currentTotal: number
  alternativeExFactory: number
  domestic: number
  international: number
  other: number
  rate: number
}

export type SavingsResult = {
  commission: number
  assistedTotal: number
  netDifference: number
  percentage: number
}

function nonNegative(value: number) {
  return Number.isFinite(value) ? Math.max(0, value) : 0
}

export function calculateSavings(input: SavingsInput): SavingsResult {
  const currentTotal = nonNegative(input.currentTotal)
  const alternativeExFactory = nonNegative(input.alternativeExFactory)
  const domestic = nonNegative(input.domestic)
  const international = nonNegative(input.international)
  const other = nonNegative(input.other)
  const rate = nonNegative(input.rate)
  const commission = (alternativeExFactory + domestic) * rate / 100
  const assistedTotal = alternativeExFactory + domestic + international + other + commission
  const netDifference = currentTotal - assistedTotal
  const percentage = currentTotal > 0 ? netDifference / currentTotal * 100 : 0

  return {
    commission,
    assistedTotal,
    netDifference,
    percentage,
  }
}
