import { useState, useCallback, useEffect } from 'react'
import { Database, CloudArrowUp, ChartBar, Sparkle } from '@phosphor-icons/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { toast } from 'sonner'
import { FileUpload } from '@/components/FileUpload'
import { AIChat } from '@/components/AIChat'
import { DataSourcesList } from '@/components/DataSourcesList'
import type { DataSource, PricingRecord, ChatMessage, DataSourceType } from '@/lib/types'
import { parseCSVFile, validatePricingData } from '@/lib/data-parser'
import { queryAIAssistant } from '@/lib/ai-utils'

interface HealthcareWorkerPortalProps {
  dataSources: DataSource[]
  setDataSources: (updater: (current: DataSource[]) => DataSource[]) => void
  pricingRecords: PricingRecord[]
  setPricingRecords: (updater: (current: PricingRecord[]) => PricingRecord[]) => void
}

export function HealthcareWorkerPortal({
  dataSources,
  setDataSources,
  pricingRecords,
  setPricingRecords,
}: HealthcareWorkerPortalProps) {
  const [workerChatMessages, setWorkerChatMessages] = useState<ChatMessage[]>([])
  const [isChatLoading, setIsChatLoading] = useState(false)
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [activeTab, setActiveTab] = useState('sources')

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

      setDataSources(current => [...current, newSource])
      setPricingRecords(current => [...current, ...records])

      toast.success(`Imported ${records.length} pricing records`)
      setShowImportDialog(false)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to import file')
    }
  }

  const handleDeleteSource = (id: string) => {
    setDataSources(current => current.filter(source => source.id !== id))
    setPricingRecords(current => current.filter(record => record.sourceId !== id))
    toast.success('Data source deleted')
  }

  const handleUpdateSourceName = (id: string, newName: string) => {
    setDataSources(current =>
      current.map(source =>
        source.id === id ? { ...source, name: newName } : source
      )
    )
    toast.success('Data source name updated')
  }

  const handleSendMessage = async (message: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    }

    setWorkerChatMessages(current => [...current, userMessage])
    setIsChatLoading(true)

    try {
      const { response, citations } = await queryAIAssistant(
        message,
        pricingRecords,
        workerChatMessages
      )

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
        citations,
      }

      setWorkerChatMessages(current => [...current, assistantMessage])
    } catch (error) {
      toast.error('Failed to get AI response')
      console.error(error)
    } finally {
      setIsChatLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Healthcare Worker Portal</h2>
          <p className="text-sm text-muted-foreground">
            Manage data sources, analyze trends, and generate reports
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowImportDialog(true)} variant="default">
            <CloudArrowUp size={20} className="mr-2" />
            Import Data
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">
                <Sparkle size={20} className="mr-2" weight="fill" />
                AI Navigator
                {workerChatMessages.length > 0 && (
                  <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium">
                    {workerChatMessages.filter(m => m.role === 'assistant').length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
              <SheetHeader className="px-6 pt-6 pb-4 shrink-0">
                <SheetTitle className="flex items-center gap-2">
                  <Sparkle size={20} weight="fill" className="text-accent" />
                  AI Financial Navigator
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 min-h-0 px-6 pb-6">
                <AIChat
                  messages={workerChatMessages}
                  onSendMessage={handleSendMessage}
                  isLoading={isChatLoading}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid">
          <TabsTrigger value="sources" className="gap-2">
            <Database size={16} />
            Data Integration
          </TabsTrigger>
          <TabsTrigger value="insights" className="gap-2">
            <ChartBar size={16} />
            Reporting & Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sources" className="mt-6">
          <DataSourcesList 
            sources={dataSources} 
            onDelete={handleDeleteSource}
            onUpdateName={handleUpdateSourceName}
          />
        </TabsContent>

        <TabsContent value="insights" className="mt-6">
          <div className="grid gap-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border bg-card p-6">
                <div className="text-sm text-muted-foreground">Total Procedures</div>
                <div className="text-3xl font-semibold tabular-nums mt-1">
                  {pricingRecords.length.toLocaleString()}
                </div>
              </div>
              <div className="rounded-lg border bg-card p-6">
                <div className="text-sm text-muted-foreground">Avg. Cost</div>
                <div className="text-3xl font-semibold tabular-nums mt-1">
                  ${Math.round(
                    pricingRecords.reduce((sum, r) => sum + (r.negotiatedRate || r.cashPrice || 0), 0) /
                      pricingRecords.length || 0
                  ).toLocaleString()}
                </div>
              </div>
              <div className="rounded-lg border bg-card p-6">
                <div className="text-sm text-muted-foreground">Data Sources</div>
                <div className="text-3xl font-semibold tabular-nums mt-1">
                  {dataSources.length}
                </div>
              </div>
            </div>
            
            <div className="rounded-lg border bg-card p-8 text-center">
              <ChartBar size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                Advanced reporting and insights coming soon
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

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
