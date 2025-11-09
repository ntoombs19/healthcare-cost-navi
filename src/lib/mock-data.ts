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
    { name: 'MRI - Shoulder', cpt: '73221', basePrice: 2100, variance: 0.32 },
    { name: 'MRI - Cervical Spine', cpt: '72141', basePrice: 2350, variance: 0.32 },
    { name: 'MRI - Hip', cpt: '73721', basePrice: 2000, variance: 0.30 },
    { name: 'MRI - Ankle', cpt: '73721', basePrice: 1850, variance: 0.30 },
    { name: 'MRI - Cardiac', cpt: '75561', basePrice: 3200, variance: 0.38 },
    { name: 'MRI - Wrist', cpt: '73221', basePrice: 1900, variance: 0.30 },
    { name: 'MRI - Elbow', cpt: '73221', basePrice: 1950, variance: 0.30 },
    { name: 'MRI - Thoracic Spine', cpt: '72146', basePrice: 2300, variance: 0.32 },
    { name: 'MRI - Abdomen', cpt: '74181', basePrice: 2600, variance: 0.34 },
    { name: 'MRI - Pelvis', cpt: '72195', basePrice: 2500, variance: 0.33 },
    { name: 'CT Scan - Chest', cpt: '71250', basePrice: 1200, variance: 0.28 },
    { name: 'CT Scan - Abdomen', cpt: '74150', basePrice: 1400, variance: 0.30 },
    { name: 'CT Scan - Pelvis', cpt: '72192', basePrice: 1350, variance: 0.30 },
    { name: 'CT Scan - Brain', cpt: '70450', basePrice: 1500, variance: 0.32 },
    { name: 'CT Scan - Sinus', cpt: '70486', basePrice: 850, variance: 0.28 },
    { name: 'CT Scan - Spine', cpt: '72125', basePrice: 1450, variance: 0.30 },
    { name: 'CT Angiography - Heart', cpt: '75574', basePrice: 2800, variance: 0.35 },
    { name: 'CT Scan - Neck', cpt: '70491', basePrice: 1250, variance: 0.29 },
    { name: 'CT Scan - Extremity', cpt: '73700', basePrice: 1150, variance: 0.28 },
    { name: 'X-Ray - Chest', cpt: '71046', basePrice: 180, variance: 0.25 },
    { name: 'X-Ray - Hand', cpt: '73130', basePrice: 150, variance: 0.22 },
    { name: 'X-Ray - Foot', cpt: '73630', basePrice: 145, variance: 0.22 },
    { name: 'X-Ray - Knee', cpt: '73560', basePrice: 160, variance: 0.23 },
    { name: 'X-Ray - Shoulder', cpt: '73030', basePrice: 165, variance: 0.23 },
    { name: 'X-Ray - Spine (Lumbar)', cpt: '72100', basePrice: 195, variance: 0.25 },
    { name: 'X-Ray - Pelvis', cpt: '72170', basePrice: 175, variance: 0.24 },
    { name: 'X-Ray - Wrist', cpt: '73100', basePrice: 155, variance: 0.22 },
    { name: 'X-Ray - Ankle', cpt: '73600', basePrice: 150, variance: 0.22 },
    { name: 'X-Ray - Hip', cpt: '73501', basePrice: 180, variance: 0.24 },
    { name: 'X-Ray - Elbow', cpt: '73070', basePrice: 160, variance: 0.23 },
    { name: 'X-Ray - Ribs', cpt: '71100', basePrice: 190, variance: 0.25 },
    { name: 'X-Ray - Cervical Spine', cpt: '72040', basePrice: 185, variance: 0.24 },
    { name: 'Ultrasound - Abdomen', cpt: '76700', basePrice: 450, variance: 0.28 },
    { name: 'Ultrasound - Pelvis', cpt: '76856', basePrice: 420, variance: 0.27 },
    { name: 'Ultrasound - Obstetric', cpt: '76805', basePrice: 380, variance: 0.25 },
    { name: 'Ultrasound - Breast', cpt: '76641', basePrice: 395, variance: 0.26 },
    { name: 'Ultrasound - Thyroid', cpt: '76536', basePrice: 410, variance: 0.27 },
    { name: 'Ultrasound - Carotid Artery', cpt: '93880', basePrice: 520, variance: 0.28 },
    { name: 'Ultrasound - Renal', cpt: '76770', basePrice: 430, variance: 0.27 },
    { name: 'Ultrasound - Transvaginal', cpt: '76830', basePrice: 410, variance: 0.27 },
    { name: 'Ultrasound - Echocardiogram', cpt: '93306', basePrice: 1400, variance: 0.30 },
    { name: 'Ultrasound - Vascular', cpt: '93970', basePrice: 480, variance: 0.28 },
    { name: 'Mammogram - Screening', cpt: '77067', basePrice: 320, variance: 0.20 },
    { name: 'Mammogram - Diagnostic', cpt: '77066', basePrice: 420, variance: 0.22 },
    { name: 'Colonoscopy - Diagnostic', cpt: '45378', basePrice: 3200, variance: 0.40 },
    { name: 'Colonoscopy - with Biopsy', cpt: '45380', basePrice: 3800, variance: 0.42 },
    { name: 'Colonoscopy - with Polypectomy', cpt: '45385', basePrice: 4200, variance: 0.43 },
    { name: 'Upper Endoscopy', cpt: '43235', basePrice: 2900, variance: 0.38 },
    { name: 'Upper Endoscopy - with Biopsy', cpt: '43239', basePrice: 3400, variance: 0.40 },
    { name: 'Sigmoidoscopy - Flexible', cpt: '45330', basePrice: 1800, variance: 0.35 },
    { name: 'Bronchoscopy', cpt: '31622', basePrice: 3500, variance: 0.40 },
    { name: 'Cystoscopy', cpt: '52000', basePrice: 2200, variance: 0.35 },
    { name: 'Knee Arthroscopy', cpt: '29881', basePrice: 8500, variance: 0.45 },
    { name: 'Shoulder Arthroscopy', cpt: '29826', basePrice: 9200, variance: 0.45 },
    { name: 'Hip Replacement - Total', cpt: '27130', basePrice: 35000, variance: 0.35 },
    { name: 'Knee Replacement - Total', cpt: '27447', basePrice: 32000, variance: 0.38 },
    { name: 'Shoulder Replacement', cpt: '23472', basePrice: 28000, variance: 0.38 },
    { name: 'Spinal Disc Replacement', cpt: '22856', basePrice: 48000, variance: 0.42 },
    { name: 'Carpal Tunnel Release', cpt: '64721', basePrice: 4200, variance: 0.30 },
    { name: 'Trigger Finger Release', cpt: '26055', basePrice: 2800, variance: 0.28 },
    { name: 'Bunion Surgery', cpt: '28296', basePrice: 5500, variance: 0.35 },
    { name: 'Cataract Surgery', cpt: '66984', basePrice: 3600, variance: 0.25 },
    { name: 'LASIK Eye Surgery', cpt: '66999', basePrice: 2200, variance: 0.30 },
    { name: 'Retinal Detachment Repair', cpt: '67108', basePrice: 8500, variance: 0.38 },
    { name: 'Glaucoma Surgery', cpt: '66170', basePrice: 4800, variance: 0.32 },
    { name: 'Hernia Repair - Inguinal', cpt: '49505', basePrice: 6800, variance: 0.35 },
    { name: 'Hernia Repair - Umbilical', cpt: '49585', basePrice: 6200, variance: 0.34 },
    { name: 'Hernia Repair - Ventral', cpt: '49560', basePrice: 8900, variance: 0.38 },
    { name: 'Appendectomy - Laparoscopic', cpt: '44970', basePrice: 12000, variance: 0.40 },
    { name: 'Appendectomy - Open', cpt: '44950', basePrice: 14500, variance: 0.42 },
    { name: 'Gallbladder Removal', cpt: '47562', basePrice: 14500, variance: 0.42 },
    { name: 'Gastric Bypass Surgery', cpt: '43644', basePrice: 28000, variance: 0.45 },
    { name: 'Gastric Sleeve Surgery', cpt: '43775', basePrice: 25000, variance: 0.43 },
    { name: 'Hemorrhoidectomy', cpt: '46250', basePrice: 4500, variance: 0.32 },
    { name: 'Hysterectomy - Laparoscopic', cpt: '58570', basePrice: 16000, variance: 0.38 },
    { name: 'Hysterectomy - Abdominal', cpt: '58150', basePrice: 19000, variance: 0.40 },
    { name: 'Myomectomy - Fibroid Removal', cpt: '58545', basePrice: 14500, variance: 0.38 },
    { name: 'Endometrial Ablation', cpt: '58353', basePrice: 5200, variance: 0.32 },
    { name: 'Tubal Ligation', cpt: '58670', basePrice: 6500, variance: 0.33 },
    { name: 'C-Section Delivery', cpt: '59510', basePrice: 18000, variance: 0.35 },
    { name: 'Vaginal Delivery', cpt: '59400', basePrice: 10500, variance: 0.32 },
    { name: 'D&C Procedure', cpt: '59160', basePrice: 3800, variance: 0.30 },
    { name: 'IVF - In Vitro Fertilization', cpt: '58974', basePrice: 15000, variance: 0.40 },
    { name: 'Vasectomy', cpt: '55250', basePrice: 1200, variance: 0.25 },
    { name: 'Circumcision - Adult', cpt: '54161', basePrice: 2500, variance: 0.28 },
    { name: 'Prostate Biopsy', cpt: '55700', basePrice: 3200, variance: 0.32 },
    { name: 'Kidney Stone Removal', cpt: '50590', basePrice: 18500, variance: 0.42 },
    { name: 'Tonsillectomy', cpt: '42825', basePrice: 5200, variance: 0.30 },
    { name: 'Adenoidectomy', cpt: '42830', basePrice: 4800, variance: 0.30 },
    { name: 'Sinus Surgery - Endoscopic', cpt: '31237', basePrice: 7500, variance: 0.36 },
    { name: 'Septoplasty - Deviated Septum', cpt: '30520', basePrice: 6800, variance: 0.34 },
    { name: 'Tympanoplasty - Ear Drum Repair', cpt: '69631', basePrice: 5500, variance: 0.32 },
    { name: 'Thyroid Surgery - Partial', cpt: '60220', basePrice: 12500, variance: 0.38 },
    { name: 'Thyroid Surgery - Total', cpt: '60240', basePrice: 16500, variance: 0.40 },
    { name: 'Mastectomy - Simple', cpt: '19303', basePrice: 14000, variance: 0.38 },
    { name: 'Mastectomy - Radical', cpt: '19306', basePrice: 22000, variance: 0.42 },
    { name: 'Breast Reconstruction', cpt: '19357', basePrice: 18500, variance: 0.40 },
    { name: 'Lumpectomy - Breast', cpt: '19301', basePrice: 8500, variance: 0.35 },
    { name: 'Skin Lesion Removal - Simple', cpt: '11400', basePrice: 550, variance: 0.25 },
    { name: 'Skin Lesion Removal - Complex', cpt: '11600', basePrice: 1200, variance: 0.30 },
    { name: 'Mohs Surgery - Skin Cancer', cpt: '17311', basePrice: 2800, variance: 0.32 },
    { name: 'Cardiac Catheterization', cpt: '93458', basePrice: 18500, variance: 0.45 },
    { name: 'Coronary Artery Bypass', cpt: '33533', basePrice: 85000, variance: 0.40 },
    { name: 'Angioplasty - Coronary', cpt: '92928', basePrice: 28000, variance: 0.42 },
    { name: 'Pacemaker Insertion', cpt: '33206', basePrice: 42000, variance: 0.38 },
    { name: 'Defibrillator Implantation', cpt: '33249', basePrice: 58000, variance: 0.42 },
    { name: 'Heart Valve Replacement', cpt: '33405', basePrice: 95000, variance: 0.45 },
    { name: 'Carotid Endarterectomy', cpt: '35301', basePrice: 22000, variance: 0.40 },
    { name: 'Spinal Fusion - Lumbar', cpt: '22612', basePrice: 55000, variance: 0.45 },
    { name: 'Spinal Fusion - Cervical', cpt: '22551', basePrice: 52000, variance: 0.44 },
    { name: 'Laminectomy - Spinal', cpt: '63047', basePrice: 28000, variance: 0.42 },
    { name: 'Discectomy - Lumbar', cpt: '63030', basePrice: 18500, variance: 0.38 },
    { name: 'ACL Reconstruction', cpt: '29888', basePrice: 15000, variance: 0.40 },
    { name: 'Meniscus Repair', cpt: '29882', basePrice: 9500, variance: 0.38 },
    { name: 'Rotator Cuff Repair', cpt: '29827', basePrice: 12500, variance: 0.38 },
    { name: 'Achilles Tendon Repair', cpt: '27650', basePrice: 10500, variance: 0.38 },
    { name: 'Hip Arthroscopy', cpt: '29914', basePrice: 11500, variance: 0.40 },
    { name: 'Emergency Room Visit - Level 3', cpt: '99283', basePrice: 1200, variance: 0.45 },
    { name: 'Emergency Room Visit - Level 4', cpt: '99284', basePrice: 1800, variance: 0.50 },
    { name: 'Emergency Room Visit - Level 5', cpt: '99285', basePrice: 2800, variance: 0.55 },
    { name: 'Office Visit - New Patient', cpt: '99203', basePrice: 180, variance: 0.20 },
    { name: 'Office Visit - Established', cpt: '99213', basePrice: 120, variance: 0.18 },
    { name: 'Office Visit - Complex', cpt: '99214', basePrice: 220, variance: 0.22 },
    { name: 'Annual Wellness Exam', cpt: '99387', basePrice: 250, variance: 0.15 },
    { name: 'Preventive Visit - Child', cpt: '99383', basePrice: 180, variance: 0.18 },
    { name: 'Sports Physical', cpt: '99385', basePrice: 95, variance: 0.15 },
    { name: 'DOT Physical Exam', cpt: '99456', basePrice: 125, variance: 0.18 },
    { name: 'Physical Therapy - Evaluation', cpt: '97161', basePrice: 220, variance: 0.25 },
    { name: 'Physical Therapy - Session', cpt: '97110', basePrice: 150, variance: 0.22 },
    { name: 'Occupational Therapy - Session', cpt: '97165', basePrice: 160, variance: 0.23 },
    { name: 'Speech Therapy - Evaluation', cpt: '92523', basePrice: 210, variance: 0.25 },
    { name: 'Speech Therapy - Session', cpt: '92507', basePrice: 145, variance: 0.22 },
    { name: 'Chiropractic Adjustment', cpt: '98940', basePrice: 85, variance: 0.20 },
    { name: 'Acupuncture - Session', cpt: '97810', basePrice: 95, variance: 0.22 },
    { name: 'Massage Therapy - Medical', cpt: '97124', basePrice: 110, variance: 0.20 },
    { name: 'Blood Test - Basic Metabolic', cpt: '80048', basePrice: 85, variance: 0.20 },
    { name: 'Blood Test - Comprehensive', cpt: '80053', basePrice: 120, variance: 0.22 },
    { name: 'Complete Blood Count', cpt: '85025', basePrice: 55, variance: 0.18 },
    { name: 'Lipid Panel', cpt: '80061', basePrice: 95, variance: 0.18 },
    { name: 'Hemoglobin A1C', cpt: '83036', basePrice: 65, variance: 0.15 },
    { name: 'TSH Test', cpt: '84443', basePrice: 75, variance: 0.18 },
    { name: 'Vitamin D Test', cpt: '82306', basePrice: 95, variance: 0.20 },
    { name: 'Vitamin B12 Test', cpt: '82607', basePrice: 85, variance: 0.18 },
    { name: 'PSA Test', cpt: '84153', basePrice: 80, variance: 0.18 },
    { name: 'COVID-19 PCR Test', cpt: '87635', basePrice: 125, variance: 0.25 },
    { name: 'COVID-19 Antigen Test', cpt: '87426', basePrice: 75, variance: 0.22 },
    { name: 'Flu Test - Rapid', cpt: '87804', basePrice: 65, variance: 0.20 },
    { name: 'Strep Test - Rapid', cpt: '87880', basePrice: 45, variance: 0.18 },
    { name: 'Pregnancy Test - Blood', cpt: '84702', basePrice: 55, variance: 0.18 },
    { name: 'STD Panel - Comprehensive', cpt: '87491', basePrice: 185, variance: 0.25 },
    { name: 'Drug Screen - Urine', cpt: '80305', basePrice: 95, variance: 0.22 },
    { name: 'Urinalysis', cpt: '81001', basePrice: 35, variance: 0.15 },
    { name: 'Echocardiogram', cpt: '93306', basePrice: 1400, variance: 0.30 },
    { name: 'Echocardiogram - Transesophageal', cpt: '93312', basePrice: 2800, variance: 0.35 },
    { name: 'Stress Test - Cardiac', cpt: '93015', basePrice: 950, variance: 0.28 },
    { name: 'Holter Monitor - 24 Hour', cpt: '93224', basePrice: 420, variance: 0.25 },
    { name: 'EKG - Electrocardiogram', cpt: '93000', basePrice: 120, variance: 0.20 },
    { name: 'Pulmonary Function Test', cpt: '94010', basePrice: 280, variance: 0.24 },
    { name: 'Sleep Study', cpt: '95810', basePrice: 2200, variance: 0.35 },
    { name: 'Sleep Study - Home Based', cpt: '95800', basePrice: 850, variance: 0.28 },
    { name: 'EEG - Brain Wave Test', cpt: '95819', basePrice: 580, variance: 0.28 },
    { name: 'EMG - Nerve Conduction Study', cpt: '95886', basePrice: 720, variance: 0.30 },
    { name: 'Bone Density Scan', cpt: '77080', basePrice: 280, variance: 0.22 },
    { name: 'PET Scan - Whole Body', cpt: '78815', basePrice: 4500, variance: 0.38 },
    { name: 'Nuclear Stress Test', cpt: '78452', basePrice: 1850, variance: 0.32 },
    { name: 'Allergy Testing - Skin', cpt: '95004', basePrice: 350, variance: 0.25 },
    { name: 'Allergy Testing - Blood', cpt: '86003', basePrice: 420, variance: 0.26 },
    { name: 'Immunotherapy - Allergy Shots', cpt: '95115', basePrice: 65, variance: 0.18 },
    { name: 'Botox Injection - Migraine', cpt: '64615', basePrice: 850, variance: 0.28 },
    { name: 'Joint Injection - Steroid', cpt: '20610', basePrice: 320, variance: 0.25 },
    { name: 'Trigger Point Injection', cpt: '20552', basePrice: 180, variance: 0.22 },
    { name: 'IV Hydration Therapy', cpt: '96360', basePrice: 250, variance: 0.25 },
    { name: 'Chemotherapy Administration', cpt: '96413', basePrice: 1200, variance: 0.35 },
    { name: 'Radiation Therapy - Session', cpt: '77427', basePrice: 850, variance: 0.32 },
    { name: 'Dialysis - Hemodialysis', cpt: '90935', basePrice: 580, variance: 0.30 },
    { name: 'Blood Transfusion', cpt: '36430', basePrice: 2200, variance: 0.35 },
    { name: 'Wound Care - Debridement', cpt: '97597', basePrice: 280, variance: 0.25 },
    { name: 'Cast Application - Arm', cpt: '29075', basePrice: 320, variance: 0.24 },
    { name: 'Cast Application - Leg', cpt: '29405', basePrice: 420, variance: 0.26 },
    { name: 'Splint Application', cpt: '29105', basePrice: 180, variance: 0.22 },
    { name: 'Dental Cleaning - Routine', cpt: 'D1110', basePrice: 125, variance: 0.20 },
    { name: 'Dental Filling - Composite', cpt: 'D2391', basePrice: 280, variance: 0.25 },
    { name: 'Dental Crown', cpt: 'D2740', basePrice: 1200, variance: 0.30 },
    { name: 'Root Canal - Molar', cpt: 'D3330', basePrice: 1400, variance: 0.28 },
    { name: 'Tooth Extraction - Simple', cpt: 'D7140', basePrice: 220, variance: 0.25 },
    { name: 'Tooth Extraction - Surgical', cpt: 'D7210', basePrice: 450, variance: 0.30 },
    { name: 'Wisdom Tooth Removal', cpt: 'D7240', basePrice: 380, variance: 0.28 },
    { name: 'Dental Implant', cpt: 'D6010', basePrice: 2800, variance: 0.35 },
    { name: 'Teeth Whitening', cpt: 'D9972', basePrice: 450, variance: 0.30 },
    { name: 'Invisalign - Full Treatment', cpt: 'D8080', basePrice: 5500, variance: 0.35 },
    { name: 'Traditional Braces', cpt: 'D8080', basePrice: 4800, variance: 0.33 },
    { name: 'Eye Exam - Comprehensive', cpt: '92004', basePrice: 145, variance: 0.20 },
    { name: 'Contact Lens Fitting', cpt: '92310', basePrice: 95, variance: 0.18 },
    { name: 'Prescription Glasses', cpt: '92340', basePrice: 280, variance: 0.30 },
    { name: 'Hearing Test - Audiometry', cpt: '92557', basePrice: 185, variance: 0.22 },
    { name: 'Hearing Aid - Single', cpt: 'V5261', basePrice: 2200, variance: 0.35 }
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
    { city: 'Springfield', state: 'MO', zips: ['65807', '65810', '65804', '65802', '65809'] },
    { city: 'Nixa', state: 'MO', zips: ['65714'] },
    { city: 'Ozark', state: 'MO', zips: ['65721'] },
    { city: 'Republic', state: 'MO', zips: ['65738'] },
    { city: 'Branson', state: 'MO', zips: ['65616', '65615'] },
    { city: 'Joplin', state: 'MO', zips: ['64801', '64804'] }
  ]

  const records: PricingRecord[] = []

  providers.forEach(provider => {
    const providerLocation = locations[Math.floor(Math.random() * locations.length)]
    const providerZip = providerLocation.zips[Math.floor(Math.random() * providerLocation.zips.length)]
    const locationString = `${providerLocation.city}, ${providerLocation.state} ${providerZip}`
    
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
          location: locationString,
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
        location: locationString,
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
    { city: 'Kansas City', state: 'MO', zips: ['64111', '64108', '64109', '64110', '64114'] },
    { city: 'Independence', state: 'MO', zips: ['64050', '64052', '64055'] },
    { city: 'Lee\'s Summit', state: 'MO', zips: ['64063', '64064', '64081'] },
    { city: 'Blue Springs', state: 'MO', zips: ['64014', '64015'] },
    { city: 'Liberty', state: 'MO', zips: ['64068'] },
    { city: 'Overland Park', state: 'KS', zips: ['66204', '66212', '66223'] }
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
    { city: 'Columbia', state: 'MO', zips: ['65201', '65202', '65203'] },
    { city: 'Jefferson City', state: 'MO', zips: ['65101', '65109'] },
    { city: 'Rolla', state: 'MO', zips: ['65401'] },
    { city: 'Fulton', state: 'MO', zips: ['65251'] },
    { city: 'Moberly', state: 'MO', zips: ['65270'] },
    { city: 'Mexico', state: 'MO', zips: ['65265'] }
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
    { city: 'Fayetteville', state: 'AR', zips: ['72701', '72703', '72704'] },
    { city: 'Bentonville', state: 'AR', zips: ['72712', '72713'] },
    { city: 'Rogers', state: 'AR', zips: ['72756', '72758'] },
    { city: 'Springdale', state: 'AR', zips: ['72762', '72764'] },
    { city: 'Fort Smith', state: 'AR', zips: ['72901', '72903'] },
    { city: 'Siloam Springs', state: 'AR', zips: ['72761'] }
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
    { city: 'Tulsa', state: 'OK', zips: ['74133', '74114', '74105', '74145', '74135'] },
    { city: 'Broken Arrow', state: 'OK', zips: ['74012', '74014'] },
    { city: 'Owasso', state: 'OK', zips: ['74055'] },
    { city: 'Bartlesville', state: 'OK', zips: ['74003', '74006'] },
    { city: 'Claremore', state: 'OK', zips: ['74017', '74019'] },
    { city: 'Sand Springs', state: 'OK', zips: ['74063'] }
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
  locations: Array<{ city: string; state: string; zips: string[] }>,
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
    const providerZip = providerLocation.zips[Math.floor(Math.random() * providerLocation.zips.length)]
    const locationString = `${providerLocation.city}, ${providerLocation.state} ${providerZip}`
    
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
          location: locationString,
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
        location: locationString,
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
