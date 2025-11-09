export type UserRole = 'patient' | 'healthcare-worker'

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
