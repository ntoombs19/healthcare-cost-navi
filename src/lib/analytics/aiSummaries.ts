import type { MarketplaceInsight } from '../types'
import type {
  MarketplacePricingTrend,
  PatientCostInsight,
  OperationalMetric,
  CarrierPerformance,
} from './marketInsights'

export async function generateMarketplaceSummary(
  trends: MarketplacePricingTrend[],
  topCount: number = 5
): Promise<string> {
  const topTrends = trends.slice(0, topCount)
  
  const prompt = spark.llmPrompt`You are a healthcare financial analyst. Based on the following pricing trends data, generate a concise 2-3 sentence summary highlighting the most significant price changes and their implications for healthcare administrators.

Pricing Trends:
${topTrends.map(t => `- ${t.procedureName} (${t.cptCode}) in ${t.region}: Average price $${t.averagePrice.toFixed(2)}, ${t.percentChange > 0 ? 'increased' : 'decreased'} by ${Math.abs(t.percentChange).toFixed(1)}%`).join('\n')}

Focus on actionable insights for cost management and patient affordability.`

  try {
    const summary = await spark.llm(prompt, 'gpt-4o-mini')
    return summary
  } catch (error) {
    return 'Unable to generate AI summary at this time.'
  }
}

export async function generateOperationalSummary(
  metrics: OperationalMetric
): Promise<string> {
  const prompt = spark.llmPrompt`You are a healthcare operations analyst. Based on the following operational metrics, generate a concise 2-3 sentence summary highlighting key performance indicators and areas for improvement.

Operational Metrics:
- Average Days to Bill: ${metrics.avgDaysToBill.toFixed(1)} days
- Average Days to Payment: ${metrics.avgDaysToPayment.toFixed(1)} days
- Claim Denial Rate: ${metrics.claimDenialRate.toFixed(1)}%
- Claim Delay Rate: ${metrics.claimDelayRate.toFixed(1)}%
- Revenue Leakage (Out-of-Network): ${metrics.leakageRate.toFixed(1)}%
- Projected Cash Flow (Next Quarter): $${metrics.cashFlowProjection.toLocaleString()}

Focus on efficiency improvements and revenue cycle optimization.`

  try {
    const summary = await spark.llm(prompt, 'gpt-4o-mini')
    return summary
  } catch (error) {
    return 'Unable to generate AI summary at this time.'
  }
}

export async function generateCarrierSummary(
  carriers: CarrierPerformance[],
  topCount: number = 5
): Promise<string> {
  const topCarriers = carriers.slice(0, topCount)
  
  const prompt = spark.llmPrompt`You are a healthcare reimbursement analyst. Based on the following insurance carrier performance data, generate a concise 2-3 sentence summary identifying the best and worst performing carriers.

Carrier Performance:
${topCarriers.map(c => `- ${c.carrier}: ${c.claimCount} claims, ${c.avgDaysToPayment.toFixed(1)} days to payment, ${c.denialRate.toFixed(1)}% denial rate, $${c.avgReimbursement.toFixed(2)} avg reimbursement`).join('\n')}

Focus on carrier relationships and contract negotiation opportunities.`

  try {
    const summary = await spark.llm(prompt, 'gpt-4o-mini')
    return summary
  } catch (error) {
    return 'Unable to generate AI summary at this time.'
  }
}

export async function generatePatientAffordabilitySummary(
  insights: PatientCostInsight[]
): Promise<string> {
  const prompt = spark.llmPrompt`You are a healthcare financial counselor. Based on the following patient cost insights by plan type, generate a concise 2-3 sentence summary highlighting affordability concerns and financial assistance opportunities.

Patient Cost Insights:
${insights.map(i => `- ${i.planType}: ${i.patientCount} patients, $${i.averageOutOfPocket.toFixed(2)} avg out-of-pocket, ${i.deductibleMetPercentage.toFixed(1)}% met deductible`).join('\n')}

Focus on patient financial risk and support programs.`

  try {
    const summary = await spark.llm(prompt, 'gpt-4o-mini')
    return summary
  } catch (error) {
    return 'Unable to generate AI summary at this time.'
  }
}

export async function generatePredictiveAlert(
  denialRate: number,
  avgDaysToPayment: number,
  leakageRate: number
): Promise<string[]> {
  const alerts: string[] = []
  
  if (denialRate > 15) {
    const prompt = spark.llmPrompt`Generate a brief predictive alert (1 sentence) for a healthcare administrator about high claim denial rates at ${denialRate.toFixed(1)}%. Suggest a likely cause and preventive action.`
    
    try {
      const alert = await spark.llm(prompt, 'gpt-4o-mini')
      alerts.push(alert)
    } catch (error) {
      alerts.push(`High denial rate detected (${denialRate.toFixed(1)}%). Review prior authorization requirements and coding accuracy.`)
    }
  }
  
  if (avgDaysToPayment > 45) {
    const prompt = spark.llmPrompt`Generate a brief predictive alert (1 sentence) for a healthcare administrator about delayed claim payments averaging ${avgDaysToPayment.toFixed(1)} days. Suggest a likely cause and action.`
    
    try {
      const alert = await spark.llm(prompt, 'gpt-4o-mini')
      alerts.push(alert)
    } catch (error) {
      alerts.push(`Payment delays detected (${avgDaysToPayment.toFixed(1)} days average). Follow up on pending claims and carrier issues.`)
    }
  }
  
  if (leakageRate > 10) {
    const prompt = spark.llmPrompt`Generate a brief predictive alert (1 sentence) for a healthcare administrator about revenue leakage from out-of-network care at ${leakageRate.toFixed(1)}%. Suggest preventive measures.`
    
    try {
      const alert = await spark.llm(prompt, 'gpt-4o-mini')
      alerts.push(alert)
    } catch (error) {
      alerts.push(`Revenue leakage detected (${leakageRate.toFixed(1)}% out-of-network). Enhance network adequacy and patient education.`)
    }
  }
  
  return alerts
}

export function generateLocalInsights(
  trends: MarketplacePricingTrend[],
  metrics: OperationalMetric,
  carriers: CarrierPerformance[]
): MarketplaceInsight[] {
  const insights: MarketplaceInsight[] = []
  
  if (trends.length > 0) {
    const topTrend = trends[0]
    insights.push({
      category: 'Pricing Trends',
      insight: `${topTrend.procedureName} in ${topTrend.region} has ${topTrend.percentChange > 0 ? 'increased' : 'decreased'} by ${Math.abs(topTrend.percentChange).toFixed(1)}% to $${topTrend.averagePrice.toFixed(2)}`,
      trend: topTrend.percentChange > 0 ? 'up' : 'down',
      magnitude: Math.abs(topTrend.percentChange),
      confidence: 0.85,
    })
  }
  
  if (metrics.claimDenialRate > 10) {
    insights.push({
      category: 'Operational Efficiency',
      insight: `Claim denial rate of ${metrics.claimDenialRate.toFixed(1)}% is above industry benchmark (8-10%)`,
      trend: 'up',
      magnitude: metrics.claimDenialRate,
      confidence: 0.9,
    })
  }
  
  if (metrics.avgDaysToPayment > 40) {
    insights.push({
      category: 'Cash Flow',
      insight: `Average payment cycle of ${metrics.avgDaysToPayment.toFixed(1)} days may impact cash flow`,
      trend: 'stable',
      magnitude: metrics.avgDaysToPayment,
      confidence: 0.8,
    })
  }
  
  if (carriers.length > 0) {
    const slowestPayer = [...carriers].sort((a, b) => b.avgDaysToPayment - a.avgDaysToPayment)[0]
    if (slowestPayer.avgDaysToPayment > 50) {
      insights.push({
        category: 'Carrier Performance',
        insight: `${slowestPayer.carrier} has the longest payment cycle at ${slowestPayer.avgDaysToPayment.toFixed(1)} days`,
        trend: 'down',
        magnitude: slowestPayer.avgDaysToPayment,
        confidence: 0.85,
      })
    }
  }
  
  if (metrics.leakageRate > 8) {
    insights.push({
      category: 'Revenue Leakage',
      insight: `${metrics.leakageRate.toFixed(1)}% of patients are receiving out-of-network care`,
      trend: 'up',
      magnitude: metrics.leakageRate,
      confidence: 0.82,
    })
  }
  
  return insights
}
