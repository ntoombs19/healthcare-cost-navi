import type { PricingRecord, DataSourceType } from './types'

export async function parseCSVFile(
  file: File,
  sourceType: DataSourceType
): Promise<PricingRecord[]> {
  const text = await file.text()
  const lines = text.split('\n').filter(line => line.trim())
  
  if (lines.length < 2) {
    throw new Error('CSV file must contain headers and at least one data row')
  }

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase())
  const records: PricingRecord[] = []

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i])
    if (values.length === 0) continue

    const record = mapCSVToRecord(headers, values, sourceType)
    if (record) {
      records.push(record)
    }
  }

  return records
}

function parseCSVLine(line: string): string[] {
  const values: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      values.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  
  values.push(current.trim())
  return values
}

function mapCSVToRecord(
  headers: string[],
  values: string[],
  sourceType: DataSourceType
): PricingRecord | null {
  const record: Partial<PricingRecord> = {
    id: crypto.randomUUID(),
    sourceId: '',
  }

  headers.forEach((header, index) => {
    const value = values[index]?.replace(/^"|"$/g, '') || ''
    
    if (header.includes('provider') || header.includes('facility')) {
      record.providerName = value
    } else if (header.includes('procedure') || header.includes('service') || header.includes('description')) {
      record.procedureName = value
    } else if (header.includes('cpt')) {
      record.cptCode = value
      record.procedureCode = value
    } else if (header.includes('code') && !record.procedureCode) {
      record.procedureCode = value
    } else if (header.includes('negotiated') || header.includes('rate') || header.includes('price')) {
      const price = parseFloat(value.replace(/[$,]/g, ''))
      if (!isNaN(price)) {
        record.negotiatedRate = price
      }
    } else if (header.includes('cash')) {
      const price = parseFloat(value.replace(/[$,]/g, ''))
      if (!isNaN(price)) {
        record.cashPrice = price
      }
    } else if (header.includes('plan') || header.includes('insurance')) {
      record.insurancePlan = value
    } else if (header.includes('location') || header.includes('address') || header.includes('city')) {
      record.location = value
    }
  })

  if (!record.providerName || !record.procedureName) {
    return null
  }

  return record as PricingRecord
}

export function validatePricingData(records: PricingRecord[]): {
  valid: boolean
  errors: string[]
  warnings: string[]
} {
  const errors: string[] = []
  const warnings: string[] = []

  if (records.length === 0) {
    errors.push('No valid records found in file')
  }

  const missingPrices = records.filter(r => !r.negotiatedRate && !r.cashPrice)
  if (missingPrices.length > records.length * 0.5) {
    warnings.push(`${missingPrices.length} records missing pricing information`)
  }

  const missingCodes = records.filter(r => !r.cptCode && !r.procedureCode)
  if (missingCodes.length > records.length * 0.3) {
    warnings.push(`${missingCodes.length} records missing procedure codes`)
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

export function formatCurrency(amount: number | undefined): string {
  if (amount === undefined || isNaN(amount)) return 'N/A'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`
  
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}
