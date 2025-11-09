export type UserRole = 'patient' | 'healthcare-worker'

export interface Patient {
  id: string
  name: string
  email: string
  dateOfBirth: string
  password: string
}

export interface HealthcareWorker {
  id: string
  name: string
  email: string
  password: string
}

export interface AuthenticatedUser {
  role: UserRole
  patient?: Patient
  healthcareWorker?: HealthcareWorker
}

export type DataSourceType = 'employer' | 'carrier' | 'health-system'

export type DataSourceStatus = 'active' | 'processing' | 'error' | 'stale'

export interface DataSource {
  id: string
  name: string
  type: DataSourceType
  uploadDate: string
  status: DataSourceStatus
  recordCount: number
  fileName?: string
  errorMessage?: string
}

export type PlanType = 'PPO' | 'HMO' | 'EPO' | 'POS' | 'HDHP'

export type NetworkStatus = 'in-network' | 'out-of-network' | 'not-applicable'

export interface PricingRecord {
  id: string
  sourceId: string
  providerName: string
  procedureName: string
  procedureCode?: string
  cptCode?: string
  negotiatedRate?: number
  cashPrice?: number
  insurancePlan?: string
  insuranceCarrier?: string
  planType?: PlanType
  networkStatus?: NetworkStatus
  location?: string
  description?: string
}

export interface ComparisonItem {
  id: string
  providerName: string
  procedureName: string
  price: number
  insurancePlan?: string
  location?: string
  sourceType: DataSourceType
  distance?: number
}

export interface PatientLocation {
  city?: string
  state?: string
  zipCode?: string
  displayName: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  citations?: string[]
}

export interface HealthPlan {
  planName: string
  insuranceCarrier: string
  planType?: PlanType
  policyNumber: string
  groupNumber?: string
  deductible: {
    individual: number
    family?: number
  }
  deductibleMet: {
    individual: number
    family?: number
  }
  outOfPocketMax: {
    individual: number
    family?: number
  }
  outOfPocketMet: {
    individual: number
    family?: number
  }
  copays: {
    primaryCare?: number
    specialist?: number
    urgentCare?: number
    emergencyRoom?: number
  }
  coinsurance?: number
  coverageStartDate: string
  coverageEndDate: string
}

export type PaymentStatus = 'paid' | 'pending' | 'denied' | 'partial'
export type PaymentMethod = 'credit' | 'hsa' | 'self-pay' | 'insurance' | 'charity-care' | 'payment-plan'

export interface BillingRecord {
  id: string
  patientId: string
  serviceDate: string
  procedureName: string
  cptCode: string
  providerName: string
  billedAmount: number
  insurancePayment: number
  patientPayment: number
  paymentStatus: PaymentStatus
  paymentMethod?: PaymentMethod
  insuranceCarrier?: string
  planType?: PlanType
  networkStatus?: NetworkStatus
  deductibleMet: number
  claimSubmitDate?: string
  claimPaidDate?: string
  daysToPayment?: number
  denialReason?: string
  region: string
}

export interface CostEstimatorInteraction {
  id: string
  timestamp: string
  procedureName: string
  cptCode?: string
  region?: string
  patientId?: string
  resultsViewed: number
}

export interface PatientFinancialProfile {
  id: string
  planType: PlanType
  deductibleProgress: number
  outOfPocketProgress: number
  riskScore: number
  paymentHistory: 'on-time' | 'delayed' | 'delinquent'
  charityEligible: boolean
  region: string
}

export interface PriceTrendDataPoint {
  month: string
  averagePrice: number
  count: number
  region?: string
  sourceType?: DataSourceType
}

export interface MarketplaceInsight {
  category: string
  insight: string
  trend: 'up' | 'down' | 'stable'
  magnitude: number
  confidence: number
}
