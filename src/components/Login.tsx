import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Database, User, Users } from '@phosphor-icons/react'
import { toast } from 'sonner'
import type { UserRole, Patient, HealthcareWorker, AuthenticatedUser } from '@/lib/types'
import { SEED_PATIENT, SEED_HEALTHCARE_WORKER } from '@/lib/auth-data'

interface LoginProps {
  onLogin: (user: AuthenticatedUser) => void
}

export function Login({ onLogin }: LoginProps) {
  const [patientEmail, setPatientEmail] = useState('')
  const [patientPassword, setPatientPassword] = useState('')
  const [workerEmail, setWorkerEmail] = useState('')
  const [workerPassword, setWorkerPassword] = useState('')

  const handlePatientLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (patientEmail === SEED_PATIENT.email && patientPassword === SEED_PATIENT.password) {
      onLogin({
        role: 'patient',
        patient: SEED_PATIENT
      })
      toast.success(`Welcome back, ${SEED_PATIENT.name}!`)
    } else {
      toast.error('Invalid email or password')
    }
  }

  const handleWorkerLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (workerEmail === SEED_HEALTHCARE_WORKER.email && workerPassword === SEED_HEALTHCARE_WORKER.password) {
      onLogin({
        role: 'healthcare-worker',
        healthcareWorker: SEED_HEALTHCARE_WORKER
      })
      toast.success(`Welcome back, ${SEED_HEALTHCARE_WORKER.name}!`)
    } else {
      toast.error('Invalid email or password')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <Database size={32} className="text-primary-foreground" weight="bold" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">HealthCost Navigator</h1>
          <p className="mt-2 text-sm text-muted-foreground">Transparent Healthcare Pricing</p>
        </div>

        <Tabs defaultValue="patient" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="patient">
              <User size={18} className="mr-2" />
              Patient
            </TabsTrigger>
            <TabsTrigger value="worker">
              <Users size={18} className="mr-2" />
              Healthcare Worker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="patient">
            <Card>
              <CardHeader>
                <CardTitle>Patient Login</CardTitle>
                <CardDescription>
                  Access your healthcare pricing information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePatientLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="patient-email">Email</Label>
                    <Input
                      id="patient-email"
                      type="email"
                      placeholder="johndoe@test.com"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patient-password">Password</Label>
                    <Input
                      id="patient-password"
                      type="password"
                      placeholder="••••••••"
                      value={patientPassword}
                      onChange={(e) => setPatientPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Sign In
                  </Button>
                  <div className="mt-4 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                    <p className="font-medium text-foreground mb-1">Test Account:</p>
                    <p>Email: johndoe@test.com</p>
                    <p>Password: password123</p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="worker">
            <Card>
              <CardHeader>
                <CardTitle>Healthcare Worker Login</CardTitle>
                <CardDescription>
                  Manage healthcare data and pricing records
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleWorkerLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="worker-email">Email</Label>
                    <Input
                      id="worker-email"
                      type="email"
                      placeholder="janedoe@test.com"
                      value={workerEmail}
                      onChange={(e) => setWorkerEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="worker-password">Password</Label>
                    <Input
                      id="worker-password"
                      type="password"
                      placeholder="••••••••"
                      value={workerPassword}
                      onChange={(e) => setWorkerPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Sign In
                  </Button>
                  <div className="mt-4 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                    <p className="font-medium text-foreground mb-1">Test Account:</p>
                    <p>Email: janedoe@test.com</p>
                    <p>Password: password123</p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
