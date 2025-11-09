import { useKV } from '@github/spark/hooks'
import { useEffect } from 'react'
import { Database, Users, User } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HealthcareWorkerPortal } from '@/components/HealthcareWorkerPortal'
import { PatientExperience } from '@/components/PatientExperience'
import type { DataSource, PricingRecord, ChatMessage, ComparisonItem, UserRole } from '@/lib/types'
import { 
  generate417MockData, 
  getMockDataSource,
  generate816MockData,
  get816MockDataSource,
  generate573MockData,
  get573MockDataSource,
  generate479MockData,
  get479MockDataSource,
  generate918MockData,
  get918MockDataSource
} from '@/lib/mock-data'

function App() {
  const [userRole, setUserRole] = useKV<UserRole>('user-role', 'patient')
  const [dataSources, setDataSources] = useKV<DataSource[]>('health-data-sources', [])
  const [pricingRecords, setPricingRecords] = useKV<PricingRecord[]>('health-pricing-records', [])
  const [chatMessages, setChatMessages] = useKV<ChatMessage[]>('health-chat-history', [])
  const [comparisonItems, setComparisonItems] = useKV<ComparisonItem[]>('health-comparison-items', [])
  const [hasSeeded, setHasSeeded] = useKV<boolean>('health-data-seeded', false)

  useEffect(() => {
    if (!hasSeeded && (pricingRecords || []).length === 0 && (dataSources || []).length === 0) {
      const regions = [
        { generate: generate417MockData, getSource: getMockDataSource },
        { generate: generate816MockData, getSource: get816MockDataSource },
        { generate: generate573MockData, getSource: get573MockDataSource },
        { generate: generate479MockData, getSource: get479MockDataSource },
        { generate: generate918MockData, getSource: get918MockDataSource },
      ]

      const allSources: DataSource[] = []
      const allRecords: PricingRecord[] = []

      regions.forEach(({ generate, getSource }) => {
        const mockRecords = generate()
        const mockSource = getSource()
        mockSource.recordCount = mockRecords.length
        
        allSources.push(mockSource)
        allRecords.push(...mockRecords)
      })
      
      setDataSources(allSources)
      setPricingRecords(allRecords)
      setHasSeeded(true)
    }
  }, [hasSeeded, pricingRecords, dataSources, setDataSources, setPricingRecords, setHasSeeded])

  const handleLoadAllRegions = () => {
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
              variant={userRole === 'patient' ? 'default' : 'outline'}
              onClick={() => setUserRole('patient')}
              size="sm"
            >
              <User size={18} className="mr-2" />
              Patient
            </Button>
            <Button
              variant={userRole === 'healthcare-worker' ? 'default' : 'outline'}
              onClick={() => setUserRole('healthcare-worker')}
              size="sm"
            >
              <Users size={18} className="mr-2" />
              Healthcare Worker
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6 md:p-8">
        {userRole === 'healthcare-worker' ? (
          <HealthcareWorkerPortal
            dataSources={dataSources || []}
            setDataSources={setDataSources}
            pricingRecords={pricingRecords || []}
            setPricingRecords={setPricingRecords}
          />
        ) : (
          <PatientExperience
            dataSources={dataSources || []}
            pricingRecords={pricingRecords || []}
            chatMessages={chatMessages || []}
            setChatMessages={setChatMessages}
            comparisonItems={comparisonItems || []}
            setComparisonItems={setComparisonItems}
            onLoadAllRegions={handleLoadAllRegions}
          />
        )}
      </main>
    </div>
  )
}

export default App
