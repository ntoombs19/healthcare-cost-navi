import { useState } from 'react'
import { MagnifyingGlass, Sparkle, MapPin, Plus, NavigationArrow, CircleNotch, Check, ShieldCheck } from '@phosphor-icons/react'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { PricingRecord, DataSourceType, PatientLocation, ComparisonItem, HealthPlan, NetworkStatus, PlanType } from '@/lib/types'
import { formatCurrency } from '@/lib/data-parser'
import { calculateDistance, formatDistance } from '@/lib/location-utils'

interface SearchResultsProps {
  records: PricingRecord[]
  isLoading?: boolean
  onSearch: (query: string) => void
  onExplain: (record: PricingRecord) => void
  onAddToComparison: (record: PricingRecord) => void
  onRemoveFromComparison?: (id: string) => void
  comparisonItems?: ComparisonItem[]
  patientLocation: PatientLocation | null
  loadingExplainId?: string | null
  healthPlan?: HealthPlan | null
}

export function SearchResults({
  records,
  isLoading,
  onSearch,
  onExplain,
  onAddToComparison,
  onRemoveFromComparison,
  comparisonItems = [],
  patientLocation,
  loadingExplainId,
  healthPlan,
}: SearchResultsProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sourceFilter, setSourceFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name' | 'distance'>('price-asc')
  const [locationFilter, setLocationFilter] = useState<string>('all')
  const [networkFilter, setNetworkFilter] = useState<string>('all')
  const [carrierFilter, setCarrierFilter] = useState<string>('all')
  const [planTypeFilter, setPlanTypeFilter] = useState<string>('all')
  const [displayLimit, setDisplayLimit] = useState(50)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setDisplayLimit(50)
    onSearch(searchQuery)
  }

  const getSourceColor = (type: string): string => {
    switch (type) {
      case 'employer': return 'bg-blue-500/10 text-blue-700 border-blue-200'
      case 'carrier': return 'bg-green-500/10 text-green-700 border-green-200'
      case 'health-system': return 'bg-purple-500/10 text-purple-700 border-purple-200'
      default: return 'bg-gray-500/10 text-gray-700 border-gray-200'
    }
  }

  const getNetworkBadgeColor = (status: NetworkStatus): string => {
    switch (status) {
      case 'in-network': return 'bg-emerald-500/10 text-emerald-700 border-emerald-200'
      case 'out-of-network': return 'bg-orange-500/10 text-orange-700 border-orange-200'
      default: return 'bg-gray-500/10 text-gray-700 border-gray-200'
    }
  }

  const getSourceLabel = (sourceId: string): DataSourceType => {
    if (sourceId.includes('employer')) return 'employer'
    if (sourceId.includes('carrier')) return 'carrier'
    return 'health-system'
  }

  const uniqueCarriers = Array.from(new Set(records.map(r => r.insuranceCarrier).filter(Boolean))) as string[]
  const uniquePlanTypes = Array.from(new Set(records.map(r => r.planType).filter(Boolean))) as PlanType[]

  const calculateEstimatedCost = (record: PricingRecord): { estimatedCost: number; deductibleApplied: number; coinsuranceApplied: number; copay: number } => {
    if (!healthPlan || !record.negotiatedRate) {
      return { estimatedCost: record.negotiatedRate || record.cashPrice || 0, deductibleApplied: 0, coinsuranceApplied: 0, copay: 0 }
    }

    const procedurePrice = record.negotiatedRate
    const deductibleRemaining = healthPlan.deductible.individual - healthPlan.deductibleMet.individual

    let copay = 0
    if (record.procedureName.toLowerCase().includes('office visit') && healthPlan.copays.primaryCare) {
      copay = healthPlan.copays.primaryCare
    } else if (record.procedureName.toLowerCase().includes('specialist') && healthPlan.copays.specialist) {
      copay = healthPlan.copays.specialist
    } else if (record.procedureName.toLowerCase().includes('urgent care') && healthPlan.copays.urgentCare) {
      copay = healthPlan.copays.urgentCare
    } else if (record.procedureName.toLowerCase().includes('emergency') && healthPlan.copays.emergencyRoom) {
      copay = healthPlan.copays.emergencyRoom
    }

    if (copay > 0) {
      return { estimatedCost: copay, deductibleApplied: 0, coinsuranceApplied: 0, copay }
    }

    let deductibleApplied = 0
    let coinsuranceApplied = 0

    if (deductibleRemaining > 0) {
      deductibleApplied = Math.min(procedurePrice, deductibleRemaining)
      const remainingAfterDeductible = procedurePrice - deductibleApplied
      
      if (remainingAfterDeductible > 0 && healthPlan.coinsurance) {
        coinsuranceApplied = remainingAfterDeductible * (healthPlan.coinsurance / 100)
      }
    } else {
      if (healthPlan.coinsurance) {
        coinsuranceApplied = procedurePrice * (healthPlan.coinsurance / 100)
      }
    }

    const estimatedCost = deductibleApplied + coinsuranceApplied
    return { estimatedCost, deductibleApplied, coinsuranceApplied, copay: 0 }
  }

  const filteredRecords = records
    .map(record => ({
      ...record,
      distance: patientLocation && record.location 
        ? calculateDistance(patientLocation, record.location)
        : undefined
    }))
    .filter(record => {
      if (sourceFilter !== 'all') {
        const sourceType = getSourceLabel(record.sourceId)
        if (sourceType !== sourceFilter) return false
      }
      
      if (locationFilter !== 'all') {
        if (locationFilter === 'telehealth') {
          if (!record.location?.toLowerCase().includes('telehealth') && 
              !record.location?.toLowerCase().includes('virtual') &&
              !record.location?.toLowerCase().includes('online')) {
            return false
          }
        } else if (patientLocation) {
          if (locationFilter === 'same-city' && record.distance !== 0) return false
          if (locationFilter === 'in-state' && (record.distance === undefined || record.distance >= 500)) return false
          if (locationFilter === 'nearby' && (record.distance === undefined || record.distance >= 100)) return false
        }
      }

      if (networkFilter !== 'all') {
        if (networkFilter === 'my-network' && healthPlan) {
          if (record.networkStatus !== 'in-network' || 
              (record.insuranceCarrier && record.insuranceCarrier !== healthPlan.insuranceCarrier)) {
            return false
          }
        } else if (networkFilter === 'in-network' && record.networkStatus !== 'in-network') {
          return false
        } else if (networkFilter === 'out-of-network' && record.networkStatus !== 'out-of-network') {
          return false
        }
      }

      if (carrierFilter !== 'all' && record.insuranceCarrier !== carrierFilter) {
        return false
      }

      if (planTypeFilter !== 'all' && record.planType !== planTypeFilter) {
        return false
      }
      
      return true
    })
    .sort((a, b) => {
      const priceA = a.negotiatedRate || a.cashPrice || 0
      const priceB = b.negotiatedRate || b.cashPrice || 0
      
      if (sortBy === 'price-asc') return priceA - priceB
      if (sortBy === 'price-desc') return priceB - priceA
      if (sortBy === 'distance') {
        if (a.distance === undefined && b.distance === undefined) return 0
        if (a.distance === undefined) return 1
        if (b.distance === undefined) return -1
        return a.distance - b.distance
      }
      return a.providerName.localeCompare(b.providerName)
    })

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <MagnifyingGlass
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search procedures or providers..."
            className="pl-10"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="employer">Employer</SelectItem>
              <SelectItem value="carrier">Carrier</SelectItem>
              <SelectItem value="health-system">Health System</SelectItem>
            </SelectContent>
          </Select>

          <Select value={locationFilter} onValueChange={setLocationFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="telehealth">Telehealth Only</SelectItem>
              {patientLocation && (
                <>
                  <SelectItem value="same-city">Same City</SelectItem>
                  <SelectItem value="in-state">In-State</SelectItem>
                  <SelectItem value="nearby">Nearby (Under 100 mi)</SelectItem>
                </>
              )}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="name">Provider Name</SelectItem>
              {patientLocation && (
                <SelectItem value="distance">Distance: Nearest First</SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Select value={networkFilter} onValueChange={setNetworkFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Network status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Networks</SelectItem>
              {healthPlan && (
                <SelectItem value="my-network">My Insurance Network</SelectItem>
              )}
              <SelectItem value="in-network">In-Network</SelectItem>
              <SelectItem value="out-of-network">Out-of-Network</SelectItem>
            </SelectContent>
          </Select>

          <Select value={carrierFilter} onValueChange={setCarrierFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Insurance carrier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Carriers</SelectItem>
              {healthPlan && (
                <SelectItem value={healthPlan.insuranceCarrier}>
                  {healthPlan.insuranceCarrier} (My Plan)
                </SelectItem>
              )}
              {uniqueCarriers.filter(c => c !== healthPlan?.insuranceCarrier).map(carrier => (
                <SelectItem key={carrier} value={carrier}>
                  {carrier}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={planTypeFilter} onValueChange={setPlanTypeFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Plan type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plan Types</SelectItem>
              {healthPlan?.planType && (
                <SelectItem value={healthPlan.planType}>
                  {healthPlan.planType} (My Plan)
                </SelectItem>
              )}
              {uniquePlanTypes.filter(t => t !== healthPlan?.planType).map(planType => (
                <SelectItem key={planType} value={planType}>
                  {planType}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!isLoading && filteredRecords.length > 0 && (
        <div className="text-sm text-muted-foreground">
          Showing {Math.min(displayLimit, filteredRecords.length)} of {filteredRecords.length} results
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredRecords.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">
            No results found. Try a different search term or import more data.
          </p>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredRecords.slice(0, displayLimit).map((record) => {
            const price = record.negotiatedRate || record.cashPrice
            const sourceType = getSourceLabel(record.sourceId)
            const isInComparison = comparisonItems.some(item => item.id === record.id)
            const costEstimate = healthPlan && record.networkStatus === 'in-network' && record.insuranceCarrier === healthPlan.insuranceCarrier
              ? calculateEstimatedCost(record)
              : null
            
            return (
              <Card
                key={record.id}
                className="hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-lg">
                        {record.procedureName}
                      </CardTitle>
                      <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
                        <span className="font-medium">{record.providerName}</span>
                        {record.location && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <MapPin size={14} />
                              {record.location}
                            </span>
                          </>
                        )}
                        {record.distance !== undefined && patientLocation && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-1 text-accent font-medium">
                              <NavigationArrow size={14} weight="fill" />
                              {formatDistance(record.distance)}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-semibold tabular-nums">
                        {formatCurrency(price)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {record.negotiatedRate ? 'Negotiated' : 'Cash Price'}
                      </div>
                      {costEstimate && (
                        <div className="mt-2 pt-2 border-t">
                          <div className="flex items-center gap-1 text-sm font-medium text-accent">
                            <ShieldCheck size={14} weight="fill" />
                            Est: {formatCurrency(costEstimate.estimatedCost)}
                          </div>
                          <div className="text-xs text-muted-foreground">Your cost</div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge className={getSourceColor(sourceType)}>
                        {sourceType.replace('-', ' ')}
                      </Badge>
                      {record.networkStatus && record.networkStatus !== 'not-applicable' && (
                        <Badge className={getNetworkBadgeColor(record.networkStatus)}>
                          {record.networkStatus === 'in-network' ? 'In-Network' : 'Out-of-Network'}
                        </Badge>
                      )}
                      {(record.location?.toLowerCase().includes('telehealth') || 
                        record.location?.toLowerCase().includes('virtual')) && (
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-200">
                          Telehealth
                        </Badge>
                      )}
                      {record.cptCode && (
                        <Badge variant="outline" className="font-mono text-xs">
                          {record.cptCode}
                        </Badge>
                      )}
                      {record.insurancePlan && (
                        <Badge variant="secondary">
                          {record.insurancePlan}
                        </Badge>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onExplain(record)}
                        disabled={loadingExplainId === record.id}
                      >
                        {loadingExplainId === record.id ? (
                          <CircleNotch size={16} className="mr-1 animate-spin" />
                        ) : (
                          <Sparkle size={16} className="mr-1" />
                        )}
                        Explain
                      </Button>
                      <Button
                        variant={isInComparison ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          if (isInComparison && onRemoveFromComparison) {
                            onRemoveFromComparison(record.id)
                          } else {
                            onAddToComparison(record)
                          }
                        }}
                      >
                        {isInComparison ? (
                          <>
                            <Check size={16} className="mr-1" weight="bold" />
                            Comparing
                          </>
                        ) : (
                          <>
                            <Plus size={16} className="mr-1" />
                            Compare
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  {costEstimate && (costEstimate.deductibleApplied > 0 || costEstimate.coinsuranceApplied > 0) && (
                    <div className="mt-4 pt-4 border-t">
                      <div className="text-xs text-muted-foreground space-y-1">
                        {costEstimate.deductibleApplied > 0 && (
                          <div className="flex justify-between">
                            <span>Deductible:</span>
                            <span className="font-medium">{formatCurrency(costEstimate.deductibleApplied)}</span>
                          </div>
                        )}
                        {costEstimate.coinsuranceApplied > 0 && (
                          <div className="flex justify-between">
                            <span>Coinsurance ({healthPlan?.coinsurance}%):</span>
                            <span className="font-medium">{formatCurrency(costEstimate.coinsuranceApplied)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
          {filteredRecords.length > displayLimit && (
            <div className="flex justify-center mt-4">
              <Button
                variant="outline"
                onClick={() => setDisplayLimit(prev => prev + 50)}
              >
                Load More ({filteredRecords.length - displayLimit} remaining)
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
