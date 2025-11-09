import { useState, useCallback } from 'react'
import { useKV } from '@github/spark/hooks'
import {
  MagnifyingGlass,
  Database,
  ArrowsLeftRight,
  Sparkle,
  CloudArrowUp,
} from '@phosphor-icons/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { FileUpload } from '@/components/FileUpload'
import { AIChat } from '@/components/AIChat'
import { SearchResults } from '@/components/SearchResults'
import { ComparisonView } from '@/components/ComparisonView'
import { DataSourcesList } from '@/components/DataSourcesList'
import type { DataSource, PricingRecord, ChatMessage, ComparisonItem, DataSourceType } from '@/lib/types'
import { parseCSVFile, validatePricingData } from '@/lib/data-parser'
import { queryAIAssistant, explainCostBreakdown, compareProviders } from '@/lib/ai-utils'

function App() {
  const [dataSources, setDataSources] = useKV<DataSource[]>('health-data-sources', [])
  const [pricingRecords, setPricingRecords] = useKV<PricingRecord[]>('health-pricing-records', [])
  const [chatMessages, setChatMessages] = useKV<ChatMessage[]>('health-chat-history', [])
  const [comparisonItems, setComparisonItems] = useKV<ComparisonItem[]>('health-comparison-items', [])
  
  const [searchResults, setSearchResults] = useState<PricingRecord[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isChatLoading, setIsChatLoading] = useState(false)
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [aiComparison, setAiComparison] = useState<string>()
  const [activeTab, setActiveTab] = useState('search')

  const handleFileUpload = async (file: File, sourceType: DataSourceType) => {
    try {
      const records = await parseCSVFile(file, sourceType)
      const validation = validatePricingData(records)

      if (!validation.valid) {
        toast.error(`Upload failed: ${validation.errors.join(', ')}`)
        return
      }

      if (validation.warnings.length > 0) {
        validation.warnings.forEach(warning => toast.warning(warning))
      }

      const sourceId = `${sourceType}-${Date.now()}`
      records.forEach(record => {
        record.sourceId = sourceId
      })

      const newSource: DataSource = {
        id: sourceId,
        name: file.name.replace('.csv', ''),
        type: sourceType,
        uploadDate: new Date().toISOString(),
        status: 'active',
        recordCount: records.length,
        fileName: file.name,
      }

      setDataSources(current => [...(current || []), newSource])
      setPricingRecords(current => [...(current || []), ...records])

      toast.success(`Imported ${records.length} pricing records`)
      setShowImportDialog(false)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to import file')
    }
  }

  const handleSearch = useCallback((query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    
    setTimeout(() => {
      const normalizedQuery = query.toLowerCase()
      const results = (pricingRecords || []).filter(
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

  const handleSendMessage = async (message: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    }

    setChatMessages(current => [...(current || []), userMessage])
    setIsChatLoading(true)

    try {
      const { response, citations } = await queryAIAssistant(
        message,
        pricingRecords || [],
        chatMessages || []
      )

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
        citations,
      }

      setChatMessages(current => [...(current || []), assistantMessage])
    } catch (error) {
      toast.error('Failed to get AI response')
      console.error(error)
    } finally {
      setIsChatLoading(false)
    }
  }

  const handleExplain = async (record: PricingRecord) => {
    try {
      const explanation = await explainCostBreakdown(record)
      
      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content: `Explain: ${record.procedureName} at ${record.providerName}`,
        timestamp: new Date().toISOString(),
      }

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: explanation,
        timestamp: new Date().toISOString(),
        citations: [`${record.providerName} - ${record.procedureName}`],
      }

      setChatMessages(current => [...(current || []), userMessage, assistantMessage])
      setActiveTab('assistant')
      toast.success('Explanation generated')
    } catch (error) {
      toast.error('Failed to generate explanation')
    }
  }

  const handleAddToComparison = (record: PricingRecord) => {
    const item: ComparisonItem = {
      id: record.id,
      providerName: record.providerName,
      procedureName: record.procedureName,
      price: record.negotiatedRate || record.cashPrice || 0,
      insurancePlan: record.insurancePlan,
      location: record.location,
      sourceType: (dataSources || []).find(s => s.id === record.sourceId)?.type || 'employer',
    }

    setComparisonItems(current => {
      const currentItems = current || []
      if (currentItems.some(i => i.id === item.id)) {
        toast.info('Already in comparison')
        return currentItems
      }
      toast.success('Added to comparison')
      return [...currentItems, item]
    })
  }

  const handleRemoveFromComparison = (id: string) => {
    setComparisonItems(current => (current || []).filter(item => item.id !== id))
  }

  const handleGetAIComparison = async () => {
    const items = comparisonItems || []
    if (items.length < 2) {
      toast.error('Add at least 2 items to compare')
      return
    }

    try {
      const records = items.map(item => ({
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
    }
  }

  const handleDeleteSource = (id: string) => {
    setDataSources(current => (current || []).filter(source => source.id !== id))
    setPricingRecords(current => (current || []).filter(record => record.sourceId !== id))
    toast.success('Data source deleted')
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Database size={24} className="text-primary-foreground" weight="bold" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">HealthCost Navigator</h1>
              <p className="text-xs text-muted-foreground">Transparent Healthcare Pricing</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="default"
              onClick={() => setShowImportDialog(true)}
              className="hidden sm:flex"
            >
              <CloudArrowUp size={20} className="mr-2" />
              Import Data
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="relative">
                  <Sparkle size={20} className="sm:mr-2" weight="fill" />
                  <span className="hidden sm:inline">AI Assistant</span>
                  {(chatMessages || []).length > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium">
                      {(chatMessages || []).filter(m => m.role === 'assistant').length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-lg">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Sparkle size={20} weight="fill" className="text-accent" />
                    AI Cost Assistant
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-6 h-[calc(100vh-8rem)]">
                  <AIChat
                    messages={chatMessages || []}
                    onSendMessage={handleSendMessage}
                    isLoading={isChatLoading}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6 md:p-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="search" className="gap-2">
              <MagnifyingGlass size={16} />
              <span className="hidden sm:inline">Search</span>
            </TabsTrigger>
            <TabsTrigger value="compare" className="gap-2">
              <ArrowsLeftRight size={16} />
              <span className="hidden sm:inline">Compare</span>
              {(comparisonItems || []).length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium">
                  {(comparisonItems || []).length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="sources" className="gap-2">
              <Database size={16} />
              <span className="hidden sm:inline">Data Sources</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="mt-6">
            <SearchResults
              records={searchResults.length > 0 ? searchResults : (pricingRecords || []).slice(0, 20)}
              isLoading={isSearching}
              onSearch={handleSearch}
              onExplain={handleExplain}
              onAddToComparison={handleAddToComparison}
            />
          </TabsContent>

          <TabsContent value="compare" className="mt-6">
            <ComparisonView
              items={comparisonItems || []}
              onRemove={handleRemoveFromComparison}
              onGetAIComparison={handleGetAIComparison}
              aiComparison={aiComparison}
            />
          </TabsContent>

          <TabsContent value="sources" className="mt-6">
            <DataSourcesList sources={dataSources || []} onDelete={handleDeleteSource} />
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Import Healthcare Pricing Data</DialogTitle>
          </DialogHeader>
          <FileUpload onUploadComplete={handleFileUpload} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
