import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Shield, CreditCard, CalendarBlank, Pencil, Plus, Check, X, Scan, Sparkle, MagnifyingGlass, Warning, Spinner } from '@phosphor-icons/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { InsuranceCardUpload } from '@/components/InsuranceCardUpload'
import { toast } from 'sonner'
import type { HealthPlan } from '@/lib/types'
import { verifyInsuranceEligibility, getSampleInsurancePlans } from '@/services/insuranceAPI'
import type { EligibilityRequest } from '@/services/insuranceAPI'

export function MyPlan() {
  const [healthPlan, setHealthPlan] = useKV<HealthPlan | null>('health-plan', null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState<Partial<HealthPlan>>({})
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationError, setVerificationError] = useState<string | null>(null)
  const [showSamplePlans, setShowSamplePlans] = useState(false)
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoad(false)
    }, 100)
    return () => clearTimeout(timer)
  }, [healthPlan])

  const handleEditOpen = () => {
    setEditForm(healthPlan || {
      planName: '',
      insuranceCarrier: '',
      policyNumber: '',
      groupNumber: '',
      deductible: { individual: 0, family: 0 },
      deductibleMet: { individual: 0, family: 0 },
      outOfPocketMax: { individual: 0, family: 0 },
      outOfPocketMet: { individual: 0, family: 0 },
      copays: {
        primaryCare: 0,
        specialist: 0,
        urgentCare: 0,
        emergencyRoom: 0,
      },
      coinsurance: 0,
      coverageStartDate: new Date().toISOString().split('T')[0],
      coverageEndDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
    })
    setIsEditing(true)
  }

  const handleSave = () => {
    if (!editForm.planName || !editForm.insuranceCarrier || !editForm.policyNumber) {
      toast.error('Please fill in all required fields')
      return
    }

    setHealthPlan(editForm as HealthPlan)
    setIsEditing(false)
    toast.success('Health plan saved successfully')
  }

  const handleCardUpload = (extractedData: Partial<HealthPlan>) => {
    setEditForm(extractedData)
    setIsEditing(true)
  }

  const handleVerifyEligibility = async () => {
    if (!editForm.policyNumber || !editForm.insuranceCarrier) {
      toast.error('Please enter at least a Policy Number and Insurance Carrier')
      return
    }

    setIsVerifying(true)
    setVerificationError(null)

    try {
      const request: EligibilityRequest = {
        policyNumber: editForm.policyNumber,
        groupNumber: editForm.groupNumber,
        insuranceCarrier: editForm.insuranceCarrier
      }

      const response = await verifyInsuranceEligibility(request)

      if (response.success && response.plan) {
        setEditForm(prev => ({
          ...response.plan,
          ...prev,
          planName: response.plan?.planName || prev.planName,
          insuranceCarrier: response.plan?.insuranceCarrier || prev.insuranceCarrier
        }))
        toast.success('Insurance verified! Plan details auto-filled')
        setVerificationError(null)
      } else {
        setVerificationError(response.error || 'Unable to verify insurance')
        toast.error(response.error || 'Unable to verify insurance')
      }
    } catch (error) {
      setVerificationError('Verification service unavailable')
      toast.error('Verification service unavailable')
    } finally {
      setIsVerifying(false)
    }
  }

  const handleLoadSamplePlan = async (sampleRequest: EligibilityRequest) => {
    setIsVerifying(true)
    setVerificationError(null)
    setShowSamplePlans(false)

    try {
      const response = await verifyInsuranceEligibility(sampleRequest)

      if (response.success && response.plan) {
        setEditForm(response.plan as Partial<HealthPlan>)
        setIsEditing(true)
        toast.success(`Loaded sample plan: ${response.plan.planName}`)
      }
    } catch (error) {
      toast.error('Unable to load sample plan')
    } finally {
      setIsVerifying(false)
    }
  }

  const calculateProgress = (met: number, total: number) => {
    if (total === 0) return 0
    return Math.min((met / total) * 100, 100)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  if (!healthPlan) {
    if (isInitialLoad) {
      return (
        <div className="flex flex-col items-center justify-center py-16">
          <Card className="w-full max-w-2xl">
            <CardContent className="flex flex-col items-center justify-center py-12 px-6">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mb-4" />
              <p className="text-muted-foreground">Loading your plan...</p>
            </CardContent>
          </Card>
        </div>
      )
    }

    const samplePlans = getSampleInsurancePlans()

    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Card className="w-full max-w-2xl border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
            <Shield size={64} className="text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Health Plan Added</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Add your health insurance plan details to track your deductible, see your copays, and better understand your healthcare costs.
            </p>
            <div className="flex gap-3 flex-wrap justify-center">
              <Button onClick={() => setIsUploadOpen(true)} size="lg" className="gap-2">
                <Scan size={20} />
                Scan Insurance Card
              </Button>
              <Button onClick={handleEditOpen} size="lg" variant="outline" className="gap-2">
                <Plus size={20} />
                Enter Manually
              </Button>
              <Button onClick={() => setShowSamplePlans(true)} size="lg" variant="outline" className="gap-2">
                <Sparkle size={20} weight="fill" />
                Try Sample Plan
              </Button>
            </div>
          </CardContent>
        </Card>

        <Dialog open={showSamplePlans} onOpenChange={setShowSamplePlans}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkle size={24} className="text-accent" weight="fill" />
                Sample Insurance Plans
              </DialogTitle>
              <DialogDescription>
                Choose a sample plan to see how HealthCost Navigator works. These are realistic examples based on common insurance plans.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto">
              {samplePlans.map((sample, index) => (
                <Card
                  key={index}
                  className="cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => handleLoadSamplePlan(sample)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{sample.insuranceCarrier}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Policy: {sample.policyNumber} • Group: {sample.groupNumber}
                        </p>
                        <div className="flex gap-4 text-xs text-muted-foreground">
                          <span>Patient: {sample.patientName}</span>
                          <span>DOB: {sample.dateOfBirth}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Load
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        <InsuranceCardUpload
          open={isUploadOpen}
          onOpenChange={setIsUploadOpen}
          onExtractedData={handleCardUpload}
        />

        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add Health Plan</DialogTitle>
              <DialogDescription>
                Enter your health insurance plan details
              </DialogDescription>
            </DialogHeader>
            <PlanForm 
              editForm={editForm} 
              setEditForm={setEditForm}
              onVerifyEligibility={handleVerifyEligibility}
              isVerifying={isVerifying}
              verificationError={verificationError}
            />
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                <X size={16} className="mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Check size={16} className="mr-2" />
                Save Plan
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  const deductibleProgress = calculateProgress(
    healthPlan.deductibleMet.individual,
    healthPlan.deductible.individual
  )
  const oopProgress = calculateProgress(
    healthPlan.outOfPocketMet.individual,
    healthPlan.outOfPocketMax.individual
  )

  const coverageEndDate = new Date(healthPlan.coverageEndDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  coverageEndDate.setHours(0, 0, 0, 0)
  const isCoverageExpired = coverageEndDate < today

  return (
    <div className="flex flex-col gap-6">
      {isCoverageExpired && (
        <Alert variant="destructive">
          <Warning size={20} />
          <AlertDescription className="flex items-center justify-between gap-4">
            <div>
              <strong>Your insurance coverage has expired.</strong> Your coverage ended on {formatDate(healthPlan.coverageEndDate)}. Please update your insurance information to ensure accurate pricing.
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleEditOpen}
              className="gap-2 shrink-0 bg-background hover:bg-accent"
            >
              <Pencil size={16} />
              Update Now
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold mb-1">{healthPlan.planName}</h3>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">{healthPlan.insuranceCarrier}</p>
            {healthPlan.planType && (
              <>
                <span className="text-sm text-muted-foreground">•</span>
                <Badge variant="outline" className="text-xs">
                  {healthPlan.planType}
                </Badge>
              </>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsUploadOpen(true)} className="gap-2">
            <Scan size={16} />
            Update Card
          </Button>
          <Button variant="outline" size="sm" onClick={handleEditOpen} className="gap-2">
            <Pencil size={16} />
            Edit Plan
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CreditCard size={20} className="text-primary" />
              Deductible Progress
            </CardTitle>
            <CardDescription>Individual deductible for this plan year</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-bold tabular-nums">
                {formatCurrency(healthPlan.deductibleMet.individual)}
              </span>
              <span className="text-sm text-muted-foreground">
                of {formatCurrency(healthPlan.deductible.individual)}
              </span>
            </div>
            <Progress value={deductibleProgress} className="h-3" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {deductibleProgress.toFixed(0)}% met
              </span>
              <span className="font-medium text-accent">
                {formatCurrency(healthPlan.deductible.individual - healthPlan.deductibleMet.individual)} remaining
              </span>
            </div>
            {healthPlan.deductible.family && (
              <div className="pt-4 border-t space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Family Deductible</span>
                  <span className="font-medium">
                    {formatCurrency(healthPlan.deductibleMet.family || 0)} / {formatCurrency(healthPlan.deductible.family)}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Shield size={20} className="text-primary" />
              Out-of-Pocket Maximum
            </CardTitle>
            <CardDescription>Your maximum annual cost</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-bold tabular-nums">
                {formatCurrency(healthPlan.outOfPocketMet.individual)}
              </span>
              <span className="text-sm text-muted-foreground">
                of {formatCurrency(healthPlan.outOfPocketMax.individual)}
              </span>
            </div>
            <Progress value={oopProgress} className="h-3" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {oopProgress.toFixed(0)}% met
              </span>
              <span className="font-medium text-accent">
                {formatCurrency(healthPlan.outOfPocketMax.individual - healthPlan.outOfPocketMet.individual)} remaining
              </span>
            </div>
            {healthPlan.outOfPocketMax.family && (
              <div className="pt-4 border-t space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Family Out-of-Pocket Max</span>
                  <span className="font-medium">
                    {formatCurrency(healthPlan.outOfPocketMet.family || 0)} / {formatCurrency(healthPlan.outOfPocketMax.family)}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Copays & Coinsurance</CardTitle>
          <CardDescription>Your cost for common services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {healthPlan.copays.primaryCare !== undefined && (
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Primary Care</span>
                <span className="text-2xl font-bold tabular-nums">{formatCurrency(healthPlan.copays.primaryCare)}</span>
              </div>
            )}
            {healthPlan.copays.specialist !== undefined && (
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Specialist</span>
                <span className="text-2xl font-bold tabular-nums">{formatCurrency(healthPlan.copays.specialist)}</span>
              </div>
            )}
            {healthPlan.copays.urgentCare !== undefined && (
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Urgent Care</span>
                <span className="text-2xl font-bold tabular-nums">{formatCurrency(healthPlan.copays.urgentCare)}</span>
              </div>
            )}
            {healthPlan.copays.emergencyRoom !== undefined && (
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Emergency Room</span>
                <span className="text-2xl font-bold tabular-nums">{formatCurrency(healthPlan.copays.emergencyRoom)}</span>
              </div>
            )}
          </div>
          {healthPlan.coinsurance !== undefined && healthPlan.coinsurance > 0 && (
            <div className="mt-4 pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Coinsurance</span>
                <span className="text-xl font-bold">{healthPlan.coinsurance}%</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <CalendarBlank size={20} className="text-primary" />
            Plan Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground">Policy Number</span>
              <p className="font-mono text-sm">{healthPlan.policyNumber}</p>
            </div>
            {healthPlan.groupNumber && (
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Group Number</span>
                <p className="font-mono text-sm">{healthPlan.groupNumber}</p>
              </div>
            )}
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground">Coverage Start</span>
              <p className="text-sm">{formatDate(healthPlan.coverageStartDate)}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground">Coverage End</span>
              <p className="text-sm">{formatDate(healthPlan.coverageEndDate)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <InsuranceCardUpload
        open={isUploadOpen}
        onOpenChange={setIsUploadOpen}
        onExtractedData={handleCardUpload}
      />

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Health Plan</DialogTitle>
            <DialogDescription>
              Update your health insurance plan details
            </DialogDescription>
          </DialogHeader>
          <PlanForm 
            editForm={editForm} 
            setEditForm={setEditForm}
            onVerifyEligibility={handleVerifyEligibility}
            isVerifying={isVerifying}
            verificationError={verificationError}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              <X size={16} className="mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Check size={16} className="mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function PlanForm({ 
  editForm, 
  setEditForm,
  onVerifyEligibility,
  isVerifying,
  verificationError
}: { 
  editForm: Partial<HealthPlan>
  setEditForm: (form: Partial<HealthPlan>) => void
  onVerifyEligibility?: () => Promise<void>
  isVerifying?: boolean
  verificationError?: string | null
}) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4">
        <div className="flex items-center justify-between">
          <h4 className="font-medium">Basic Information</h4>
          {onVerifyEligibility && (
            <Button
              variant="outline"
              size="sm"
              onClick={onVerifyEligibility}
              disabled={isVerifying || !editForm.policyNumber || !editForm.insuranceCarrier}
              className="gap-2"
            >
              {isVerifying ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Verifying...
                </>
              ) : (
                <>
                  <MagnifyingGlass size={16} />
                  Auto-Fill from Insurance
                </>
              )}
            </Button>
          )}
        </div>

        {verificationError && (
          <Alert variant="destructive">
            <AlertDescription>{verificationError}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="plan-name">Plan Name *</Label>
            <Input
              id="plan-name"
              value={editForm.planName || ''}
              onChange={(e) => setEditForm({ ...editForm, planName: e.target.value })}
              placeholder="e.g., Gold PPO"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="carrier">Insurance Carrier *</Label>
            <Input
              id="carrier"
              value={editForm.insuranceCarrier || ''}
              onChange={(e) => setEditForm({ ...editForm, insuranceCarrier: e.target.value })}
              placeholder="e.g., Blue Cross Blue Shield"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="plan-type">Plan Type</Label>
            <Select
              value={editForm.planType || ''}
              onValueChange={(value) => setEditForm({ ...editForm, planType: value as any })}
            >
              <SelectTrigger id="plan-type">
                <SelectValue placeholder="Select plan type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PPO">PPO (Preferred Provider Organization)</SelectItem>
                <SelectItem value="HMO">HMO (Health Maintenance Organization)</SelectItem>
                <SelectItem value="EPO">EPO (Exclusive Provider Organization)</SelectItem>
                <SelectItem value="POS">POS (Point of Service)</SelectItem>
                <SelectItem value="HDHP">HDHP (High Deductible Health Plan)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="policy">Policy Number *</Label>
            <Input
              id="policy"
              value={editForm.policyNumber || ''}
              onChange={(e) => setEditForm({ ...editForm, policyNumber: e.target.value })}
              placeholder="e.g., ABC123456789"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="group">Group Number</Label>
            <Input
              id="group"
              value={editForm.groupNumber || ''}
              onChange={(e) => setEditForm({ ...editForm, groupNumber: e.target.value })}
              placeholder="e.g., GRP12345"
            />
          </div>
        </div>

        {onVerifyEligibility && (
          <Alert className="bg-accent/5 border-accent/20">
            <Sparkle size={16} className="text-accent" weight="fill" />
            <AlertDescription className="text-sm">
              Enter your Policy Number and Insurance Carrier, then click "Auto-Fill from Insurance" to automatically populate deductible, copays, and other plan details.
            </AlertDescription>
          </Alert>
        )}
      </div>

      <div className="grid gap-4">
        <h4 className="font-medium">Deductible</h4>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="deductible-individual">Individual Deductible ($)</Label>
            <Input
              id="deductible-individual"
              type="number"
              value={editForm.deductible?.individual || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                deductible: { ...editForm.deductible!, individual: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deductible-met">Individual Deductible Met ($)</Label>
            <Input
              id="deductible-met"
              type="number"
              value={editForm.deductibleMet?.individual || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                deductibleMet: { ...editForm.deductibleMet!, individual: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deductible-family">Family Deductible ($)</Label>
            <Input
              id="deductible-family"
              type="number"
              value={editForm.deductible?.family || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                deductible: { ...editForm.deductible!, family: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deductible-family-met">Family Deductible Met ($)</Label>
            <Input
              id="deductible-family-met"
              type="number"
              value={editForm.deductibleMet?.family || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                deductibleMet: { ...editForm.deductibleMet!, family: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        <h4 className="font-medium">Out-of-Pocket Maximum</h4>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="oop-individual">Individual OOP Max ($)</Label>
            <Input
              id="oop-individual"
              type="number"
              value={editForm.outOfPocketMax?.individual || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                outOfPocketMax: { ...editForm.outOfPocketMax!, individual: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="oop-met">Individual OOP Met ($)</Label>
            <Input
              id="oop-met"
              type="number"
              value={editForm.outOfPocketMet?.individual || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                outOfPocketMet: { ...editForm.outOfPocketMet!, individual: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="oop-family">Family OOP Max ($)</Label>
            <Input
              id="oop-family"
              type="number"
              value={editForm.outOfPocketMax?.family || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                outOfPocketMax: { ...editForm.outOfPocketMax!, family: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="oop-family-met">Family OOP Met ($)</Label>
            <Input
              id="oop-family-met"
              type="number"
              value={editForm.outOfPocketMet?.family || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                outOfPocketMet: { ...editForm.outOfPocketMet!, family: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        <h4 className="font-medium">Copays</h4>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="copay-primary">Primary Care ($)</Label>
            <Input
              id="copay-primary"
              type="number"
              value={editForm.copays?.primaryCare || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                copays: { ...editForm.copays!, primaryCare: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="copay-specialist">Specialist ($)</Label>
            <Input
              id="copay-specialist"
              type="number"
              value={editForm.copays?.specialist || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                copays: { ...editForm.copays!, specialist: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="copay-urgent">Urgent Care ($)</Label>
            <Input
              id="copay-urgent"
              type="number"
              value={editForm.copays?.urgentCare || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                copays: { ...editForm.copays!, urgentCare: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="copay-er">Emergency Room ($)</Label>
            <Input
              id="copay-er"
              type="number"
              value={editForm.copays?.emergencyRoom || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                copays: { ...editForm.copays!, emergencyRoom: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        <h4 className="font-medium">Additional Details</h4>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="coinsurance">Coinsurance (%)</Label>
            <Input
              id="coinsurance"
              type="number"
              value={editForm.coinsurance || 0}
              onChange={(e) => setEditForm({
                ...editForm,
                coinsurance: parseFloat(e.target.value) || 0
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="start-date">Coverage Start</Label>
            <Input
              id="start-date"
              type="date"
              value={editForm.coverageStartDate || ''}
              onChange={(e) => setEditForm({
                ...editForm,
                coverageStartDate: e.target.value
              })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="end-date">Coverage End</Label>
            <Input
              id="end-date"
              type="date"
              value={editForm.coverageEndDate || ''}
              onChange={(e) => setEditForm({
                ...editForm,
                coverageEndDate: e.target.value
              })}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
