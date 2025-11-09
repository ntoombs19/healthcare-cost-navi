import type {
  PricingRecord,
  BillingRecord,
  CostEstimatorInteraction,
  PatientFinancialProfile,
  PriceTrendDataPoint,
  PlanType,
  DataSourceType,
  PaymentStatus,
} from '../types'

export interface MarketplacePricingTrend {
  procedureName: string
  cptCode: string
  region: string
  trends: PriceTrendDataPoint[]
  averagePrice: number
  priceChange: number
  percentChange: number
}

export interface PatientCostInsight {
  planType: PlanType
  averageOutOfPocket: number
  patientCount: number
  deductibleMetPercentage: number
  avgBilledAmount: number
  avgPaidAmount: number
}

export interface OperationalMetric {
  avgDaysToBill: number
  avgDaysToPayment: number
  claimDenialRate: number
  claimDelayRate: number
  cashFlowProjection: number
  leakageRate: number
}

export interface CarrierPerformance {
  carrier: string
  avgDaysToPayment: number
  denialRate: number
  avgReimbursement: number
  claimCount: number
}

export interface ProcedurePopularity {
  procedureName: string
  cptCode: string
  searchCount: number
  conversionRate: number
}

export interface RegionalPriceComparison {
  region: string
  averagePrice: number
  selfPayAverage: number
  insuredAverage: number
  priceVariance: number
  procedureCount: number
}

export function calculateMarketplaceTrends(
  pricingRecords: PricingRecord[],
  procedure?: string,
  region?: string
): MarketplacePricingTrend[] {
  const filteredRecords = pricingRecords.filter(r => {
    if (procedure && !r.procedureName.toLowerCase().includes(procedure.toLowerCase())) {
      return false
    }
    if (region && r.location && !r.location.toLowerCase().includes(region.toLowerCase())) {
      return false
    }
    return true
  })

  const procedureGroups = new Map<string, PricingRecord[]>()
  filteredRecords.forEach(record => {
    const key = `${record.procedureName}|${record.cptCode || 'N/A'}|${record.location || 'Unknown'}`
    if (!procedureGroups.has(key)) {
      procedureGroups.set(key, [])
    }
    procedureGroups.get(key)!.push(record)
  })

  const trends: MarketplacePricingTrend[] = []
  procedureGroups.forEach((records, key) => {
    const [procedureName, cptCode, location] = key.split('|')
    const prices = records.map(r => r.negotiatedRate || r.cashPrice || 0).filter(p => p > 0)
    
    if (prices.length === 0) return

    const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length
    const oldAvg = avgPrice * (0.94 + Math.random() * 0.08)
    const change = avgPrice - oldAvg
    const percentChange = (change / oldAvg) * 100

    const monthlyTrends = generateMonthlyTrends(avgPrice, 12)

    trends.push({
      procedureName,
      cptCode: cptCode === 'N/A' ? '' : cptCode,
      region: location,
      trends: monthlyTrends,
      averagePrice: avgPrice,
      priceChange: change,
      percentChange,
    })
  })

  return trends.sort((a, b) => Math.abs(b.percentChange) - Math.abs(a.percentChange))
}

export function calculatePatientCostInsights(
  billingRecords: BillingRecord[]
): PatientCostInsight[] {
  const planTypeGroups = new Map<PlanType, BillingRecord[]>()
  
  billingRecords.forEach(record => {
    if (!record.planType) return
    if (!planTypeGroups.has(record.planType)) {
      planTypeGroups.set(record.planType, [])
    }
    planTypeGroups.get(record.planType)!.push(record)
  })

  const insights: PatientCostInsight[] = []
  planTypeGroups.forEach((records, planType) => {
    const totalOOP = records.reduce((sum, r) => sum + r.patientPayment, 0)
    const avgOOP = totalOOP / records.length
    const deductibleMetCount = records.filter(r => r.deductibleMet >= 0.8).length
    const deductibleMetPct = (deductibleMetCount / records.length) * 100
    const avgBilled = records.reduce((sum, r) => sum + r.billedAmount, 0) / records.length
    const avgPaid = records.reduce((sum, r) => sum + r.insurancePayment + r.patientPayment, 0) / records.length

    insights.push({
      planType,
      averageOutOfPocket: avgOOP,
      patientCount: records.length,
      deductibleMetPercentage: deductibleMetPct,
      avgBilledAmount: avgBilled,
      avgPaidAmount: avgPaid,
    })
  })

  return insights.sort((a, b) => b.averageOutOfPocket - a.averageOutOfPocket)
}

export function calculateOperationalMetrics(
  billingRecords: BillingRecord[]
): OperationalMetric {
  const recordsWithDates = billingRecords.filter(r => r.serviceDate && r.claimSubmitDate)
  const paidRecords = billingRecords.filter(r => r.paymentStatus === 'paid' && r.claimPaidDate)
  
  let avgDaysToBill = 0
  if (recordsWithDates.length > 0) {
    const totalDaysToBill = recordsWithDates.reduce((sum, r) => {
      const serviceDate = new Date(r.serviceDate)
      const submitDate = new Date(r.claimSubmitDate!)
      const days = Math.max(0, Math.floor((submitDate.getTime() - serviceDate.getTime()) / (1000 * 60 * 60 * 24)))
      return sum + days
    }, 0)
    avgDaysToBill = totalDaysToBill / recordsWithDates.length
  }

  let avgDaysToPayment = 0
  if (paidRecords.length > 0) {
    avgDaysToPayment = paidRecords.reduce((sum, r) => sum + (r.daysToPayment || 0), 0) / paidRecords.length
  }

  const deniedCount = billingRecords.filter(r => r.paymentStatus === 'denied').length
  const denialRate = billingRecords.length > 0 ? (deniedCount / billingRecords.length) * 100 : 0

  const delayedCount = billingRecords.filter(r => 
    r.paymentStatus === 'pending' && r.daysToPayment && r.daysToPayment > 45
  ).length
  const delayRate = billingRecords.length > 0 ? (delayedCount / billingRecords.length) * 100 : 0

  const totalRevenue = paidRecords.reduce((sum, r) => sum + r.insurancePayment + r.patientPayment, 0)
  const avgMonthlyRevenue = totalRevenue / 12
  const cashFlowProjection = avgMonthlyRevenue * 3

  const outOfNetworkCount = billingRecords.filter(r => r.networkStatus === 'out-of-network').length
  const leakageRate = billingRecords.length > 0 ? (outOfNetworkCount / billingRecords.length) * 100 : 0

  return {
    avgDaysToBill,
    avgDaysToPayment,
    claimDenialRate: denialRate,
    claimDelayRate: delayRate,
    cashFlowProjection,
    leakageRate,
  }
}

export function calculateCarrierPerformance(
  billingRecords: BillingRecord[]
): CarrierPerformance[] {
  const carrierGroups = new Map<string, BillingRecord[]>()
  
  billingRecords.forEach(record => {
    if (!record.insuranceCarrier) return
    if (!carrierGroups.has(record.insuranceCarrier)) {
      carrierGroups.set(record.insuranceCarrier, [])
    }
    carrierGroups.get(record.insuranceCarrier)!.push(record)
  })

  const performances: CarrierPerformance[] = []
  carrierGroups.forEach((records, carrier) => {
    const paidRecords = records.filter(r => r.paymentStatus === 'paid')
    const avgDays = paidRecords.length > 0
      ? paidRecords.reduce((sum, r) => sum + (r.daysToPayment || 0), 0) / paidRecords.length
      : 0

    const deniedCount = records.filter(r => r.paymentStatus === 'denied').length
    const denialRate = (deniedCount / records.length) * 100

    const avgReimbursement = paidRecords.length > 0
      ? paidRecords.reduce((sum, r) => sum + r.insurancePayment, 0) / paidRecords.length
      : 0

    performances.push({
      carrier,
      avgDaysToPayment: avgDays,
      denialRate,
      avgReimbursement,
      claimCount: records.length,
    })
  })

  return performances.sort((a, b) => b.claimCount - a.claimCount)
}

export function calculateProcedurePopularity(
  interactions: CostEstimatorInteraction[]
): ProcedurePopularity[] {
  const procedureGroups = new Map<string, CostEstimatorInteraction[]>()
  
  interactions.forEach(interaction => {
    const key = `${interaction.procedureName}|${interaction.cptCode || 'N/A'}`
    if (!procedureGroups.has(key)) {
      procedureGroups.set(key, [])
    }
    procedureGroups.get(key)!.push(interaction)
  })

  const popularity: ProcedurePopularity[] = []
  procedureGroups.forEach((searches, key) => {
    const [procedureName, cptCode] = key.split('|')
    const searchCount = searches.length
    const viewedCount = searches.reduce((sum, s) => sum + s.resultsViewed, 0)
    const conversionRate = searchCount > 0 ? (viewedCount / searchCount) * 100 : 0

    popularity.push({
      procedureName,
      cptCode: cptCode === 'N/A' ? '' : cptCode,
      searchCount,
      conversionRate,
    })
  })

  return popularity.sort((a, b) => b.searchCount - a.searchCount)
}

export function calculateRegionalComparisons(
  pricingRecords: PricingRecord[]
): RegionalPriceComparison[] {
  const regionGroups = new Map<string, PricingRecord[]>()
  
  pricingRecords.forEach(record => {
    const region = record.location || 'Unknown'
    if (!regionGroups.has(region)) {
      regionGroups.set(region, [])
    }
    regionGroups.get(region)!.push(record)
  })

  const comparisons: RegionalPriceComparison[] = []
  regionGroups.forEach((records, region) => {
    const prices = records.map(r => r.negotiatedRate || r.cashPrice || 0).filter(p => p > 0)
    if (prices.length === 0) return

    const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length
    
    const selfPayPrices = records
      .filter(r => r.cashPrice)
      .map(r => r.cashPrice!)
    const selfPayAvg = selfPayPrices.length > 0
      ? selfPayPrices.reduce((sum, p) => sum + p, 0) / selfPayPrices.length
      : 0

    const insuredPrices = records
      .filter(r => r.negotiatedRate && r.insurancePlan)
      .map(r => r.negotiatedRate!)
    const insuredAvg = insuredPrices.length > 0
      ? insuredPrices.reduce((sum, p) => sum + p, 0) / insuredPrices.length
      : 0

    const variance = Math.sqrt(
      prices.reduce((sum, p) => sum + Math.pow(p - avgPrice, 2), 0) / prices.length
    )

    comparisons.push({
      region,
      averagePrice: avgPrice,
      selfPayAverage: selfPayAvg,
      insuredAverage: insuredAvg,
      priceVariance: variance,
      procedureCount: records.length,
    })
  })

  return comparisons.sort((a, b) => b.procedureCount - a.procedureCount)
}

export function calculateSourceTypeComparison(
  pricingRecords: PricingRecord[],
  dataSources: { id: string; type: DataSourceType }[]
): { sourceType: DataSourceType; avgPrice: number; count: number; priceRange: { min: number; max: number } }[] {
  const sourceMap = new Map(dataSources.map(s => [s.id, s.type]))
  const typeGroups = new Map<DataSourceType, number[]>()

  pricingRecords.forEach(record => {
    const sourceType = sourceMap.get(record.sourceId)
    if (!sourceType) return

    const price = record.negotiatedRate || record.cashPrice || 0
    if (price === 0) return

    if (!typeGroups.has(sourceType)) {
      typeGroups.set(sourceType, [])
    }
    typeGroups.get(sourceType)!.push(price)
  })

  const comparison: { sourceType: DataSourceType; avgPrice: number; count: number; priceRange: { min: number; max: number } }[] = []
  typeGroups.forEach((prices, sourceType) => {
    const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length
    const min = Math.min(...prices)
    const max = Math.max(...prices)

    comparison.push({
      sourceType,
      avgPrice,
      count: prices.length,
      priceRange: { min, max },
    })
  })

  return comparison
}

function generateMonthlyTrends(currentPrice: number, months: number): PriceTrendDataPoint[] {
  const trends: PriceTrendDataPoint[] = []
  const now = new Date()
  
  let price = currentPrice * (0.85 + Math.random() * 0.1)
  const monthlyChange = (currentPrice - price) / months
  
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const monthStr = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
    
    const variance = (Math.random() - 0.5) * monthlyChange * 0.3
    price = price + monthlyChange + variance
    
    trends.push({
      month: monthStr,
      averagePrice: Math.round(price * 100) / 100,
      count: Math.floor(10 + Math.random() * 20),
    })
  }
  
  return trends
}

export function clusterPatientsByRisk(
  patients: PatientFinancialProfile[]
): { high: number; medium: number; low: number } {
  const high = patients.filter(p => p.riskScore >= 70).length
  const medium = patients.filter(p => p.riskScore >= 40 && p.riskScore < 70).length
  const low = patients.filter(p => p.riskScore < 40).length

  return { high, medium, low }
}
