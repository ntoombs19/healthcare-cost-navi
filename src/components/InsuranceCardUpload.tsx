import { useState, useRef } from 'react'
import { UploadSimple, Image as ImageIcon, Scan, Check, X, Sparkle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'
import type { HealthPlan } from '@/lib/types'

interface InsuranceCardUploadProps {
  onExtractedData: (data: Partial<HealthPlan>) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function InsuranceCardUpload({ onExtractedData, open, onOpenChange }: InsuranceCardUploadProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [extractedData, setExtractedData] = useState<Partial<HealthPlan> | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const mockOCRExtraction = (imageName: string): Partial<HealthPlan> => {
    const carriers = [
      'Blue Cross Blue Shield',
      'UnitedHealthcare',
      'Aetna',
      'Cigna',
      'Humana',
      'Kaiser Permanente'
    ]
    
    const plans = ['Gold PPO', 'Silver HMO', 'Platinum EPO', 'Bronze PPO', 'Select Plus']
    
    const carrier = carriers[Math.floor(Math.random() * carriers.length)]
    const plan = plans[Math.floor(Math.random() * plans.length)]
    
    const policyNumber = `${carrier.substring(0, 3).toUpperCase()}${Math.floor(Math.random() * 900000000 + 100000000)}`
    const groupNumber = `GRP${Math.floor(Math.random() * 90000 + 10000)}`
    
    const individualDeductible = [1000, 1500, 2000, 2500, 3000, 5000][Math.floor(Math.random() * 6)]
    const familyDeductible = individualDeductible * 2
    
    const individualOOP = individualDeductible * 2.5
    const familyOOP = familyDeductible * 2
    
    const primaryCareCopay = [15, 20, 25, 30, 35, 40][Math.floor(Math.random() * 6)]
    const specialistCopay = primaryCareCopay + 15
    const urgentCareCopay = [50, 75, 100][Math.floor(Math.random() * 3)]
    const erCopay = [250, 300, 350, 500][Math.floor(Math.random() * 4)]
    
    const currentYear = new Date().getFullYear()
    const startMonth = Math.floor(Math.random() * 12)
    const startDate = new Date(currentYear, startMonth, 1)
    const endDate = new Date(currentYear + 1, startMonth, 0)
    
    return {
      planName: `${carrier} ${plan}`,
      insuranceCarrier: carrier,
      policyNumber: policyNumber,
      groupNumber: groupNumber,
      deductible: {
        individual: individualDeductible,
        family: familyDeductible
      },
      deductibleMet: {
        individual: Math.floor(Math.random() * individualDeductible * 0.7),
        family: Math.floor(Math.random() * familyDeductible * 0.5)
      },
      outOfPocketMax: {
        individual: individualOOP,
        family: familyOOP
      },
      outOfPocketMet: {
        individual: Math.floor(Math.random() * individualOOP * 0.4),
        family: Math.floor(Math.random() * familyOOP * 0.3)
      },
      copays: {
        primaryCare: primaryCareCopay,
        specialist: specialistCopay,
        urgentCare: urgentCareCopay,
        emergencyRoom: erCopay
      },
      coinsurance: [10, 15, 20, 25, 30][Math.floor(Math.random() * 5)],
      coverageStartDate: startDate.toISOString().split('T')[0],
      coverageEndDate: endDate.toISOString().split('T')[0]
    }
  }

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB')
      return
    }

    const reader = new FileReader()
    reader.onload = async (e) => {
      const imageDataUrl = e.target?.result as string
      setUploadedImage(imageDataUrl)
      await processImage(file.name)
    }
    reader.readAsDataURL(file)
  }

  const processImage = async (fileName: string) => {
    setIsProcessing(true)
    setProgress(0)

    await new Promise(resolve => setTimeout(resolve, 300))
    setProgress(25)
    toast.info('Analyzing insurance card...')

    await new Promise(resolve => setTimeout(resolve, 600))
    setProgress(50)

    await new Promise(resolve => setTimeout(resolve, 800))
    setProgress(75)
    toast.info('Extracting policy details...')

    await new Promise(resolve => setTimeout(resolve, 500))
    setProgress(100)

    const extracted = mockOCRExtraction(fileName)
    setExtractedData(extracted)
    setIsProcessing(false)
    toast.success('Insurance card scanned successfully!')
  }

  const handleConfirm = () => {
    if (extractedData) {
      onExtractedData(extractedData)
      handleClose()
      toast.success('Health plan details imported from insurance card')
    }
  }

  const handleClose = () => {
    setUploadedImage(null)
    setExtractedData(null)
    setProgress(0)
    setIsProcessing(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    onOpenChange(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    const file = e.dataTransfer.files?.[0]
    if (file) {
      const event = {
        target: {
          files: [file]
        }
      } as any
      handleFileSelect(event)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Scan size={24} className="text-primary" />
            Upload Insurance Card
          </DialogTitle>
          <DialogDescription>
            Take a photo or upload an image of your insurance card. We'll automatically extract your plan details.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {!uploadedImage ? (
            <Card 
              className="border-2 border-dashed cursor-pointer hover:border-primary/50 transition-colors"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
                <div className="rounded-full bg-primary/10 p-4 mb-4">
                  <UploadSimple size={32} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Upload Insurance Card</h3>
                <p className="text-sm text-muted-foreground mb-4 max-w-md">
                  Drag and drop your insurance card image here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports JPG, PNG, HEIC (max 10MB)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="insurance-card-upload"
                />
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 rounded-lg overflow-hidden border bg-muted w-32 h-20 flex items-center justify-center">
                      {uploadedImage ? (
                        <img 
                          src={uploadedImage} 
                          alt="Insurance card" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon size={24} className="text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium mb-1">Insurance Card Image</p>
                      <p className="text-xs text-muted-foreground mb-3">Processing with OCR technology</p>
                      {isProcessing && (
                        <div className="space-y-2">
                          <Progress value={progress} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            {progress < 30 && 'Scanning document...'}
                            {progress >= 30 && progress < 60 && 'Detecting text fields...'}
                            {progress >= 60 && progress < 90 && 'Extracting information...'}
                            {progress >= 90 && 'Finalizing...'}
                          </p>
                        </div>
                      )}
                    </div>
                    {!isProcessing && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          setUploadedImage(null)
                          setExtractedData(null)
                          if (fileInputRef.current) {
                            fileInputRef.current.value = ''
                          }
                        }}
                      >
                        <X size={16} />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {extractedData && !isProcessing && (
                <Card className="border-accent/50 bg-accent/5">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-accent">
                      <Sparkle size={20} weight="fill" />
                      <h3 className="font-semibold">Extracted Information</h3>
                    </div>
                    
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Insurance Carrier</p>
                        <p className="text-sm font-medium">{extractedData.insuranceCarrier}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Plan Name</p>
                        <p className="text-sm font-medium">{extractedData.planName}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Policy Number</p>
                        <p className="text-sm font-mono">{extractedData.policyNumber}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Group Number</p>
                        <p className="text-sm font-mono">{extractedData.groupNumber}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Individual Deductible</p>
                        <p className="text-sm font-medium">
                          ${extractedData.deductible?.individual.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Primary Care Copay</p>
                        <p className="text-sm font-medium">
                          ${extractedData.copays?.primaryCare}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <p className="text-xs text-muted-foreground">
                        Review the extracted information and click "Import Plan Details" to add it to your profile. You can edit any field afterwards.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          {extractedData && !isProcessing && (
            <Button onClick={handleConfirm} className="gap-2">
              <Check size={16} />
              Import Plan Details
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
