import { useState, useCallback } from 'react'
import { useKV } from '@github/spark/hooks'
import { MagnifyingGlass, ArrowsLeftRight, Heart } from '@phosphor-icons/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { SearchResults } from '@/components/SearchResults'
import { ComparisonView } from '@/components/ComparisonView'
import { LocationInput } from '@/components/LocationInput'
import { ChatFlyout } from '@/components/ChatFlyout'
import type { DataSource, PricingRecord, ChatMessage, ComparisonItem, PatientLocation } from '@/lib/types'
import { explainCostBreakdown, compareProviders, queryAIAssistant } from '@/lib/ai-utils'
import { calculateDistance } from '@/lib/location-utils'

interface PatientExperienceProps {
  dataSources: DataSource[]
  pricingRecords: PricingRecord[]
  chatMessages: ChatMessage[]
  setChatMessages: (updater: (current: ChatMessage[]) => ChatMessage[]) => void
  comparisonItems: ComparisonItem[]
  setComparisonItems: (updater: (current: ComparisonItem[]) => ComparisonItem[]) => void
}

export function PatientExperience({
  dataSources,
  pricingRecords,
  chatMessages,
  setChatMessages,
  comparisonItems,
  setComparisonItems,
}: PatientExperienceProps) {
  const [patientLocation, setPatientLocation] = useKV<PatientLocation | null>('patient-location', null)
  const [locationCollapsed, setLocationCollapsed] = useKV<boolean>('location-collapsed', false)
  const [searchResults, setSearchResults] = useState<PricingRecord[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [aiComparison, setAiComparison] = useState<string>()
  const [activeTab, setActiveTab] = useState('search')
  const [loadingExplainId, setLoadingExplainId] = useState<string | null>(null)
  const [isLoadingComparison, setIsLoadingComparison] = useState(false)
  const [chatFlyoutOpen, setChatFlyoutOpen] = useState(false)
  const [activeChatMessages, setActiveChatMessages] = useState<ChatMessage[]>([])
  const [isChatLoading, setIsChatLoading] = useState(false)

  const handleSearch = useCallback((query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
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
  }, [pricingRecords])

  const handleExplain = async (record: PricingRecord) => {
    setLoadingExplainId(record.id)
    
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: `Explain: ${record.procedureName} at ${record.providerName}`,
      timestamp: new Date().toISOString(),
    }

    const newMessages = [...activeChatMessages, userMessage]
    setActiveChatMessages(newMessages)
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

      const updatedMessages = [...newMessages, assistantMessage]
      setActiveChatMessages(updatedMessages)
      setChatMessages(current => [...current, userMessage, assistantMessage])
    } catch (error) {
      toast.error('Failed to generate explanation')
      setActiveChatMessages(activeChatMessages)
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

    const newMessages = [...activeChatMessages, userMessage]
    setActiveChatMessages(newMessages)
    setIsChatLoading(true)

    try {
      const { response, citations } = await queryAIAssistant(
        content,
        pricingRecords,
        newMessages
      )
      
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
        citations: citations.length > 0 ? citations : undefined,
      }

      const updatedMessages = [...newMessages, assistantMessage]
      setActiveChatMessages(updatedMessages)
      setChatMessages(current => [...current, userMessage, assistantMessage])
    } catch (error) {
      toast.error('Failed to get response')
      setActiveChatMessages(newMessages.slice(0, -1))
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
    <div className="flex flex-col gap-6">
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
            onLocationChange={setPatientLocation}
            collapsed={locationCollapsed}
            onToggleCollapse={setLocationCollapsed}
          />
        )}
      </div>

      {!locationCollapsed && (
        <LocationInput 
          location={patientLocation || null} 
          onLocationChange={setPatientLocation}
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
          <TabsTrigger value="wellness" className="gap-2">
            <Heart size={16} />
            <span className="hidden sm:inline">Financial Wellness</span>
            <span className="sm:hidden">Wellness</span>
            {chatMessages.length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium">
                {chatMessages.filter(m => m.role === 'assistant').length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="mt-6">
          <SearchResults
            records={searchResults.length > 0 ? searchResults : pricingRecords.slice(0, 20)}
            isLoading={isSearching}
            onSearch={handleSearch}
            onExplain={handleExplain}
            onAddToComparison={handleAddToComparison}
            patientLocation={patientLocation || null}
            loadingExplainId={loadingExplainId}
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

        <TabsContent value="wellness" className="mt-6">
          <div className="rounded-lg border bg-card">
            {chatMessages.length === 0 ? (
              <div className="p-12 text-center">
                <Heart size={48} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Click "Explain" on any procedure to get AI-powered insights and financial guidance
                </p>
              </div>
            ) : (
              <div className="divide-y">
                {chatMessages.map((message) => (
                  <div key={message.id} className="p-6">
                    {message.role === 'user' ? (
                      <div className="text-sm font-medium text-muted-foreground mb-2">
                        Your Question:
                      </div>
                    ) : (
                      <div className="text-sm font-medium text-accent mb-2">
                        AI Financial Guidance:
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    {message.citations && message.citations.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {message.citations.map((citation, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                          >
                            {citation}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      <ChatFlyout
        open={chatFlyoutOpen}
        onOpenChange={(open) => {
          setChatFlyoutOpen(open)
          if (!open) {
            setActiveChatMessages([])
          }
        }}
        messages={activeChatMessages}
        onSendMessage={handleSendMessage}
        isLoading={isChatLoading}
      />
    </div>
  )
}
