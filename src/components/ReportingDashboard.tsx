import { useState, useEffect, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import {
  TrendUp,
  TrendDown,
  ChartLine,
  Clock,
  CurrencyDollar,
  Warning,
  Download,
  Funnel,
  CalendarBlank,
  MapPin,
} from '@phosphor-icons/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import type { DataSource, PricingRecord, BillingRecord, CostEstimatorInteraction, PatientFinancialProfile } from '@/lib/types'
import {
  calculateMarketplaceTrends,
  calculatePatientCostInsights,
  calculateOperationalMetrics,
  calculateCarrierPerformance,
  calculateProcedurePopularity,
  calculateRegionalComparisons,
  calculateSourceTypeComparison,
  clusterPatientsByRisk,
} from '@/lib/analytics/marketInsights'
import {
  generateMarketplaceSummary,
  generateOperationalSummary,
  generateCarrierSummary,
  generatePatientAffordabilitySummary,
  generatePredictiveAlert,
  generateLocalInsights,
} from '@/lib/analytics/aiSummaries'
import {
  generateMockBillingRecords,
  generateMockCostEstimatorInteractions,
  generateMockPatientProfiles,
} from '@/lib/analytics/mockBillingData'

interface ReportingDashboardProps {
  dataSources: DataSource[]
  pricingRecords: PricingRecord[]
}

export function ReportingDashboard({ dataSources, pricingRecords }: ReportingDashboardProps) {
  const [billingRecords, setBillingRecords] = useKV<BillingRecord[]>('billing-records', [])
  const [interactions, setInteractions] = useKV<CostEstimatorInteraction[]>('cost-estimator-interactions', [])
  const [patientProfiles, setPatientProfiles] = useKV<PatientFinancialProfile[]>('patient-profiles', [])
  const [hasInitialized, setHasInitialized] = useKV<boolean>('reporting-initialized', false)
  
  const [selectedRegion, setSelectedRegion] = useState<string>('all')
  const [selectedProcedure, setSelectedProcedure] = useState<string>('')
  const [dateRange, setDateRange] = useState<string>('12-months')
  const [activeTab, setActiveTab] = useState('overview')
  
  const [marketplaceSummary, setMarketplaceSummary] = useState<string>('')
  const [operationalSummary, setOperationalSummary] = useState<string>('')
  const [carrierSummary, setCarrierSummary] = useState<string>('')
  const [affordabilitySummary, setAffordabilitySummary] = useState<string>('')
  const [predictiveAlerts, setPredictiveAlerts] = useState<string[]>([])
  const [loadingAI, setLoadingAI] = useState(false)

  useEffect(() => {
    if (!hasInitialized || (billingRecords || []).length === 0) {
      setBillingRecords(generateMockBillingRecords(500))
      setInteractions(generateMockCostEstimatorInteractions(300))
      setPatientProfiles(generateMockPatientProfiles(200))
      setHasInitialized(true)
    }
  }, [hasInitialized, billingRecords, setBillingRecords, setInteractions, setPatientProfiles, setHasInitialized])

  const regions = useMemo(() => {
    const regionSet = new Set<string>()
    pricingRecords.forEach(r => r.location && regionSet.add(r.location))
    ;(billingRecords || []).forEach(r => r.region && regionSet.add(r.region))
    return ['all', ...Array.from(regionSet).sort()]
  }, [pricingRecords, billingRecords])

  const filteredPricingRecords = useMemo(() => {
    return pricingRecords.filter(r => {
      if (selectedRegion !== 'all' && r.location !== selectedRegion) return false
      return true
    })
  }, [pricingRecords, selectedRegion])

  const filteredBillingRecords = useMemo(() => {
    return (billingRecords || []).filter(r => {
      if (selectedRegion !== 'all' && r.region !== selectedRegion) return false
      return true
    })
  }, [billingRecords, selectedRegion])

  const marketplaceTrends = useMemo(
    () => calculateMarketplaceTrends(filteredPricingRecords, selectedProcedure, selectedRegion === 'all' ? undefined : selectedRegion),
    [filteredPricingRecords, selectedProcedure, selectedRegion]
  )

  const patientInsights = useMemo(
    () => calculatePatientCostInsights(filteredBillingRecords),
    [filteredBillingRecords]
  )

  const operationalMetrics = useMemo(
    () => calculateOperationalMetrics(filteredBillingRecords),
    [filteredBillingRecords]
  )

  const carrierPerformance = useMemo(
    () => calculateCarrierPerformance(filteredBillingRecords),
    [filteredBillingRecords]
  )

  const procedurePopularity = useMemo(
    () => calculateProcedurePopularity(interactions || []),
    [interactions]
  )

  const regionalComparisons = useMemo(
    () => calculateRegionalComparisons(filteredPricingRecords),
    [filteredPricingRecords]
  )

  const sourceComparison = useMemo(
    () => calculateSourceTypeComparison(filteredPricingRecords, dataSources),
    [filteredPricingRecords, dataSources]
  )

  const patientRiskClusters = useMemo(
    () => clusterPatientsByRisk(patientProfiles || []),
    [patientProfiles]
  )

  const localInsights = useMemo(
    () => generateLocalInsights(marketplaceTrends, operationalMetrics, carrierPerformance),
    [marketplaceTrends, operationalMetrics, carrierPerformance]
  )

  const handleGenerateAISummaries = async () => {
    setLoadingAI(true)
    try {
      const [marketplace, operational, carrier, affordability, alerts] = await Promise.all([
        generateMarketplaceSummary(marketplaceTrends, 5),
        generateOperationalSummary(operationalMetrics),
        generateCarrierSummary(carrierPerformance, 5),
        generatePatientAffordabilitySummary(patientInsights),
        generatePredictiveAlert(
          operationalMetrics.claimDenialRate,
          operationalMetrics.avgDaysToPayment,
          operationalMetrics.leakageRate
        ),
      ])
      
      setMarketplaceSummary(marketplace)
      setOperationalSummary(operational)
      setCarrierSummary(carrier)
      setAffordabilitySummary(affordability)
      setPredictiveAlerts(alerts)
      
      toast.success('AI insights generated successfully')
    } catch (error) {
      toast.error('Failed to generate AI insights')
    } finally {
      setLoadingAI(false)
    }
  }

  const handleExportData = (type: string) => {
    let csvContent = ''
    let filename = ''

    if (type === 'pricing-trends') {
      csvContent = 'Procedure,CPT Code,Region,Average Price,Price Change %,Count\n'
      marketplaceTrends.forEach(t => {
        csvContent += `"${t.procedureName}","${t.cptCode}","${t.region}",${t.averagePrice},${t.percentChange.toFixed(2)},${t.trends[t.trends.length - 1]?.count || 0}\n`
      })
      filename = 'pricing-trends.csv'
    } else if (type === 'billing-summary') {
      csvContent = 'Patient ID,Service Date,Procedure,Provider,Billed,Insurance Paid,Patient Paid,Status\n'
      filteredBillingRecords.forEach(r => {
        csvContent += `"${r.patientId}","${new Date(r.serviceDate).toLocaleDateString()}","${r.procedureName}","${r.providerName}",${r.billedAmount},${r.insurancePayment},${r.patientPayment},"${r.paymentStatus}"\n`
      })
      filename = 'billing-summary.csv'
    } else if (type === 'carrier-performance') {
      csvContent = 'Carrier,Claims,Avg Days to Payment,Denial Rate %,Avg Reimbursement\n'
      carrierPerformance.forEach(c => {
        csvContent += `"${c.carrier}",${c.claimCount},${c.avgDaysToPayment.toFixed(1)},${c.denialRate.toFixed(2)},${c.avgReimbursement.toFixed(2)}\n`
      })
      filename = 'carrier-performance.csv'
    }

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    window.URL.revokeObjectURL(url)
    
    toast.success(`Exported ${filename}`)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Reporting & Insights</h2>
          <p className="text-sm text-muted-foreground">
            Market trends, patient affordability, and operational analytics
          </p>
        </div>
        
        <Button onClick={handleGenerateAISummaries} disabled={loadingAI}>
          <ChartLine size={18} className="mr-2" />
          {loadingAI ? 'Generating...' : 'Generate AI Insights'}
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-muted-foreground" />
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="All Regions" />
            </SelectTrigger>
            <SelectContent>
              {regions.map(region => (
                <SelectItem key={region} value={region}>
                  {region === 'all' ? 'All Regions' : region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <CalendarBlank size={18} className="text-muted-foreground" />
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3-months">Last 3 Months</SelectItem>
              <SelectItem value="6-months">Last 6 Months</SelectItem>
              <SelectItem value="12-months">Last 12 Months</SelectItem>
              <SelectItem value="24-months">Last 24 Months</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {predictiveAlerts.length > 0 && (
        <div className="flex flex-col gap-2">
          {predictiveAlerts.map((alert, idx) => (
            <Card key={idx} className="border-accent bg-accent/10">
              <CardContent className="flex items-start gap-3 p-4">
                <Warning size={20} className="mt-0.5 text-accent" weight="bold" />
                <p className="text-sm">{alert}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="pricing">Pricing Trends</TabsTrigger>
          <TabsTrigger value="patients">Patient Costs</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
          <TabsTrigger value="behavior">Behavior</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Data Sources</CardTitle>
                <ChartLine size={18} className="text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dataSources.length}</div>
                <p className="text-xs text-muted-foreground">
                  {pricingRecords.length.toLocaleString()} total records
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Avg Claim Cycle</CardTitle>
                <Clock size={18} className="text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{operationalMetrics.avgDaysToPayment.toFixed(0)} days</div>
                <p className="text-xs text-muted-foreground">
                  {operationalMetrics.avgDaysToBill.toFixed(0)} days to bill
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Denial Rate</CardTitle>
                <Warning size={18} className="text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{operationalMetrics.claimDenialRate.toFixed(1)}%</div>
                <p className="text-xs text-muted-foreground">
                  {operationalMetrics.claimDelayRate.toFixed(1)}% delayed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Cash Flow Forecast</CardTitle>
                <CurrencyDollar size={18} className="text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${(operationalMetrics.cashFlowProjection / 1000).toFixed(0)}K</div>
                <p className="text-xs text-muted-foreground">
                  Next quarter projection
                </p>
              </CardContent>
            </Card>
          </div>

          {localInsights.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
                <CardDescription>Data-driven observations from your marketplace</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {localInsights.map((insight, idx) => (
                  <div key={idx} className="flex items-start gap-3 rounded-lg border p-3">
                    {insight.trend === 'up' ? (
                      <TrendUp size={18} className="mt-0.5 text-destructive" weight="bold" />
                    ) : insight.trend === 'down' ? (
                      <TrendDown size={18} className="mt-0.5 text-accent" weight="bold" />
                    ) : (
                      <ChartLine size={18} className="mt-0.5 text-muted-foreground" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {insight.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {(insight.confidence * 100).toFixed(0)}% confidence
                        </span>
                      </div>
                      <p className="mt-1 text-sm">{insight.insight}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {marketplaceSummary && (
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>AI Market Analysis</CardTitle>
                  <CardDescription>Pricing trends and implications</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{marketplaceSummary}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Operational Analysis</CardTitle>
                  <CardDescription>Efficiency and revenue cycle</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{operationalSummary}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="pricing" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Marketplace Pricing Trends</h3>
            <Button variant="outline" size="sm" onClick={() => handleExportData('pricing-trends')}>
              <Download size={16} className="mr-2" />
              Export CSV
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Source Type Comparison</CardTitle>
                <CardDescription>Average pricing by data source type</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {sourceComparison.map((source) => (
                  <div key={source.sourceType} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium capitalize">{source.sourceType.replace('-', ' ')}</span>
                      <span className="tabular-nums">${source.avgPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{source.count} records</span>
                      <span>Range: ${source.priceRange.min.toFixed(0)} - ${source.priceRange.max.toFixed(0)}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Regional Price Variations</CardTitle>
                <CardDescription>Average costs across regions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {regionalComparisons.slice(0, 5).map((region) => (
                  <div key={region.region} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{region.region}</span>
                      <span className="tabular-nums">${region.averagePrice.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{region.procedureCount} procedures</span>
                      <span>Variance: {region.priceVariance.toFixed(0)}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Top Price Changes</CardTitle>
              <CardDescription>Procedures with the most significant price movements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {marketplaceTrends.slice(0, 10).map((trend) => (
                  <div key={`${trend.procedureName}-${trend.region}`} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{trend.procedureName}</div>
                      <div className="text-xs text-muted-foreground">
                        {trend.cptCode && `CPT ${trend.cptCode} • `}{trend.region}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-semibold tabular-nums">${trend.averagePrice.toFixed(2)}</div>
                        <div className={`text-xs tabular-nums flex items-center gap-1 ${trend.percentChange > 0 ? 'text-destructive' : 'text-accent'}`}>
                          {trend.percentChange > 0 ? <TrendUp size={14} /> : <TrendDown size={14} />}
                          {Math.abs(trend.percentChange).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {carrierSummary && (
            <Card>
              <CardHeader>
                <CardTitle>AI Pricing Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{marketplaceSummary}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="patients" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Patient Cost & Affordability</h3>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {patientInsights.map((insight) => (
              <Card key={insight.planType}>
                <CardHeader>
                  <CardTitle className="text-base">{insight.planType} Plans</CardTitle>
                  <CardDescription>{insight.patientCount} patients</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground">Avg Out-of-Pocket</div>
                    <div className="text-2xl font-bold tabular-nums">${insight.averageOutOfPocket.toFixed(2)}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Deductible Met</span>
                      <span className="tabular-nums">{insight.deductibleMetPercentage.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className="h-full bg-primary" 
                        style={{ width: `${insight.deductibleMetPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="pt-2 border-t space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Avg Billed</span>
                      <span className="tabular-nums">${insight.avgBilledAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Avg Paid</span>
                      <span className="tabular-nums">${insight.avgPaidAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Patient Financial Risk Clusters</CardTitle>
                <CardDescription>Risk distribution across patient population</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-destructive" />
                      High Risk
                    </span>
                    <span className="font-medium">{patientRiskClusters.high} patients</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div 
                      className="h-full bg-destructive" 
                      style={{ width: `${(patientRiskClusters.high / ((patientProfiles || []).length || 1)) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-accent" />
                      Medium Risk
                    </span>
                    <span className="font-medium">{patientRiskClusters.medium} patients</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div 
                      className="h-full bg-accent" 
                      style={{ width: `${(patientRiskClusters.medium / ((patientProfiles || []).length || 1)) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      Low Risk
                    </span>
                    <span className="font-medium">{patientRiskClusters.low} patients</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div 
                      className="h-full bg-primary" 
                      style={{ width: `${(patientRiskClusters.low / ((patientProfiles || []).length || 1)) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method Distribution</CardTitle>
                <CardDescription>How patients are paying for care</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { method: 'Insurance', count: filteredBillingRecords.filter(r => r.paymentMethod === 'insurance').length },
                  { method: 'Credit Card', count: filteredBillingRecords.filter(r => r.paymentMethod === 'credit').length },
                  { method: 'HSA/FSA', count: filteredBillingRecords.filter(r => r.paymentMethod === 'hsa').length },
                  { method: 'Self-Pay', count: filteredBillingRecords.filter(r => r.paymentMethod === 'self-pay').length },
                  { method: 'Payment Plan', count: filteredBillingRecords.filter(r => r.paymentMethod === 'payment-plan').length },
                  { method: 'Charity Care', count: filteredBillingRecords.filter(r => r.paymentMethod === 'charity-care').length },
                ].map((item) => (
                  <div key={item.method} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{item.method}</span>
                      <span className="tabular-nums">{item.count} ({((item.count / filteredBillingRecords.length) * 100).toFixed(1)}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className="h-full bg-primary" 
                        style={{ width: `${(item.count / filteredBillingRecords.length) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {affordabilitySummary && (
            <Card>
              <CardHeader>
                <CardTitle>AI Affordability Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{affordabilitySummary}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="operations" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Operational & Financial Metrics</h3>
            <Button variant="outline" size="sm" onClick={() => handleExportData('carrier-performance')}>
              <Download size={16} className="mr-2" />
              Export CSV
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Billing Cycle</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-muted-foreground">Avg Days to Bill</div>
                  <div className="text-3xl font-bold tabular-nums">{operationalMetrics.avgDaysToBill.toFixed(1)}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Avg Days to Payment</div>
                  <div className="text-3xl font-bold tabular-nums">{operationalMetrics.avgDaysToPayment.toFixed(1)}</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Claim Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-muted-foreground">Denial Rate</div>
                  <div className="text-3xl font-bold tabular-nums">{operationalMetrics.claimDenialRate.toFixed(1)}%</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Delay Rate</div>
                  <div className="text-3xl font-bold tabular-nums">{operationalMetrics.claimDelayRate.toFixed(1)}%</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Revenue Leakage</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-muted-foreground">Out-of-Network Rate</div>
                  <div className="text-3xl font-bold tabular-nums">{operationalMetrics.leakageRate.toFixed(1)}%</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Quarterly Forecast</div>
                  <div className="text-2xl font-bold tabular-nums">${(operationalMetrics.cashFlowProjection / 1000).toFixed(0)}K</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Carrier Performance Analysis</CardTitle>
              <CardDescription>Reimbursement speed and denial rates by insurance carrier</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {carrierPerformance.map((carrier) => (
                  <div key={carrier.carrier} className="rounded-lg border p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{carrier.carrier}</div>
                      <Badge variant="outline">{carrier.claimCount} claims</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-xs text-muted-foreground">Avg Days to Pay</div>
                        <div className="font-semibold tabular-nums">{carrier.avgDaysToPayment.toFixed(1)}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Denial Rate</div>
                        <div className={`font-semibold tabular-nums ${carrier.denialRate > 15 ? 'text-destructive' : ''}`}>
                          {carrier.denialRate.toFixed(1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Avg Reimbursement</div>
                        <div className="font-semibold tabular-nums">${carrier.avgReimbursement.toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {operationalSummary && (
            <Card>
              <CardHeader>
                <CardTitle>AI Operational Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{operationalSummary}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="behavior" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Patient Behavior Analytics</h3>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Most-Searched Procedures</CardTitle>
              <CardDescription>Cost estimator engagement and conversion</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {procedurePopularity.slice(0, 15).map((proc, idx) => (
                  <div key={`${proc.procedureName}-${idx}`} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{proc.procedureName}</div>
                      {proc.cptCode && (
                        <div className="text-xs text-muted-foreground">CPT {proc.cptCode}</div>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">Searches</div>
                        <div className="font-semibold tabular-nums">{proc.searchCount}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">Conversion</div>
                        <div className="font-semibold tabular-nums">{proc.conversionRate.toFixed(0)}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Behavior Distribution</CardTitle>
              <CardDescription>Patient payment patterns and risk</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { 
                  status: 'On-Time', 
                  count: (patientProfiles || []).filter(p => p.paymentHistory === 'on-time').length,
                  color: 'bg-primary'
                },
                { 
                  status: 'Delayed', 
                  count: (patientProfiles || []).filter(p => p.paymentHistory === 'delayed').length,
                  color: 'bg-accent'
                },
                { 
                  status: 'Delinquent', 
                  count: (patientProfiles || []).filter(p => p.paymentHistory === 'delinquent').length,
                  color: 'bg-destructive'
                },
              ].map((item) => (
                <div key={item.status} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.status} Payers</span>
                    <span className="font-medium">{item.count} ({((item.count / ((patientProfiles || []).length || 1)) * 100).toFixed(1)}%)</span>
                  </div>
                  <div className="h-3 rounded-full bg-muted overflow-hidden">
                    <div 
                      className={`h-full ${item.color}`}
                      style={{ width: `${(item.count / ((patientProfiles || []).length || 1)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Charity Care Eligibility</CardTitle>
                <CardDescription>Patients who may qualify for financial assistance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold tabular-nums">
                  {(patientProfiles || []).filter(p => p.charityEligible).length}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {(((patientProfiles || []).filter(p => p.charityEligible).length / ((patientProfiles || []).length || 1)) * 100).toFixed(1)}% of patient population
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Plan Utilization</CardTitle>
                <CardDescription>Patients using financing options</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold tabular-nums">
                  {filteredBillingRecords.filter(r => r.paymentMethod === 'payment-plan').length}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {((filteredBillingRecords.filter(r => r.paymentMethod === 'payment-plan').length / (filteredBillingRecords.length || 1)) * 100).toFixed(1)}% of all transactions
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
