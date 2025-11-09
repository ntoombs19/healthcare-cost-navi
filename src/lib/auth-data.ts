import type { Patient, HealthcareWorker } from './types'

export const SEED_PATIENT: Patient = {
  id: 'patient-john-doe',
  name: 'John Doe',
  email: 'johndoe@test.com',
  dateOfBirth: '1994-01-01',
  password: 'password123'
}

export const SEED_HEALTHCARE_WORKER: HealthcareWorker = {
  id: 'worker-jane-doe',
  name: 'Jane Doe',
  email: 'janedoe@test.com',
  password: 'password123'
}
