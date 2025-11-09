import { useState, useCallback, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { MagnifyingGlass, ArrowsLeftRight, ChatCircle, ShieldCheck } from '@phosphor-icons/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { SearchResults } from '@/components/SearchResults'
import { ComparisonView } from '@/components/ComparisonView'
import { LocationInput } from '@/components/LocationInput'
import { ChatFlyout } from '@/components/ChatFlyout'
import { MyPlan } from '@/components/MyPlan'
import type { DataSource, PricingRecord, ChatMessage, ComparisonItem, PatientLocation, HealthPlan } from '@/lib/types'
import { explainCostBreakdown, compareProviders, queryAIAssistant } from '@/lib/ai-utils'
import { calculateDistance } from '@/lib/location-utils'

interface PatientExperienceProps {
  dataSources: DataSource[]
  pricingRecords: PricingRecord[]
  chatMessages: ChatMessage[]
  setChatMessages: (updater: (current: ChatMessage[]) => ChatMessage[]) => void
  comparisonItems: ComparisonItem[]
  setComparisonItems: (updater: (current: ComparisonItem[]) => ComparisonItem[]) => void
  onLoadAllRegions: () => void
}

export function PatientExperience({
  dataSources,
  pricingRecords,
  chatMessages,
  setChatMessages,
  comparisonItems,
  setComparisonItems,
  onLoadAllRegions,
}: PatientExperienceProps) {
  const [patientLocation, setPatientLocation] = useKV<PatientLocation | null>('patient-location', null)
  const [healthPlan, setHealthPlan] = useKV<HealthPlan | null>('health-plan', null)
  const [locationCollapsed, setLocationCollapsed] = useKV<boolean>('location-collapsed', false)
  const [searchResults, setSearchResults] = useState<PricingRecord[]>([])
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [isSearching, setIsSearching] = useState(false)
  const [aiComparison, setAiComparison] = useState<string>()
  const [activeTab, setActiveTab] = useState('search')
  const [loadingExplainId, setLoadingExplainId] = useState<string | null>(null)
  const [isLoadingComparison, setIsLoadingComparison] = useState(false)
  const [chatFlyoutOpen, setChatFlyoutOpen] = useState(false)
  const [isChatLoading, setIsChatLoading] = useState(false)
  const [dataLoadedForSearch, setDataLoadedForSearch] = useKV<boolean>('data-loaded-for-search', false)

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
    
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    if (!dataLoadedForSearch) {
      onLoadAllRegions()
      setDataLoadedForSearch(true)
    }

    setIsSearching(true)
    
    setTimeout(() => {
      const normalizedQuery = query.toLowerCase()
      const results = pricingRecords.filter(
        record =>
          record.procedureName.toLowerCase().includes(normalizedQuery) ||
          record.providerName.toLowerCase().includes(normalizedQuery) ||
          record.cptCode?.toLowerCase().includes(normalizedQuery) ||
          record.procedureCode?.toLowerCase().includes(normalizedQuery)
      )
      
      setSearchResults(results)
      setIsSearching(false)
      
      if (results.length === 0) {
        toast.info('No results found for your search')
      }
    }, 300)
  }, [pricingRecords, dataLoadedForSearch, onLoadAllRegions, setDataLoadedForSearch])

  const handleLocationChange = useCallback((location: PatientLocation | null) => {
    setPatientLocation(location)
    
    if (location && !dataLoadedForSearch) {
      onLoadAllRegions()
      setDataLoadedForSearch(true)
    }
  }, [setPatientLocation, dataLoadedForSearch, onLoadAllRegions, setDataLoadedForSearch])

  useEffect(() => {
    if (searchQuery) {
      handleSearch(searchQuery)
    }
  }, [patientLocation, handleSearch, searchQuery])

  const handleExplain = async (record: PricingRecord) => {
    setLoadingExplainId(record.id)
    
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: `Explain: ${record.procedureName} at ${record.providerName}`,
      timestamp: new Date().toISOString(),
    }

    setChatMessages(current => [...current, userMessage])
    setChatFlyoutOpen(true)
    setIsChatLoading(true)

    try {
      const explanation = await explainCostBreakdown(record)
      
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: explanation,
        timestamp: new Date().toISOString(),
        citations: [`${record.providerName} - ${record.procedureName}`],
      }

      setChatMessages(current => [...current, assistantMessage])
    } catch (error) {
      toast.error('Failed to generate explanation')
      setChatMessages(current => current.slice(0, -1))
    } finally {
      setLoadingExplainId(null)
      setIsChatLoading(false)
    }
  }

  const handleSendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    }

    setChatMessages(current => [...current, userMessage])
    setIsChatLoading(true)

    try {
      const { response, citations } = await queryAIAssistant(
        content,
        pricingRecords,
        chatMessages
      )
      
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
        citations: citations.length > 0 ? citations : undefined,
      }

      setChatMessages(current => [...current, assistantMessage])
    } catch (error) {
      toast.error('Failed to get response')
      setChatMessages(current => current.slice(0, -1))
    } finally {
      setIsChatLoading(false)
    }
  }

  const handleAddToComparison = (record: PricingRecord) => {
    const distance = patientLocation && record.location 
      ? calculateDistance(patientLocation, record.location)
      : undefined

    const item: ComparisonItem = {
      id: record.id,
      providerName: record.providerName,
      procedureName: record.procedureName,
      price: record.negotiatedRate || record.cashPrice || 0,
      insurancePlan: record.insurancePlan,
      location: record.location,
      sourceType: dataSources.find(s => s.id === record.sourceId)?.type || 'employer',
      distance,
    }

    setComparisonItems(current => {
      if (current.some(i => i.id === item.id)) {
        toast.info('Already in comparison')
        return current
      }
      toast.success('Added to comparison')
      return [...current, item]
    })
  }

  const handleRemoveFromComparison = (id: string) => {
    setComparisonItems(current => current.filter(item => item.id !== id))
    toast.success('Removed from comparison')
  }

  const handleGetAIComparison = async () => {
    if (comparisonItems.length < 2) {
      toast.error('Add at least 2 items to compare')
      return
    }

    setIsLoadingComparison(true)
    try {
      const records = comparisonItems.map(item => ({
        id: item.id,
        sourceId: '',
        providerName: item.providerName,
        procedureName: item.procedureName,
        negotiatedRate: item.price,
        insurancePlan: item.insurancePlan,
      })) as PricingRecord[]

      const comparison = await compareProviders(records)
      setAiComparison(comparison)
      toast.success('AI comparison generated')
    } catch (error) {
      toast.error('Failed to generate comparison')
    } finally {
      setIsLoadingComparison(false)
    }
  }

  return (
    <div className="flex flex-col gap-6 pb-24">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-2xl font-semibold">Patient Experience</h2>
          <p className="text-sm text-muted-foreground">
            Find transparent costs, compare options, and understand your healthcare expenses
          </p>
        </div>
        {locationCollapsed && patientLocation && (
          <LocationInput 
            location={patientLocation} 
            onLocationChange={handleLocationChange}
            collapsed={locationCollapsed}
            onToggleCollapse={setLocationCollapsed}
          />
        )}
      </div>

      {!locationCollapsed && (
        <LocationInput 
          location={patientLocation || null} 
          onLocationChange={handleLocationChange}
          collapsed={false}
          onToggleCollapse={setLocationCollapsed}
        />
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
          <TabsTrigger value="search" className="gap-2">
            <MagnifyingGlass size={16} />
            <span className="hidden sm:inline">Cost Estimator</span>
            <span className="sm:hidden">Search</span>
          </TabsTrigger>
          <TabsTrigger value="compare" className="gap-2">
            <ArrowsLeftRight size={16} />
            <span className="hidden sm:inline">Compare Options</span>
            <span className="sm:hidden">Compare</span>
            {comparisonItems.length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium">
                {comparisonItems.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="plan" className="gap-2">
            <ShieldCheck size={16} />
            <span className="hidden sm:inline">My Plan</span>
            <span className="sm:hidden">Plan</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="mt-6">
          <SearchResults
            records={searchResults.length > 0 ? searchResults : pricingRecords}
            isLoading={isSearching}
            onSearch={handleSearch}
            onExplain={handleExplain}
            onAddToComparison={handleAddToComparison}
            onRemoveFromComparison={handleRemoveFromComparison}
            comparisonItems={comparisonItems}
            patientLocation={patientLocation || null}
            loadingExplainId={loadingExplainId}
            healthPlan={healthPlan}
          />
        </TabsContent>

        <TabsContent value="compare" className="mt-6">
          <ComparisonView
            items={comparisonItems}
            onRemove={handleRemoveFromComparison}
            onGetAIComparison={handleGetAIComparison}
            aiComparison={aiComparison}
            isLoadingComparison={isLoadingComparison}
          />
        </TabsContent>

        <TabsContent value="plan" className="mt-6">
          <MyPlan />
        </TabsContent>
      </Tabs>

      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          onClick={() => setChatFlyoutOpen(true)}
          className="h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow gap-2"
        >
          <ChatCircle size={20} weight="fill" />
          AI Healthcare Assistant
          {chatMessages.length > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground text-primary text-xs font-bold">
              {chatMessages.filter(m => m.role === 'assistant').length}
            </span>
          )}
        </Button>
      </div>

      <ChatFlyout
        open={chatFlyoutOpen}
        onOpenChange={setChatFlyoutOpen}
        messages={chatMessages}
        onSendMessage={handleSendMessage}
        isLoading={isChatLoading}
      />
    </div>
  )
}
