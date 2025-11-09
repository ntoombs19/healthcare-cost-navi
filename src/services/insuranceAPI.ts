import type { HealthPlan } from '@/lib/types'

export interface EligibilityRequest {
  policyNumber: string
  groupNumber?: string
  insuranceCarrier: string
  patientName?: string
  dateOfBirth?: string
}

export interface EligibilityResponse {
  success: boolean
  plan?: Partial<HealthPlan>
  error?: string
  verificationDate: string
}

const MOCK_INSURANCE_PLANS: Record<string, Partial<HealthPlan>> = {
  'BCBS123456789': {
    planName: 'Blue Cross Blue Shield Gold PPO',
    insuranceCarrier: 'Blue Cross Blue Shield',
    policyNumber: 'BCBS123456789',
    groupNumber: 'GRP54321',
    deductible: {
      individual: 1500,
      family: 3000
    },
    deductibleMet: {
      individual: 450,
      family: 800
    },
    outOfPocketMax: {
      individual: 6000,
      family: 12000
    },
    outOfPocketMet: {
      individual: 850,
      family: 1500
    },
    copays: {
      primaryCare: 25,
      specialist: 50,
      urgentCare: 75,
      emergencyRoom: 300
    },
    coinsurance: 20,
    coverageStartDate: '2024-01-01',
    coverageEndDate: '2024-12-31'
  },
  'UHC987654321': {
    planName: 'UnitedHealthcare Silver HMO',
    insuranceCarrier: 'UnitedHealthcare',
    policyNumber: 'UHC987654321',
    groupNumber: 'GRP67890',
    deductible: {
      individual: 2500,
      family: 5000
    },
    deductibleMet: {
      individual: 1200,
      family: 2400
    },
    outOfPocketMax: {
      individual: 8000,
      family: 16000
    },
    outOfPocketMet: {
      individual: 2100,
      family: 4200
    },
    copays: {
      primaryCare: 30,
      specialist: 60,
      urgentCare: 100,
      emergencyRoom: 350
    },
    coinsurance: 25,
    coverageStartDate: '2024-01-01',
    coverageEndDate: '2024-12-31'
  },
  'AETNA555444333': {
    planName: 'Aetna Platinum EPO',
    insuranceCarrier: 'Aetna',
    policyNumber: 'AETNA555444333',
    groupNumber: 'GRP99888',
    deductible: {
      individual: 1000,
      family: 2000
    },
    deductibleMet: {
      individual: 800,
      family: 1600
    },
    outOfPocketMax: {
      individual: 5000,
      family: 10000
    },
    outOfPocketMet: {
      individual: 1800,
      family: 3500
    },
    copays: {
      primaryCare: 15,
      specialist: 40,
      urgentCare: 50,
      emergencyRoom: 250
    },
    coinsurance: 10,
    coverageStartDate: '2024-01-01',
    coverageEndDate: '2024-12-31'
  },
  'CIGNA777888999': {
    planName: 'Cigna Select Plus',
    insuranceCarrier: 'Cigna',
    policyNumber: 'CIGNA777888999',
    groupNumber: 'GRP11223',
    deductible: {
      individual: 2000,
      family: 4000
    },
    deductibleMet: {
      individual: 350,
      family: 700
    },
    outOfPocketMax: {
      individual: 7000,
      family: 14000
    },
    outOfPocketMet: {
      individual: 650,
      family: 1200
    },
    copays: {
      primaryCare: 20,
      specialist: 45,
      urgentCare: 75,
      emergencyRoom: 300
    },
    coinsurance: 20,
    coverageStartDate: '2024-01-01',
    coverageEndDate: '2024-12-31'
  },
  'HUMANA333222111': {
    planName: 'Humana Gold Plus HMO',
    insuranceCarrier: 'Humana',
    policyNumber: 'HUMANA333222111',
    groupNumber: 'GRP44556',
    deductible: {
      individual: 1800,
      family: 3600
    },
    deductibleMet: {
      individual: 900,
      family: 1800
    },
    outOfPocketMax: {
      individual: 6500,
      family: 13000
    },
    outOfPocketMet: {
      individual: 1500,
      family: 3000
    },
    copays: {
      primaryCare: 20,
      specialist: 50,
      urgentCare: 80,
      emergencyRoom: 350
    },
    coinsurance: 15,
    coverageStartDate: '2024-01-01',
    coverageEndDate: '2024-12-31'
  },
  'KAISER444555666': {
    planName: 'Kaiser Permanente Bronze HMO',
    insuranceCarrier: 'Kaiser Permanente',
    policyNumber: 'KAISER444555666',
    groupNumber: 'GRP77889',
    deductible: {
      individual: 3000,
      family: 6000
    },
    deductibleMet: {
      individual: 500,
      family: 1000
    },
    outOfPocketMax: {
      individual: 8500,
      family: 17000
    },
    outOfPocketMet: {
      individual: 900,
      family: 1800
    },
    copays: {
      primaryCare: 35,
      specialist: 65,
      urgentCare: 100,
      emergencyRoom: 500
    },
    coinsurance: 30,
    coverageStartDate: '2024-01-01',
    coverageEndDate: '2024-12-31'
  }
}

export async function verifyInsuranceEligibility(
  request: EligibilityRequest
): Promise<EligibilityResponse> {
  await new Promise(resolve => setTimeout(resolve, 1500))

  const normalizedPolicyNumber = request.policyNumber.replace(/[^A-Z0-9]/gi, '').toUpperCase()

  const exactMatch = MOCK_INSURANCE_PLANS[normalizedPolicyNumber]
  if (exactMatch) {
    return {
      success: true,
      plan: exactMatch,
      verificationDate: new Date().toISOString()
    }
  }

  for (const [key, plan] of Object.entries(MOCK_INSURANCE_PLANS)) {
    const carrierMatch = plan.insuranceCarrier?.toLowerCase() === request.insuranceCarrier.toLowerCase()
    const groupMatch = request.groupNumber && plan.groupNumber === request.groupNumber
    
    if (carrierMatch && groupMatch) {
      return {
        success: true,
        plan: {
          ...plan,
          policyNumber: request.policyNumber
        },
        verificationDate: new Date().toISOString()
      }
    }
  }

  const sampleCarriers = [
    'Blue Cross Blue Shield',
    'UnitedHealthcare',
    'Aetna',
    'Cigna',
    'Humana',
    'Kaiser Permanente'
  ]

  const matchedCarrier = sampleCarriers.find(
    carrier => carrier.toLowerCase().includes(request.insuranceCarrier.toLowerCase()) ||
               request.insuranceCarrier.toLowerCase().includes(carrier.toLowerCase())
  )

  if (matchedCarrier) {
    return generateDynamicPlan(request, matchedCarrier)
  }

  return {
    success: false,
    error: 'Unable to verify insurance eligibility. Please check your policy information and try again, or enter plan details manually.',
    verificationDate: new Date().toISOString()
  }
}

function generateDynamicPlan(
  request: EligibilityRequest,
  carrier: string
): EligibilityResponse {
  const planTypes = ['Gold PPO', 'Silver HMO', 'Platinum EPO', 'Bronze PPO', 'Select Plus']
  const randomPlan = planTypes[Math.floor(Math.random() * planTypes.length)]

  const deductibleLevels = [
    { individual: 1000, family: 2000 },
    { individual: 1500, family: 3000 },
    { individual: 2000, family: 4000 },
    { individual: 2500, family: 5000 },
    { individual: 3000, family: 6000 }
  ]
  const deductible = deductibleLevels[Math.floor(Math.random() * deductibleLevels.length)]

  const oopMultiplier = [2, 2.5, 3][Math.floor(Math.random() * 3)]
  const outOfPocketMax = {
    individual: Math.round(deductible.individual * oopMultiplier),
    family: Math.round(deductible.family * oopMultiplier)
  }

  const primaryCareCopays = [15, 20, 25, 30, 35, 40]
  const primaryCareCopay = primaryCareCopays[Math.floor(Math.random() * primaryCareCopays.length)]

  const currentYear = new Date().getFullYear()
  const startMonth = Math.floor(Math.random() * 12)

  return {
    success: true,
    plan: {
      planName: `${carrier} ${randomPlan}`,
      insuranceCarrier: carrier,
      policyNumber: request.policyNumber,
      groupNumber: request.groupNumber,
      deductible,
      deductibleMet: {
        individual: Math.floor(Math.random() * deductible.individual * 0.6),
        family: Math.floor(Math.random() * deductible.family * 0.5)
      },
      outOfPocketMax,
      outOfPocketMet: {
        individual: Math.floor(Math.random() * outOfPocketMax.individual * 0.4),
        family: Math.floor(Math.random() * outOfPocketMax.family * 0.3)
      },
      copays: {
        primaryCare: primaryCareCopay,
        specialist: primaryCareCopay + 20,
        urgentCare: [50, 75, 100][Math.floor(Math.random() * 3)],
        emergencyRoom: [250, 300, 350, 500][Math.floor(Math.random() * 4)]
      },
      coinsurance: [10, 15, 20, 25, 30][Math.floor(Math.random() * 5)],
      coverageStartDate: new Date(currentYear, startMonth, 1).toISOString().split('T')[0],
      coverageEndDate: new Date(currentYear + 1, startMonth, 0).toISOString().split('T')[0]
    },
    verificationDate: new Date().toISOString()
  }
}

export function getSampleInsurancePlans(): EligibilityRequest[] {
  return [
    {
      policyNumber: 'BCBS123456789',
      groupNumber: 'GRP54321',
      insuranceCarrier: 'Blue Cross Blue Shield',
      patientName: 'Sarah Johnson',
      dateOfBirth: '1985-06-15'
    },
    {
      policyNumber: 'UHC987654321',
      groupNumber: 'GRP67890',
      insuranceCarrier: 'UnitedHealthcare',
      patientName: 'Michael Chen',
      dateOfBirth: '1978-11-22'
    },
    {
      policyNumber: 'AETNA555444333',
      groupNumber: 'GRP99888',
      insuranceCarrier: 'Aetna',
      patientName: 'Emily Rodriguez',
      dateOfBirth: '1992-03-08'
    },
    {
      policyNumber: 'CIGNA777888999',
      groupNumber: 'GRP11223',
      insuranceCarrier: 'Cigna',
      patientName: 'David Kim',
      dateOfBirth: '1980-09-30'
    },
    {
      policyNumber: 'HUMANA333222111',
      groupNumber: 'GRP44556',
      insuranceCarrier: 'Humana',
      patientName: 'Jennifer Martinez',
      dateOfBirth: '1975-12-18'
    },
    {
      policyNumber: 'KAISER444555666',
      groupNumber: 'GRP77889',
      insuranceCarrier: 'Kaiser Permanente',
      patientName: 'Robert Thompson',
      dateOfBirth: '1988-07-25'
    }
  ]
}
