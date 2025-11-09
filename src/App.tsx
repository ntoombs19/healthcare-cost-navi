import { useKV } from '@github/spark/hooks'
import { Database, Users, User } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { HealthcareWorkerPortal } from '@/components/HealthcareWorkerPortal'
import { PatientExperience } from '@/components/PatientExperience'
import type { DataSource, PricingRecord, ChatMessage, ComparisonItem, UserRole } from '@/lib/types'

function App() {
  const [userRole, setUserRole] = useKV<UserRole>('user-role', 'patient')
  const [dataSources, setDataSources] = useKV<DataSource[]>('health-data-sources', [])
  const [pricingRecords, setPricingRecords] = useKV<PricingRecord[]>('health-pricing-records', [])
  const [chatMessages, setChatMessages] = useKV<ChatMessage[]>('health-chat-history', [])
  const [comparisonItems, setComparisonItems] = useKV<ComparisonItem[]>('health-comparison-items', [])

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
            {userRole === 'patient' && (
              <Button variant="outline" onClick={() => setUserRole('healthcare-worker')}>
                <Users size={18} className="mr-2" />
                Switch to Healthcare Worker
              </Button>
            )}
          </Card>
        )}
      </main>
    </div>
  )
}

export default App
