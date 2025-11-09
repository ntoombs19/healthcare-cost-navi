import { useKV } from '@github/spark/hooks'
import { useEffect } from 'react'
import { Database, Users, User, Sparkle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
import { toast } from 'sonner'

function App() {
  const [userRole, setUserRole] = useKV<UserRole>('user-role', 'patient')
  const [dataSources, setDataSources] = useKV<DataSource[]>('health-data-sources', [])
  const [pricingRecords, setPricingRecords] = useKV<PricingRecord[]>('health-pricing-records', [])
  const [chatMessages, setChatMessages] = useKV<ChatMessage[]>('health-chat-history', [])
  const [comparisonItems, setComparisonItems] = useKV<ComparisonItem[]>('health-comparison-items', [])
  const [hasSeeded, setHasSeeded] = useKV<boolean>('health-data-seeded', false)

  useEffect(() => {
    if (!hasSeeded && (pricingRecords || []).length === 0 && (dataSources || []).length === 0) {
      const mockRecords = generate417MockData()
      const mockSource = getMockDataSource()
      mockSource.recordCount = mockRecords.length
      
      setDataSources([mockSource])
      setPricingRecords(mockRecords)
      setHasSeeded(true)
    }
  }, [hasSeeded, pricingRecords, dataSources, setDataSources, setPricingRecords, setHasSeeded])

  const handleLoadMockData = (
    region: '417' | '816' | '573' | '479' | '918'
  ) => {
    let mockRecords: PricingRecord[]
    let mockSource: DataSource
    let regionName: string

    switch (region) {
      case '816':
        mockRecords = generate816MockData()
        mockSource = get816MockDataSource()
        regionName = 'Kansas City (816 area)'
        break
      case '573':
        mockRecords = generate573MockData()
        mockSource = get573MockDataSource()
        regionName = 'Central Missouri (573 area)'
        break
      case '479':
        mockRecords = generate479MockData()
        mockSource = get479MockDataSource()
        regionName = 'Northwest Arkansas (479 area)'
        break
      case '918':
        mockRecords = generate918MockData()
        mockSource = get918MockDataSource()
        regionName = 'Tulsa (918 area)'
        break
      default:
        mockRecords = generate417MockData()
        mockSource = getMockDataSource()
        regionName = 'Springfield, MO (417 area)'
    }
    
    mockSource.recordCount = mockRecords.length
    
    setDataSources((current) => {
      const sources = current || []
      const exists = sources.some(source => source.id === mockSource.id)
      if (exists) {
        toast.warning(`${regionName} data already loaded`)
        return sources
      }
      return [...sources, mockSource]
    })
    
    setPricingRecords((current) => {
      const records = current || []
      const filtered = records.filter(record => record.sourceId !== mockSource.id)
      return [...filtered, ...mockRecords]
    })
    
    toast.success(`Loaded ${mockRecords.length} pricing records from ${regionName}`)
  }

  const handleLoadAllRegions = () => {
    const regions: Array<'417' | '816' | '573' | '479' | '918'> = ['417', '816', '573', '479', '918']
    
    regions.forEach((region) => {
      let mockRecords: PricingRecord[]
      let mockSource: DataSource

      switch (region) {
        case '816':
          mockRecords = generate816MockData()
          mockSource = get816MockDataSource()
          break
        case '573':
          mockRecords = generate573MockData()
          mockSource = get573MockDataSource()
          break
        case '479':
          mockRecords = generate479MockData()
          mockSource = get479MockDataSource()
          break
        case '918':
          mockRecords = generate918MockData()
          mockSource = get918MockDataSource()
          break
        default:
          mockRecords = generate417MockData()
          mockSource = getMockDataSource()
      }
      
      mockSource.recordCount = mockRecords.length
      
      setDataSources((current) => {
        const sources = current || []
        const exists = sources.some(source => source.id === mockSource.id)
        if (exists) {
          return sources
        }
        return [...sources, mockSource]
      })
      
      setPricingRecords((current) => {
        const records = current || []
        const filtered = records.filter(record => record.sourceId !== mockSource.id)
        return [...filtered, ...mockRecords]
      })
    })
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

        {(pricingRecords || []).length === 0 && (
          <Card className="mt-8 p-12 text-center border-dashed">
            <Database size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No Data Available</h3>
            <p className="text-muted-foreground mb-6">
              {userRole === 'healthcare-worker'
                ? 'Import pricing data to get started with data analysis and reporting'
                : 'No pricing data has been imported yet. Switch to Healthcare Worker mode to import data'}
            </p>
            <div className="flex gap-3 justify-center">
              {userRole === 'patient' && (
                <Button variant="outline" onClick={() => setUserRole('healthcare-worker')}>
                  <Users size={18} className="mr-2" />
                  Switch to Healthcare Worker
                </Button>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default">
                    <Sparkle size={18} className="mr-2" weight="fill" />
                    Load Sample Data
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuItem onClick={() => handleLoadMockData('417')}>
                    <div className="flex flex-col items-start">
                      <div className="font-medium">Springfield, MO (417)</div>
                      <div className="text-xs text-muted-foreground">Southwest Missouri</div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLoadMockData('816')}>
                    <div className="flex flex-col items-start">
                      <div className="font-medium">Kansas City (816)</div>
                      <div className="text-xs text-muted-foreground">Western Missouri</div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLoadMockData('573')}>
                    <div className="flex flex-col items-start">
                      <div className="font-medium">Columbia (573)</div>
                      <div className="text-xs text-muted-foreground">Central Missouri</div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLoadMockData('479')}>
                    <div className="flex flex-col items-start">
                      <div className="font-medium">Fayetteville (479)</div>
                      <div className="text-xs text-muted-foreground">Northwest Arkansas</div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLoadMockData('918')}>
                    <div className="flex flex-col items-start">
                      <div className="font-medium">Tulsa (918)</div>
                      <div className="text-xs text-muted-foreground">Northeast Oklahoma</div>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}

export default App
