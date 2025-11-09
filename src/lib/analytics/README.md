# Reporting & Insights Dashboard

## Overview

The Reporting & Insights Dashboard provides healthcare administrators and financial navigators with comprehensive analytics to understand marketplace trends, patient affordability, and operational performance.

## Key Features

### 1. Marketplace Pricing Trends
- Historical price tracking by procedure and region
- Inflation-adjusted trends for common procedures
- Self-pay vs. insured pricing comparisons
- Carrier vs. health system rate discrepancies
- Source type comparison (employer, carrier, health system)

### 2. Patient Cost Insights
- Average out-of-pocket costs by plan type (PPO, HMO, HDHP, etc.)
- Deductible progress visualization
- Average billed vs. paid amounts by carrier
- Payment method distribution analysis
- Financial risk clustering (high/medium/low risk patients)

### 3. Operational Metrics
- Average time-to-bill (service → invoice)
- Average claim payment cycle time
- Claim denial and delay rates by carrier
- Cash flow forecasting (quarterly projections)
- Revenue leakage analysis (out-of-network care %)

### 4. Patient Behavior Analytics
- Most-searched procedures in cost estimator
- Search-to-view conversion rates
- Payment behavior distribution (on-time, delayed, delinquent)
- Charity care eligibility tracking
- Payment plan utilization rates

### 5. AI Insights Layer
- Natural language summaries of marketplace trends
- Operational efficiency recommendations
- Carrier performance analysis
- Patient affordability insights
- Predictive alerts for high denial rates, payment delays, and revenue leakage

## Data Sources

The dashboard integrates data from:
1. **Pricing Records** - From uploaded CSV files (employer, carrier, health system sources)
2. **Mock Billing Records** - Simulated EHR billing data with 500 sample records
3. **Cost Estimator Interactions** - User search behavior (300 sample interactions)
4. **Patient Financial Profiles** - Risk scores and payment history (200 sample profiles)

## Analytics Functions

Located in `/src/lib/analytics/`:

### `marketInsights.ts`
Core calculation functions:
- `calculateMarketplaceTrends()` - Price trends by procedure and region
- `calculatePatientCostInsights()` - Out-of-pocket costs by plan type
- `calculateOperationalMetrics()` - Billing cycle and claim performance
- `calculateCarrierPerformance()` - Payment speed and denial rates
- `calculateProcedurePopularity()` - Most-searched procedures
- `calculateRegionalComparisons()` - Regional price variations
- `calculateSourceTypeComparison()` - Pricing by source type
- `clusterPatientsByRisk()` - Financial risk distribution

### `mockBillingData.ts`
Mock data generators:
- `generateMockBillingRecords()` - Creates realistic billing transactions
- `generateMockCostEstimatorInteractions()` - Simulates user searches
- `generateMockPatientProfiles()` - Generates patient risk profiles

### `aiSummaries.ts`
AI-powered analysis:
- `generateMarketplaceSummary()` - LLM summary of pricing trends
- `generateOperationalSummary()` - LLM analysis of operational metrics
- `generateCarrierSummary()` - LLM insights on carrier performance
- `generatePatientAffordabilitySummary()` - LLM recommendations for patient support
- `generatePredictiveAlert()` - Automated alerts for anomalies
- `generateLocalInsights()` - Rule-based insights without LLM calls

## Usage

### Accessing the Dashboard
1. Switch to "Healthcare Worker" role in the app header
2. Navigate to the "Reporting & Insights" tab
3. Use filters to narrow analysis by region or date range
4. Click "Generate AI Insights" to create natural language summaries

### Exporting Reports
Click the "Export CSV" button on any tab to download:
- `pricing-trends.csv` - Procedure price changes
- `billing-summary.csv` - All billing transactions
- `carrier-performance.csv` - Carrier metrics

## Tab Structure

### Overview
High-level KPIs and AI-generated insights:
- Active data sources and record counts
- Average claim cycle time
- Denial rate
- Cash flow forecast
- Key insights with confidence scores

### Pricing Trends
Marketplace pricing analysis:
- Source type comparison
- Regional price variations
- Top price changes (up to 10 procedures)
- AI pricing analysis

### Patient Costs
Affordability and financial risk:
- Out-of-pocket costs by plan type
- Patient financial risk clusters
- Payment method distribution
- AI affordability analysis

### Operations
Revenue cycle and efficiency:
- Billing cycle metrics
- Claim performance (denial/delay rates)
- Revenue leakage tracking
- Carrier performance comparison
- AI operational analysis

### Behavior
Patient engagement patterns:
- Most-searched procedures
- Search conversion rates
- Payment behavior distribution
- Charity care eligibility
- Payment plan utilization

## Filters

### Region Filter
Select specific geographic area or "All Regions" to see aggregate data across all locations.

### Date Range Filter
Choose time period for trend analysis:
- Last 3 Months
- Last 6 Months
- Last 12 Months (default)
- Last 24 Months

## AI Insights

The dashboard uses the Spark LLM API to generate contextual insights. Click "Generate AI Insights" to create:
- 2-3 sentence summaries of key trends
- Actionable recommendations
- Predictive alerts for operational issues

AI summaries are generated using GPT-4o-mini for cost efficiency.

## Technical Implementation

### State Management
- Uses `useKV` hook for persistent data storage
- Billing records, interactions, and profiles are initialized once
- Dashboard analytics are computed in real-time using `useMemo` hooks

### Performance
- All calculations are memoized to prevent unnecessary recomputation
- Filters trigger recalculation only when values change
- Mock data is generated once and persisted

### Data Privacy
All mock data is randomly generated and does not represent real patients or healthcare transactions.

## Future Enhancements
- Interactive charts with D3.js or Recharts
- Drill-down capabilities for detailed analysis
- Custom date range picker
- Scheduled report generation
- Email alerts for critical thresholds
- Multi-facility comparison views
- Benchmark comparisons against industry standards
