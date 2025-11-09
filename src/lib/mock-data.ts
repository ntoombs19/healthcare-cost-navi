import type { PricingRecord } from './types'

export function generate417MockData(): PricingRecord[] {
  const providers = [
    'CoxHealth Springfield',
    'Mercy Hospital Springfield',
    'Jordan Valley Community Health Center',
    'CoxHealth South',
    'Mercy Orthopedic Hospital',
    'Ozarks Community Hospital',
    'St. John\'s Mercy Hospital',
    'Springfield Surgical Center',
    'Advanced Care Imaging',
    'Ozark Medical Center'
  ]

  const telehealthProviders = [
    'Mercy Virtual Care',
    'CoxHealth Telehealth Services',
    'Teladoc Health',
    'Amwell Virtual Visits',
    'MDLIVE Online Care',
    'Doctor on Demand',
    'K Health Virtual Care',
    'PlushCare Telehealth'
  ]

  const procedures = [
    { name: 'MRI - Brain', cpt: '70553', basePrice: 2800, variance: 0.35 },
    { name: 'MRI - Knee', cpt: '73721', basePrice: 1950, variance: 0.30 },
    { name: 'MRI - Spine (Lumbar)', cpt: '72148', basePrice: 2400, variance: 0.32 },
    { name: 'CT Scan - Chest', cpt: '71250', basePrice: 1200, variance: 0.28 },
    { name: 'CT Scan - Abdomen', cpt: '74150', basePrice: 1400, variance: 0.30 },
    { name: 'X-Ray - Chest', cpt: '71046', basePrice: 180, variance: 0.25 },
    { name: 'X-Ray - Hand', cpt: '73130', basePrice: 150, variance: 0.22 },
    { name: 'Ultrasound - Abdomen', cpt: '76700', basePrice: 450, variance: 0.28 },
    { name: 'Mammogram - Screening', cpt: '77067', basePrice: 320, variance: 0.20 },
    { name: 'Colonoscopy - Diagnostic', cpt: '45378', basePrice: 3200, variance: 0.40 },
    { name: 'Colonoscopy - with Biopsy', cpt: '45380', basePrice: 3800, variance: 0.42 },
    { name: 'Upper Endoscopy', cpt: '43235', basePrice: 2900, variance: 0.38 },
    { name: 'Knee Arthroscopy', cpt: '29881', basePrice: 8500, variance: 0.45 },
    { name: 'Hip Replacement - Total', cpt: '27130', basePrice: 35000, variance: 0.35 },
    { name: 'Knee Replacement - Total', cpt: '27447', basePrice: 32000, variance: 0.38 },
    { name: 'Carpal Tunnel Release', cpt: '64721', basePrice: 4200, variance: 0.30 },
    { name: 'Cataract Surgery', cpt: '66984', basePrice: 3600, variance: 0.25 },
    { name: 'Hernia Repair - Inguinal', cpt: '49505', basePrice: 6800, variance: 0.35 },
    { name: 'Appendectomy - Laparoscopic', cpt: '44970', basePrice: 12000, variance: 0.40 },
    { name: 'Gallbladder Removal', cpt: '47562', basePrice: 14500, variance: 0.42 },
    { name: 'Hysterectomy - Laparoscopic', cpt: '58570', basePrice: 16000, variance: 0.38 },
    { name: 'C-Section Delivery', cpt: '59510', basePrice: 18000, variance: 0.35 },
    { name: 'Vaginal Delivery', cpt: '59400', basePrice: 10500, variance: 0.32 },
    { name: 'Tonsillectomy', cpt: '42825', basePrice: 5200, variance: 0.30 },
    { name: 'Cardiac Catheterization', cpt: '93458', basePrice: 18500, variance: 0.45 },
    { name: 'Coronary Artery Bypass', cpt: '33533', basePrice: 85000, variance: 0.40 },
    { name: 'Angioplasty - Coronary', cpt: '92928', basePrice: 28000, variance: 0.42 },
    { name: 'Pacemaker Insertion', cpt: '33206', basePrice: 42000, variance: 0.38 },
    { name: 'Spinal Fusion - Lumbar', cpt: '22612', basePrice: 55000, variance: 0.45 },
    { name: 'ACL Reconstruction', cpt: '29888', basePrice: 15000, variance: 0.40 },
    { name: 'Rotator Cuff Repair', cpt: '29827', basePrice: 12500, variance: 0.38 },
    { name: 'Emergency Room Visit - Level 4', cpt: '99284', basePrice: 1800, variance: 0.50 },
    { name: 'Emergency Room Visit - Level 5', cpt: '99285', basePrice: 2800, variance: 0.55 },
    { name: 'Office Visit - New Patient', cpt: '99203', basePrice: 180, variance: 0.20 },
    { name: 'Office Visit - Established', cpt: '99213', basePrice: 120, variance: 0.18 },
    { name: 'Annual Wellness Exam', cpt: '99387', basePrice: 250, variance: 0.15 },
    { name: 'Physical Therapy - Evaluation', cpt: '97161', basePrice: 220, variance: 0.25 },
    { name: 'Physical Therapy - Session', cpt: '97110', basePrice: 150, variance: 0.22 },
    { name: 'Blood Test - Basic Metabolic', cpt: '80048', basePrice: 85, variance: 0.20 },
    { name: 'Blood Test - Comprehensive', cpt: '80053', basePrice: 120, variance: 0.22 },
    { name: 'Lipid Panel', cpt: '80061', basePrice: 95, variance: 0.18 },
    { name: 'Hemoglobin A1C', cpt: '83036', basePrice: 65, variance: 0.15 },
    { name: 'TSH Test', cpt: '84443', basePrice: 75, variance: 0.18 },
    { name: 'Vitamin D Test', cpt: '82306', basePrice: 95, variance: 0.20 },
    { name: 'PSA Test', cpt: '84153', basePrice: 80, variance: 0.18 },
    { name: 'Echocardiogram', cpt: '93306', basePrice: 1400, variance: 0.30 },
    { name: 'Stress Test - Cardiac', cpt: '93015', basePrice: 950, variance: 0.28 },
    { name: 'Sleep Study', cpt: '95810', basePrice: 2200, variance: 0.35 },
    { name: 'Bone Density Scan', cpt: '77080', basePrice: 280, variance: 0.22 },
    { name: 'Allergy Testing - Skin', cpt: '95004', basePrice: 350, variance: 0.25 }
  ]

  const insuranceCarriers = [
    'Blue Cross Blue Shield',
    'UnitedHealthcare',
    'Cigna',
    'Aetna',
    'Humana',
    'Anthem',
    'Medicare',
    'Medicaid'
  ]

  const planTypes: Array<'PPO' | 'HMO' | 'EPO' | 'POS' | 'HDHP'> = ['PPO', 'HMO', 'EPO', 'POS', 'HDHP']

  const locations = [
    'Springfield, MO',
    'Nixa, MO',
    'Ozark, MO',
    'Republic, MO',
    'Branson, MO',
    'Joplin, MO'
  ]

  const records: PricingRecord[] = []

  providers.forEach(provider => {
    const providerLocation = locations[Math.floor(Math.random() * locations.length)]
    
    procedures.forEach(procedure => {
      const shouldInclude = Math.random() > 0.3
      if (!shouldInclude) return

      const varianceFactor = 1 + (Math.random() - 0.5) * procedure.variance
      const negotiatedRate = Math.round(procedure.basePrice * varianceFactor)
      
      const cashVariance = 0.85 + Math.random() * 0.3
      const cashPrice = Math.round(procedure.basePrice * cashVariance)

      insuranceCarriers.forEach(carrier => {
        const shouldIncludePlan = Math.random() > 0.4
        if (!shouldIncludePlan) return

        const planType = planTypes[Math.floor(Math.random() * planTypes.length)]
        const networkStatus: 'in-network' | 'out-of-network' = Math.random() > 0.3 ? 'in-network' : 'out-of-network'
        
        const planVariance = networkStatus === 'in-network' 
          ? 0.85 + Math.random() * 0.15 
          : 1.15 + Math.random() * 0.35
        const planRate = Math.round(negotiatedRate * planVariance)

        records.push({
          id: crypto.randomUUID(),
          sourceId: 'mock-417-data',
          providerName: provider,
          procedureName: procedure.name,
          procedureCode: procedure.cpt,
          cptCode: procedure.cpt,
          negotiatedRate: planRate,
          cashPrice: cashPrice,
          insurancePlan: `${carrier} ${planType}`,
          insuranceCarrier: carrier,
          planType: planType,
          networkStatus: networkStatus,
          location: providerLocation,
          description: `${procedure.name} at ${provider}`
        })
      })

      records.push({
        id: crypto.randomUUID(),
        sourceId: 'mock-417-data',
        providerName: provider,
        procedureName: procedure.name,
        procedureCode: procedure.cpt,
        cptCode: procedure.cpt,
        negotiatedRate: negotiatedRate,
        cashPrice: cashPrice,
        networkStatus: 'not-applicable',
        location: providerLocation,
        description: `${procedure.name} at ${provider}`
      })
    })
  })

  const telehealthProcedures = [
    { name: 'Telehealth Office Visit - New Patient', cpt: '99203', basePrice: 140, variance: 0.20 },
    { name: 'Telehealth Office Visit - Established', cpt: '99213', basePrice: 85, variance: 0.18 },
    { name: 'Telehealth Urgent Care Visit', cpt: '99214', basePrice: 110, variance: 0.22 },
    { name: 'Mental Health Counseling - Initial', cpt: '90791', basePrice: 200, variance: 0.20 },
    { name: 'Mental Health Counseling - Follow-up', cpt: '90834', basePrice: 135, variance: 0.18 },
    { name: 'Psychiatry Consultation', cpt: '90792', basePrice: 275, variance: 0.22 },
    { name: 'Medication Management - Telehealth', cpt: '99214', basePrice: 165, variance: 0.20 },
    { name: 'Behavioral Health Therapy', cpt: '90837', basePrice: 180, variance: 0.20 },
    { name: 'Nutrition Counseling - Virtual', cpt: '97802', basePrice: 115, variance: 0.18 },
    { name: 'Diabetes Education - Virtual', cpt: '98960', basePrice: 125, variance: 0.20 },
    { name: 'Chronic Care Management', cpt: '99490', basePrice: 75, variance: 0.15 },
    { name: 'Dermatology Consultation - Telehealth', cpt: '99202', basePrice: 145, variance: 0.20 },
    { name: 'Physical Therapy - Virtual Session', cpt: '97110', basePrice: 120, variance: 0.22 },
    { name: 'Occupational Therapy - Virtual', cpt: '97165', basePrice: 130, variance: 0.22 },
    { name: 'Lactation Consultation - Virtual', cpt: '99213', basePrice: 95, variance: 0.18 },
    { name: 'Smoking Cessation Counseling', cpt: '99406', basePrice: 70, variance: 0.15 },
    { name: 'Weight Management Consultation', cpt: '97804', basePrice: 105, variance: 0.18 },
    { name: 'Allergy Consultation - Virtual', cpt: '99203', basePrice: 155, variance: 0.20 },
    { name: 'Sleep Medicine Consultation', cpt: '99203', basePrice: 170, variance: 0.22 },
    { name: 'Pain Management Consultation', cpt: '99203', basePrice: 180, variance: 0.22 }
  ]

  telehealthProviders.forEach(provider => {
    telehealthProcedures.forEach(procedure => {
      const varianceFactor = 1 + (Math.random() - 0.5) * procedure.variance
      const negotiatedRate = Math.round(procedure.basePrice * varianceFactor)
      
      const cashVariance = 0.85 + Math.random() * 0.3
      const cashPrice = Math.round(procedure.basePrice * cashVariance)

      insuranceCarriers.forEach(carrier => {
        const shouldIncludePlan = Math.random() > 0.5
        if (!shouldIncludePlan) return

        const planType = planTypes[Math.floor(Math.random() * planTypes.length)]
        const networkStatus: 'in-network' | 'out-of-network' = Math.random() > 0.25 ? 'in-network' : 'out-of-network'
        
        const planVariance = networkStatus === 'in-network' 
          ? 0.85 + Math.random() * 0.15 
          : 1.15 + Math.random() * 0.35
        const planRate = Math.round(negotiatedRate * planVariance)

        records.push({
          id: crypto.randomUUID(),
          sourceId: 'mock-417-data',
          providerName: provider,
          procedureName: procedure.name,
          procedureCode: procedure.cpt,
          cptCode: procedure.cpt,
          negotiatedRate: planRate,
          cashPrice: cashPrice,
          insurancePlan: `${carrier} ${planType}`,
          insuranceCarrier: carrier,
          planType: planType,
          networkStatus: networkStatus,
          location: 'Telehealth - Virtual Visit',
          description: `${procedure.name} via telehealth with ${provider}`
        })
      })

      records.push({
        id: crypto.randomUUID(),
        sourceId: 'mock-417-data',
        providerName: provider,
        procedureName: procedure.name,
        procedureCode: procedure.cpt,
        cptCode: procedure.cpt,
        negotiatedRate: negotiatedRate,
        cashPrice: cashPrice,
        networkStatus: 'not-applicable',
        location: 'Telehealth - Virtual Visit',
        description: `${procedure.name} via telehealth with ${provider}`
      })
    })
  })

  return records
}

export function getMockDataSource() {
  return {
    id: 'mock-417-data',
    name: 'Springfield MO (417 Area) Healthcare Pricing',
    type: 'health-system' as const,
    uploadDate: new Date().toISOString(),
    status: 'active' as const,
    recordCount: 0,
    fileName: 'springfield-mo-pricing.csv',
  }
}

export function generate816MockData(): PricingRecord[] {
  const providers = [
    'Saint Luke\'s Hospital',
    'Research Medical Center',
    'Truman Medical Center',
    'North Kansas City Hospital',
    'Overland Park Regional',
    'Children\'s Mercy Hospital',
    'University of Kansas Hospital',
    'Centerpoint Medical Center',
    'Menorah Medical Center',
    'Liberty Hospital'
  ]

  const locations = [
    'Kansas City, MO',
    'Independence, MO',
    'Lee\'s Summit, MO',
    'Blue Springs, MO',
    'Liberty, MO',
    'Overland Park, KS'
  ]

  return generateRegionalMockData('mock-816-data', providers, locations, 1.15)
}

export function get816MockDataSource() {
  return {
    id: 'mock-816-data',
    name: 'Kansas City (816 Area) Healthcare Pricing',
    type: 'health-system' as const,
    uploadDate: new Date().toISOString(),
    status: 'active' as const,
    recordCount: 0,
    fileName: 'kansas-city-pricing.csv',
  }
}

export function generate573MockData(): PricingRecord[] {
  const providers = [
    'University of Missouri Health',
    'Boone Hospital Center',
    'Capital Region Medical Center',
    'SSM Health St. Mary\'s',
    'Ellis Fischel Cancer Center',
    'Women\'s and Children\'s Hospital',
    'MU Health Care',
    'Jefferson City Medical Group',
    'Columbia Surgical Center',
    'Mid-Missouri Heart & Vascular'
  ]

  const locations = [
    'Columbia, MO',
    'Jefferson City, MO',
    'Rolla, MO',
    'Fulton, MO',
    'Moberly, MO',
    'Mexico, MO'
  ]

  return generateRegionalMockData('mock-573-data', providers, locations, 1.08)
}

export function get573MockDataSource() {
  return {
    id: 'mock-573-data',
    name: 'Central Missouri (573 Area) Healthcare Pricing',
    type: 'health-system' as const,
    uploadDate: new Date().toISOString(),
    status: 'active' as const,
    recordCount: 0,
    fileName: 'central-missouri-pricing.csv',
  }
}

export function generate479MockData(): PricingRecord[] {
  const providers = [
    'Washington Regional Medical',
    'Northwest Medical Center',
    'Mercy Hospital Northwest',
    'Arkansas Children\'s Northwest',
    'Siloam Springs Regional',
    'Willow Creek Women\'s Hospital',
    'Sparks Regional Medical',
    'Cooper Clinic',
    'Highlands Oncology Group',
    'OrthoArkansas'
  ]

  const locations = [
    'Fayetteville, AR',
    'Bentonville, AR',
    'Rogers, AR',
    'Springdale, AR',
    'Fort Smith, AR',
    'Siloam Springs, AR'
  ]

  return generateRegionalMockData('mock-479-data', providers, locations, 0.92)
}

export function get479MockDataSource() {
  return {
    id: 'mock-479-data',
    name: 'Northwest Arkansas (479 Area) Healthcare Pricing',
    type: 'health-system' as const,
    uploadDate: new Date().toISOString(),
    status: 'active' as const,
    recordCount: 0,
    fileName: 'nw-arkansas-pricing.csv',
  }
}

export function generate918MockData(): PricingRecord[] {
  const providers = [
    'Saint Francis Hospital',
    'Hillcrest Medical Center',
    'Saint John Medical Center',
    'Tulsa Spine & Specialty',
    'Oklahoma Heart Hospital',
    'Bailey Medical Center',
    'Cancer Treatment Centers',
    'Ascension St. John',
    'OSU Medicine Tulsa',
    'Warren Clinic'
  ]

  const locations = [
    'Tulsa, OK',
    'Broken Arrow, OK',
    'Owasso, OK',
    'Bartlesville, OK',
    'Claremore, OK',
    'Sand Springs, OK'
  ]

  return generateRegionalMockData('mock-918-data', providers, locations, 0.96)
}

export function get918MockDataSource() {
  return {
    id: 'mock-918-data',
    name: 'Tulsa (918 Area) Healthcare Pricing',
    type: 'health-system' as const,
    uploadDate: new Date().toISOString(),
    status: 'active' as const,
    recordCount: 0,
    fileName: 'tulsa-pricing.csv',
  }
}

function generateRegionalMockData(
  sourceId: string,
  providers: string[],
  locations: string[],
  pricingMultiplier: number
): PricingRecord[] {
  const procedures = [
    { name: 'MRI - Brain', cpt: '70553', basePrice: 2800, variance: 0.35 },
    { name: 'MRI - Knee', cpt: '73721', basePrice: 1950, variance: 0.30 },
    { name: 'MRI - Spine (Lumbar)', cpt: '72148', basePrice: 2400, variance: 0.32 },
    { name: 'CT Scan - Chest', cpt: '71250', basePrice: 1200, variance: 0.28 },
    { name: 'CT Scan - Abdomen', cpt: '74150', basePrice: 1400, variance: 0.30 },
    { name: 'X-Ray - Chest', cpt: '71046', basePrice: 180, variance: 0.25 },
    { name: 'X-Ray - Hand', cpt: '73130', basePrice: 150, variance: 0.22 },
    { name: 'Ultrasound - Abdomen', cpt: '76700', basePrice: 450, variance: 0.28 },
    { name: 'Mammogram - Screening', cpt: '77067', basePrice: 320, variance: 0.20 },
    { name: 'Colonoscopy - Diagnostic', cpt: '45378', basePrice: 3200, variance: 0.40 },
    { name: 'Colonoscopy - with Biopsy', cpt: '45380', basePrice: 3800, variance: 0.42 },
    { name: 'Upper Endoscopy', cpt: '43235', basePrice: 2900, variance: 0.38 },
    { name: 'Knee Arthroscopy', cpt: '29881', basePrice: 8500, variance: 0.45 },
    { name: 'Hip Replacement - Total', cpt: '27130', basePrice: 35000, variance: 0.35 },
    { name: 'Knee Replacement - Total', cpt: '27447', basePrice: 32000, variance: 0.38 },
    { name: 'Carpal Tunnel Release', cpt: '64721', basePrice: 4200, variance: 0.30 },
    { name: 'Cataract Surgery', cpt: '66984', basePrice: 3600, variance: 0.25 },
    { name: 'Hernia Repair - Inguinal', cpt: '49505', basePrice: 6800, variance: 0.35 },
    { name: 'Appendectomy - Laparoscopic', cpt: '44970', basePrice: 12000, variance: 0.40 },
    { name: 'Gallbladder Removal', cpt: '47562', basePrice: 14500, variance: 0.42 },
    { name: 'Hysterectomy - Laparoscopic', cpt: '58570', basePrice: 16000, variance: 0.38 },
    { name: 'C-Section Delivery', cpt: '59510', basePrice: 18000, variance: 0.35 },
    { name: 'Vaginal Delivery', cpt: '59400', basePrice: 10500, variance: 0.32 },
    { name: 'Tonsillectomy', cpt: '42825', basePrice: 5200, variance: 0.30 },
    { name: 'Cardiac Catheterization', cpt: '93458', basePrice: 18500, variance: 0.45 },
    { name: 'Coronary Artery Bypass', cpt: '33533', basePrice: 85000, variance: 0.40 },
    { name: 'Angioplasty - Coronary', cpt: '92928', basePrice: 28000, variance: 0.42 },
    { name: 'Pacemaker Insertion', cpt: '33206', basePrice: 42000, variance: 0.38 },
    { name: 'Spinal Fusion - Lumbar', cpt: '22612', basePrice: 55000, variance: 0.45 },
    { name: 'ACL Reconstruction', cpt: '29888', basePrice: 15000, variance: 0.40 },
    { name: 'Rotator Cuff Repair', cpt: '29827', basePrice: 12500, variance: 0.38 },
    { name: 'Emergency Room Visit - Level 4', cpt: '99284', basePrice: 1800, variance: 0.50 },
    { name: 'Emergency Room Visit - Level 5', cpt: '99285', basePrice: 2800, variance: 0.55 },
    { name: 'Office Visit - New Patient', cpt: '99203', basePrice: 180, variance: 0.20 },
    { name: 'Office Visit - Established', cpt: '99213', basePrice: 120, variance: 0.18 },
    { name: 'Annual Wellness Exam', cpt: '99387', basePrice: 250, variance: 0.15 },
    { name: 'Physical Therapy - Evaluation', cpt: '97161', basePrice: 220, variance: 0.25 },
    { name: 'Physical Therapy - Session', cpt: '97110', basePrice: 150, variance: 0.22 },
    { name: 'Blood Test - Basic Metabolic', cpt: '80048', basePrice: 85, variance: 0.20 },
    { name: 'Blood Test - Comprehensive', cpt: '80053', basePrice: 120, variance: 0.22 },
    { name: 'Lipid Panel', cpt: '80061', basePrice: 95, variance: 0.18 },
    { name: 'Hemoglobin A1C', cpt: '83036', basePrice: 65, variance: 0.15 },
    { name: 'TSH Test', cpt: '84443', basePrice: 75, variance: 0.18 },
    { name: 'Vitamin D Test', cpt: '82306', basePrice: 95, variance: 0.20 },
    { name: 'PSA Test', cpt: '84153', basePrice: 80, variance: 0.18 },
    { name: 'Echocardiogram', cpt: '93306', basePrice: 1400, variance: 0.30 },
    { name: 'Stress Test - Cardiac', cpt: '93015', basePrice: 950, variance: 0.28 },
    { name: 'Sleep Study', cpt: '95810', basePrice: 2200, variance: 0.35 },
    { name: 'Bone Density Scan', cpt: '77080', basePrice: 280, variance: 0.22 },
    { name: 'Allergy Testing - Skin', cpt: '95004', basePrice: 350, variance: 0.25 }
  ]

  const insuranceCarriers = [
    'Blue Cross Blue Shield',
    'UnitedHealthcare',
    'Cigna',
    'Aetna',
    'Humana',
    'Anthem',
    'Medicare',
    'Medicaid'
  ]

  const planTypes: Array<'PPO' | 'HMO' | 'EPO' | 'POS' | 'HDHP'> = ['PPO', 'HMO', 'EPO', 'POS', 'HDHP']

  const records: PricingRecord[] = []

  providers.forEach(provider => {
    const providerLocation = locations[Math.floor(Math.random() * locations.length)]
    
    procedures.forEach(procedure => {
      const shouldInclude = Math.random() > 0.3
      if (!shouldInclude) return

      const adjustedBasePrice = Math.round(procedure.basePrice * pricingMultiplier)
      const varianceFactor = 1 + (Math.random() - 0.5) * procedure.variance
      const negotiatedRate = Math.round(adjustedBasePrice * varianceFactor)
      
      const cashVariance = 0.85 + Math.random() * 0.3
      const cashPrice = Math.round(adjustedBasePrice * cashVariance)

      insuranceCarriers.forEach(carrier => {
        const shouldIncludePlan = Math.random() > 0.4
        if (!shouldIncludePlan) return

        const planType = planTypes[Math.floor(Math.random() * planTypes.length)]
        const networkStatus: 'in-network' | 'out-of-network' = Math.random() > 0.3 ? 'in-network' : 'out-of-network'
        
        const planVariance = networkStatus === 'in-network' 
          ? 0.85 + Math.random() * 0.15 
          : 1.15 + Math.random() * 0.35
        const planRate = Math.round(negotiatedRate * planVariance)

        records.push({
          id: crypto.randomUUID(),
          sourceId: sourceId,
          providerName: provider,
          procedureName: procedure.name,
          procedureCode: procedure.cpt,
          cptCode: procedure.cpt,
          negotiatedRate: planRate,
          cashPrice: cashPrice,
          insurancePlan: `${carrier} ${planType}`,
          insuranceCarrier: carrier,
          planType: planType,
          networkStatus: networkStatus,
          location: providerLocation,
          description: `${procedure.name} at ${provider}`
        })
      })

      records.push({
        id: crypto.randomUUID(),
        sourceId: sourceId,
        providerName: provider,
        procedureName: procedure.name,
        procedureCode: procedure.cpt,
        cptCode: procedure.cpt,
        negotiatedRate: negotiatedRate,
        cashPrice: cashPrice,
        networkStatus: 'not-applicable',
        location: providerLocation,
        description: `${procedure.name} at ${provider}`
      })
    })
  })

  const telehealthProviders = [
    'Teladoc Health',
    'Amwell Virtual Visits',
    'MDLIVE Online Care',
    'Doctor on Demand',
    'PlushCare Telehealth',
    'K Health Virtual Care',
    '98point6 Virtual Clinic',
    'Ro Telehealth'
  ]

  const telehealthProcedures = [
    { name: 'Telehealth Office Visit - New Patient', cpt: '99203', basePrice: 140, variance: 0.20 },
    { name: 'Telehealth Office Visit - Established', cpt: '99213', basePrice: 85, variance: 0.18 },
    { name: 'Telehealth Urgent Care Visit', cpt: '99214', basePrice: 110, variance: 0.22 },
    { name: 'Mental Health Counseling - Initial', cpt: '90791', basePrice: 200, variance: 0.20 },
    { name: 'Mental Health Counseling - Follow-up', cpt: '90834', basePrice: 135, variance: 0.18 },
    { name: 'Psychiatry Consultation', cpt: '90792', basePrice: 275, variance: 0.22 },
    { name: 'Medication Management - Telehealth', cpt: '99214', basePrice: 165, variance: 0.20 },
    { name: 'Behavioral Health Therapy', cpt: '90837', basePrice: 180, variance: 0.20 },
    { name: 'Nutrition Counseling - Virtual', cpt: '97802', basePrice: 115, variance: 0.18 },
    { name: 'Diabetes Education - Virtual', cpt: '98960', basePrice: 125, variance: 0.20 },
    { name: 'Chronic Care Management', cpt: '99490', basePrice: 75, variance: 0.15 },
    { name: 'Dermatology Consultation - Telehealth', cpt: '99202', basePrice: 145, variance: 0.20 },
    { name: 'Physical Therapy - Virtual Session', cpt: '97110', basePrice: 120, variance: 0.22 },
    { name: 'Occupational Therapy - Virtual', cpt: '97165', basePrice: 130, variance: 0.22 },
    { name: 'Lactation Consultation - Virtual', cpt: '99213', basePrice: 95, variance: 0.18 },
    { name: 'Smoking Cessation Counseling', cpt: '99406', basePrice: 70, variance: 0.15 },
    { name: 'Weight Management Consultation', cpt: '97804', basePrice: 105, variance: 0.18 },
    { name: 'Allergy Consultation - Virtual', cpt: '99203', basePrice: 155, variance: 0.20 },
    { name: 'Sleep Medicine Consultation', cpt: '99203', basePrice: 170, variance: 0.22 },
    { name: 'Pain Management Consultation', cpt: '99203', basePrice: 180, variance: 0.22 }
  ]

  telehealthProviders.forEach(provider => {
    telehealthProcedures.forEach(procedure => {
      const adjustedBasePrice = Math.round(procedure.basePrice * pricingMultiplier)
      const varianceFactor = 1 + (Math.random() - 0.5) * procedure.variance
      const negotiatedRate = Math.round(adjustedBasePrice * varianceFactor)
      
      const cashVariance = 0.85 + Math.random() * 0.3
      const cashPrice = Math.round(adjustedBasePrice * cashVariance)

      insuranceCarriers.forEach(carrier => {
        const shouldIncludePlan = Math.random() > 0.5
        if (!shouldIncludePlan) return

        const planType = planTypes[Math.floor(Math.random() * planTypes.length)]
        const networkStatus: 'in-network' | 'out-of-network' = Math.random() > 0.25 ? 'in-network' : 'out-of-network'
        
        const planVariance = networkStatus === 'in-network' 
          ? 0.85 + Math.random() * 0.15 
          : 1.15 + Math.random() * 0.35
        const planRate = Math.round(negotiatedRate * planVariance)

        records.push({
          id: crypto.randomUUID(),
          sourceId: sourceId,
          providerName: provider,
          procedureName: procedure.name,
          procedureCode: procedure.cpt,
          cptCode: procedure.cpt,
          negotiatedRate: planRate,
          cashPrice: cashPrice,
          insurancePlan: `${carrier} ${planType}`,
          insuranceCarrier: carrier,
          planType: planType,
          networkStatus: networkStatus,
          location: 'Telehealth - Virtual Visit',
          description: `${procedure.name} via telehealth with ${provider}`
        })
      })

      records.push({
        id: crypto.randomUUID(),
        sourceId: sourceId,
        providerName: provider,
        procedureName: procedure.name,
        procedureCode: procedure.cpt,
        cptCode: procedure.cpt,
        negotiatedRate: negotiatedRate,
        cashPrice: cashPrice,
        networkStatus: 'not-applicable',
        location: 'Telehealth - Virtual Visit',
        description: `${procedure.name} via telehealth with ${provider}`
      })
    })
  })

  return records
}
