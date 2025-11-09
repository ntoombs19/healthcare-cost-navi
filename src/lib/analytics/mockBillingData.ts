import type {
  BillingRecord,
  CostEstimatorInteraction,
  PatientFinancialProfile,
  PlanType,
  NetworkStatus,
  PaymentStatus,
  PaymentMethod,
} from '../types'

const carriers = [
  'Blue Cross Blue Shield',
  'UnitedHealthcare',
  'Aetna',
  'Cigna',
  'Humana',
  'Anthem',
  'Kaiser Permanente',
  'Centene',
]

const planTypes: PlanType[] = ['PPO', 'HMO', 'HDHP', 'EPO', 'POS']

const regions = [
  'Springfield, MO',
  'Joplin, MO',
  'Columbia, MO',
  'Kansas City, MO',
  'St. Louis, MO',
]

const providers = [
  'CoxHealth Springfield',
  'Mercy Hospital Springfield',
  'Jordan Valley Community Health Center',
  'CoxHealth South',
  'Mercy Orthopedic Hospital',
  'Ozarks Community Hospital',
  'St. John\'s Mercy Hospital',
  'Springfield Surgical Center',
]

const commonProcedures = [
  { name: 'MRI - Brain', cpt: '70553', basePrice: 2800 },
  { name: 'MRI - Knee', cpt: '73721', basePrice: 1950 },
  { name: 'CT Scan - Chest', cpt: '71250', basePrice: 1200 },
  { name: 'X-Ray - Chest', cpt: '71046', basePrice: 180 },
  { name: 'Colonoscopy - Diagnostic', cpt: '45378', basePrice: 3200 },
  { name: 'Upper Endoscopy', cpt: '43235', basePrice: 2900 },
  { name: 'Knee Arthroscopy', cpt: '29881', basePrice: 8500 },
  { name: 'Physical Therapy - Session', cpt: '97110', basePrice: 150 },
  { name: 'Office Visit - Established', cpt: '99213', basePrice: 120 },
  { name: 'Emergency Room Visit - Level 4', cpt: '99284', basePrice: 1800 },
  { name: 'Blood Test - Comprehensive', cpt: '80053', basePrice: 120 },
  { name: 'Ultrasound - Abdomen', cpt: '76700', basePrice: 450 },
  { name: 'Mammogram - Screening', cpt: '77067', basePrice: 320 },
  { name: 'Echocardiogram', cpt: '93306', basePrice: 1400 },
  { name: 'Stress Test - Cardiac', cpt: '93015', basePrice: 950 },
]

const paymentStatuses: PaymentStatus[] = ['paid', 'pending', 'denied', 'partial']
const paymentMethods: PaymentMethod[] = ['credit', 'hsa', 'self-pay', 'insurance', 'charity-care', 'payment-plan']
const networkStatuses: NetworkStatus[] = ['in-network', 'out-of-network', 'not-applicable']

export function generateMockBillingRecords(count: number = 500): BillingRecord[] {
  const records: BillingRecord[] = []
  const now = new Date()
  
  for (let i = 0; i < count; i++) {
    const procedure = commonProcedures[Math.floor(Math.random() * commonProcedures.length)]
    const planType = planTypes[Math.floor(Math.random() * planTypes.length)]
    const carrier = carriers[Math.floor(Math.random() * carriers.length)]
    const provider = providers[Math.floor(Math.random() * providers.length)]
    const region = regions[Math.floor(Math.random() * regions.length)]
    const networkStatus = networkStatuses[Math.floor(Math.random() * networkStatuses.length)]
    
    const daysAgo = Math.floor(Math.random() * 365)
    const serviceDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
    
    const daysToBill = Math.floor(Math.random() * 14) + 1
    const claimSubmitDate = new Date(serviceDate.getTime() + daysToBill * 24 * 60 * 60 * 1000)
    
    const billedAmount = procedure.basePrice * (0.8 + Math.random() * 0.4)
    
    let paymentStatus: PaymentStatus
    const statusRand = Math.random()
    if (statusRand < 0.70) paymentStatus = 'paid'
    else if (statusRand < 0.85) paymentStatus = 'pending'
    else if (statusRand < 0.92) paymentStatus = 'partial'
    else paymentStatus = 'denied'
    
    let insurancePayment = 0
    let patientPayment = 0
    let claimPaidDate: string | undefined
    let daysToPayment: number | undefined
    let denialReason: string | undefined
    
    const deductibleMet = Math.random()
    
    if (paymentStatus === 'paid') {
      const daysToPaymentCalc = Math.floor(Math.random() * 60) + 15
      daysToPayment = daysToPaymentCalc
      claimPaidDate = new Date(claimSubmitDate.getTime() + daysToPaymentCalc * 24 * 60 * 60 * 1000).toISOString()
      
      if (deductibleMet > 0.5) {
        insurancePayment = billedAmount * 0.8
        patientPayment = billedAmount * 0.2
      } else {
        insurancePayment = billedAmount * 0.5
        patientPayment = billedAmount * 0.5
      }
    } else if (paymentStatus === 'partial') {
      const daysToPaymentCalc = Math.floor(Math.random() * 60) + 15
      daysToPayment = daysToPaymentCalc
      claimPaidDate = new Date(claimSubmitDate.getTime() + daysToPaymentCalc * 24 * 60 * 60 * 1000).toISOString()
      insurancePayment = billedAmount * 0.4
      patientPayment = billedAmount * 0.3
    } else if (paymentStatus === 'pending') {
      const daysToPaymentCalc = Math.floor((now.getTime() - claimSubmitDate.getTime()) / (1000 * 60 * 60 * 24))
      daysToPayment = daysToPaymentCalc
    } else if (paymentStatus === 'denied') {
      const denialReasons = [
        'Prior authorization required',
        'Out of network provider',
        'Medical necessity not established',
        'Duplicate claim',
        'Incorrect coding',
      ]
      denialReason = denialReasons[Math.floor(Math.random() * denialReasons.length)]
      daysToPayment = Math.floor(Math.random() * 30) + 10
    }
    
    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)]
    
    records.push({
      id: `bill-${i + 1}`,
      patientId: `patient-${Math.floor(Math.random() * 200) + 1}`,
      serviceDate: serviceDate.toISOString(),
      procedureName: procedure.name,
      cptCode: procedure.cpt,
      providerName: provider,
      billedAmount: Math.round(billedAmount * 100) / 100,
      insurancePayment: Math.round(insurancePayment * 100) / 100,
      patientPayment: Math.round(patientPayment * 100) / 100,
      paymentStatus,
      paymentMethod,
      insuranceCarrier: carrier,
      planType,
      networkStatus,
      deductibleMet,
      claimSubmitDate: claimSubmitDate.toISOString(),
      claimPaidDate,
      daysToPayment,
      denialReason,
      region,
    })
  }
  
  return records.sort((a, b) => new Date(b.serviceDate).getTime() - new Date(a.serviceDate).getTime())
}

export function generateMockCostEstimatorInteractions(count: number = 300): CostEstimatorInteraction[] {
  const interactions: CostEstimatorInteraction[] = []
  const now = new Date()
  
  for (let i = 0; i < count; i++) {
    const procedure = commonProcedures[Math.floor(Math.random() * commonProcedures.length)]
    const region = regions[Math.floor(Math.random() * regions.length)]
    const daysAgo = Math.floor(Math.random() * 90)
    const timestamp = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
    const resultsViewed = Math.floor(Math.random() * 5)
    
    interactions.push({
      id: `interaction-${i + 1}`,
      timestamp: timestamp.toISOString(),
      procedureName: procedure.name,
      cptCode: procedure.cpt,
      region,
      patientId: Math.random() > 0.3 ? `patient-${Math.floor(Math.random() * 200) + 1}` : undefined,
      resultsViewed,
    })
  }
  
  return interactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export function generateMockPatientProfiles(count: number = 200): PatientFinancialProfile[] {
  const profiles: PatientFinancialProfile[] = []
  const paymentHistories: ('on-time' | 'delayed' | 'delinquent')[] = ['on-time', 'delayed', 'delinquent']
  
  for (let i = 0; i < count; i++) {
    const planType = planTypes[Math.floor(Math.random() * planTypes.length)]
    const region = regions[Math.floor(Math.random() * regions.length)]
    const deductibleProgress = Math.random()
    const outOfPocketProgress = Math.random()
    
    const paymentHistory = paymentHistories[Math.floor(Math.random() * paymentHistories.length)]
    
    let riskScore = 0
    if (paymentHistory === 'delinquent') riskScore += 40
    else if (paymentHistory === 'delayed') riskScore += 20
    
    if (deductibleProgress < 0.3) riskScore += 20
    if (outOfPocketProgress > 0.7) riskScore += 30
    if (planType === 'HDHP') riskScore += 10
    
    riskScore = Math.min(100, riskScore + Math.floor(Math.random() * 10))
    
    const charityEligible = riskScore > 60 && Math.random() > 0.5
    
    profiles.push({
      id: `patient-${i + 1}`,
      planType,
      deductibleProgress,
      outOfPocketProgress,
      riskScore,
      paymentHistory,
      charityEligible,
      region,
    })
  }
  
  return profiles
}
