# Insurance Eligibility Verification API

This module provides insurance eligibility verification functionality to automatically populate health plan details from basic policy information.

## Overview

In the real world, healthcare providers and patients can verify insurance coverage and benefits through several methods:

### Real-World Insurance Verification Methods

1. **EDI 270/271 Transactions (HIPAA Standard)**
   - Healthcare providers send EDI 270 (Eligibility Inquiry) transactions to insurance carriers
   - Carriers respond with EDI 271 (Eligibility Response) containing coverage details
   - Returns: Coverage status, deductibles, copays, coinsurance, out-of-pocket maximums, coverage dates

2. **Payer APIs (Modern Approach)**
   - Insurance carriers provide REST APIs for real-time eligibility verification
   - Examples: UnitedHealthcare UHOne, Anthem Gateway, Aetna Web Services
   - Authentication typically via OAuth 2.0
   - Returns similar data to EDI but in JSON/XML format

3. **Clearinghouse Services**
   - Third-party services (Waystar, Change Healthcare, Availity) aggregate multiple payers
   - Single integration point for providers to check eligibility across many carriers
   - Handle EDI translation and API normalization

4. **Insurance Card OCR + Lookup**
   - Scan insurance card to extract policy/group numbers
   - Use extracted data to query payer systems for full benefits

## Mock Implementation

This service (`insuranceAPI.ts`) simulates the EDI 270/271 or payer API workflow for demo purposes.

### What It Simulates

The mock service replicates real-world insurance verification by:

1. **Accepting Standard Identifiers**
   - Policy Number (Member ID on insurance card)
   - Group Number (Employer group identifier)
   - Insurance Carrier name
   - Optional: Patient name and DOB for verification

2. **Returning Comprehensive Benefit Details**
   - Deductibles (individual and family)
   - Deductible amounts already met (year-to-date)
   - Out-of-pocket maximums
   - Out-of-pocket amounts already met
   - Copays by service type (primary care, specialist, urgent care, ER)
   - Coinsurance percentage
   - Coverage period (start/end dates)

3. **Matching Logic**
   - Exact policy number match (simulating carrier lookup)
   - Carrier + group number match (for group plan lookup)
   - Fallback to dynamic plan generation for demo purposes

### Sample Plans

The service includes 6 pre-seeded insurance plans representing common scenarios:

1. **Blue Cross Blue Shield Gold PPO** - Mid-tier deductible, moderate copays
2. **UnitedHealthcare Silver HMO** - Higher deductible, higher copays
3. **Aetna Platinum EPO** - Low deductible, low copays (premium plan)
4. **Cigna Select Plus** - Balanced plan
5. **Humana Gold Plus HMO** - Medicare Advantage style benefits
6. **Kaiser Permanente Bronze HMO** - High deductible, higher cost-sharing

## Usage

### Basic Verification

```typescript
import { verifyInsuranceEligibility } from '@/services/insuranceAPI'

const response = await verifyInsuranceEligibility({
  policyNumber: 'BCBS123456789',
  groupNumber: 'GRP54321',
  insuranceCarrier: 'Blue Cross Blue Shield'
})

if (response.success && response.plan) {
  // Use response.plan to populate health plan details
  console.log(response.plan.deductible.individual) // 1500
  console.log(response.plan.copays.primaryCare) // 25
}
```

### Getting Sample Plans for Demo

```typescript
import { getSampleInsurancePlans } from '@/services/insuranceAPI'

const samplePlans = getSampleInsurancePlans()
// Returns array of 6 sample eligibility requests
```

### Error Handling

```typescript
const response = await verifyInsuranceEligibility({
  policyNumber: 'INVALID',
  insuranceCarrier: 'Unknown Carrier'
})

if (!response.success) {
  console.error(response.error)
  // User can fall back to manual entry
}
```

## Integration Points

### 1. Insurance Card Upload
When a patient uploads an insurance card photo:
1. OCR extracts policy number, group number, carrier name
2. Extracted data is passed to `verifyInsuranceEligibility()`
3. If successful, full plan details auto-populate
4. User reviews and saves

### 2. Manual Plan Entry
When a patient enters plan details manually:
1. User types policy number and carrier name
2. Clicks "Auto-Fill from Insurance" button
3. `verifyInsuranceEligibility()` is called
4. Plan details auto-fill if found
5. User can edit and save

### 3. Sample Plan Selection
For demo/testing purposes:
1. User clicks "Try Sample Plan"
2. Modal shows 6 realistic sample plans
3. Selecting one calls `verifyInsuranceEligibility()` with that sample
4. Plan loads instantly for demo

## Data Model

### EligibilityRequest
```typescript
interface EligibilityRequest {
  policyNumber: string        // Required: Member ID from card
  groupNumber?: string         // Optional: Employer group
  insuranceCarrier: string     // Required: Carrier name
  patientName?: string         // Optional: For verification
  dateOfBirth?: string         // Optional: For verification
}
```

### EligibilityResponse
```typescript
interface EligibilityResponse {
  success: boolean             // Whether verification succeeded
  plan?: Partial<HealthPlan>   // Plan details if successful
  error?: string               // Error message if failed
  verificationDate: string     // ISO timestamp of verification
}
```

## Real-World Integration Path

To connect to actual insurance carrier APIs in production:

1. **Choose Integration Method**
   - Direct payer APIs (requires contracts with each carrier)
   - Clearinghouse service (Waystar, Change Healthcare, Availity)
   - EDI gateway for 270/271 transactions

2. **Obtain Credentials**
   - Register as healthcare provider/vendor
   - Obtain API keys, OAuth credentials, or EDI submitter ID
   - Complete payer onboarding and testing

3. **Replace Mock Service**
   - Keep the same interface (`verifyInsuranceEligibility`)
   - Replace internal logic with actual API calls
   - Add authentication, rate limiting, caching
   - Handle real error cases (inactive coverage, invalid member, etc.)

4. **Add Real-Time Sync**
   - Periodic re-verification to detect plan changes
   - Real-time accumulator updates (deductible met, OOP met)
   - Claims feed integration for automatic tracking

## Security Considerations

When implementing real eligibility verification:

- **PHI Protection**: All patient data is Protected Health Information (HIPAA)
- **Encryption**: Use TLS 1.2+ for all API calls
- **Authentication**: OAuth 2.0, API keys stored in secure vault
- **Audit Logging**: Log all verification attempts for compliance
- **Data Minimization**: Only request/store necessary information
- **Consent**: Ensure patient authorization for coverage verification

## Performance Notes

Mock service includes artificial delays (1500ms) to simulate real API latency.

Real-world eligibility checks typically:
- EDI 270/271: 2-5 seconds (batch-oriented)
- Payer APIs: 500ms - 2 seconds (real-time)
- Clearinghouse: 1-3 seconds (depends on payer)

Consider implementing:
- Request caching (eligibility valid for 24 hours typically)
- Optimistic UI updates
- Background refresh for stale data
- Fallback to manual entry if verification fails
