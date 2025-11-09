# Planning Guide

A healthcare cost transparency platform that aggregates and analyzes pricing data from employers, insurance carriers, and health systems, using AI to make complex medical pricing understandable and actionable for patients.

**Experience Qualities**:
1. **Trustworthy** - Healthcare finance is deeply personal; every interaction should feel secure, accurate, and reliable with clear data sourcing
2. **Clarifying** - Transform overwhelming CSV files and complex medical pricing into digestible insights that empower decision-making
3. **Supportive** - Guide users through intimidating healthcare cost navigation with AI assistance that feels like a knowledgeable ally

**Complexity Level**: Complex Application (advanced functionality, role-based experiences)
  - Dual experience model serving healthcare workers and patients with distinct feature sets, multiple data sources (employer pricing, carrier directories, health system pricing), AI-powered analysis, data import/parsing, cost comparisons, and personalized financial guidance

## Essential Features

### Authentication System
- **Functionality**: Secure login for patients and healthcare workers with separate login forms and seeded test accounts
- **Purpose**: Ensure data privacy and provide role-based access to appropriate features
- **Trigger**: User visits application without active session
- **Progression**: Select login type (Patient/Healthcare Worker) → Enter credentials → Validate → Access role-specific dashboard → Session persists → Sign out when done
- **Success criteria**: Successful authentication with test accounts; secure session persistence; clear user identification in header; graceful sign-out

### Dual Experience Architecture
- **Functionality**: Role-based interface switching between Healthcare Worker Portal and Patient Experience based on authenticated user
- **Purpose**: Serve distinct user needs - data management/analytics for workers, cost transparency/wellness for patients
- **Trigger**: User authenticates with patient or healthcare worker credentials
- **Progression**: Login → Interface loads role-appropriate view → Features filtered to role permissions → Data persists across sessions
- **Success criteria**: Automatic role detection from authentication; clear visual distinction between experiences; appropriate feature access per role

## Healthcare Worker Portal Features

### Automated Data Integration
- **Functionality**: Upload and parse machine-readable pricing files (CSV, JSON) from employers, carriers, and health systems
- **Purpose**: Centralize fragmented healthcare pricing data into a unified, searchable database for organizational analysis
- **Trigger**: Healthcare worker clicks "Import Data" and selects file source type
- **Progression**: Select source type → Upload file → AI validates/parses structure → Preview data summary → Confirm import → Data indexed and searchable
- **Success criteria**: Successfully parse 95%+ of standard transparency file formats; provide clear error messages for malformed data

### AI Financial Navigator (Worker)
- **Functionality**: Natural language interface for healthcare workers to analyze trends, generate reports, and query organizational pricing data
- **Purpose**: Enable data-driven decision making and financial planning for healthcare organizations
- **Trigger**: Healthcare worker opens AI Navigator panel and asks questions about data patterns, costs, or trends
- **Progression**: Ask question → AI analyzes all data sources → Generate insights with citations → Suggest follow-up analyses → Export findings
- **Success criteria**: Return accurate, contextualized answers with data source attribution; handle complex multi-source queries

### Reporting & Insights Dashboard
- **Functionality**: Comprehensive analytics dashboard with marketplace pricing trends, patient affordability metrics, operational performance, carrier analysis, and behavioral insights, enhanced with AI-generated summaries and predictive alerts
- **Purpose**: Provide healthcare administrators and financial navigators with data-driven insights to understand marketplace trends, identify revenue leakage, optimize operations, and support patient affordability programs
- **Trigger**: Navigate to Reporting & Insights tab in Healthcare Worker Portal
- **Progression**: Select filters (region, date range) → View overview metrics → Navigate analysis tabs (pricing trends, patient costs, operations, behavior) → Generate AI insights → Export reports as CSV → Share findings with stakeholders
- **Success criteria**: Real-time calculation of 20+ key metrics across 5 analytical categories; AI-generated natural language summaries; predictive alerts for denial rates, payment delays, and revenue leakage; CSV export functionality for all major reports; role-based access controls

## Patient Experience Features

### Transparent Cost Estimator
- **Functionality**: Search for specific procedures, providers, or facilities with transparent pricing from all data sources, with location-based filtering and pre-loaded sample data
- **Purpose**: Enable informed decision-making by surfacing actual pricing variations across providers and showing which services are closest to the patient
- **Trigger**: Patient enters procedure name, CPT code, or provider name in search; adds location via city/state or ZIP code
- **Progression**: Enter search term → View results with pricing and distance → Filter by source/location → Sort by cost or proximity → Add to comparison → Get AI explanation
- **Success criteria**: Surface results from all imported data sources; show cost variations and proximity clearly; easy filtering and sorting by price and distance; all regional sample data pre-loaded on app startup for instant searching

### Financial Wellness Tools
- **Functionality**: AI-powered explanations of healthcare costs, procedure breakdowns, and financial guidance; personal health insurance plan tracking with automatic verification
- **Purpose**: Demystify complex medical pricing, empower patients to understand their healthcare expenses, and provide easy access to insurance benefit details
- **Trigger**: Patient clicks "Explain" on any procedure, views Financial Wellness tab, or adds/manages their health insurance plan
- **Progression**: 
  - **Cost Explanation**: Request explanation → AI generates clear cost breakdown → Receive guidance on pricing factors → Save to wellness history → Access past explanations
  - **Plan Management**: Add plan via insurance card scan OR manual entry → Auto-fill benefits via eligibility verification API → Review deductibles, copays, OOP max → Track progress through plan year
- **Success criteria**: Plain-language explanations; actionable financial insights; persistent wellness history; accurate insurance benefit details auto-populated from carrier verification

### Communication and Follow-up (Compare Options)
- **Functionality**: Side-by-side comparison of pricing for same procedure across providers/plans with location and distance information alongside AI analysis
- **Purpose**: Quantify potential savings and identify best value options considering both price and proximity
- **Trigger**: Patient adds items to comparison from search results
- **Progression**: Add procedures to compare → View comparison grid with price and distance → Request AI analysis → Review savings potential and location trade-offs → Identify optimal option balancing cost and convenience
- **Success criteria**: Clear visualization of price differences and proximity; highlight potential savings; AI explains key differences including location considerations

## Edge Case Handling

- **Auto-Seeded Sample Data**: All regional sample data (Springfield MO, Kansas City, Columbia, Fayetteville, Tulsa) automatically loads on app initialization; no manual data loading required; instant search results from first use
- **Role Switching with Active Data**: Preserve all state (comparisons, chat history, searches) when switching between patient and worker experiences
- **Malformed CSV Files**: AI attempts to detect structure and suggests column mappings; provides specific validation errors with line numbers (worker portal only)
- **Missing Pricing Data**: Clearly indicate when pricing is unavailable for specific procedures; suggest alternatives or related codes with available data
- **Ambiguous Medical Terms**: AI offers disambiguation options (e.g., "MRI" → "MRI brain vs. MRI knee vs. MRI spine")
- **Conflicting Pricing**: When multiple sources show different prices for same service, display all with sources and explain potential reasons
- **Large File Imports**: Show progress indicator; process in background; allow continued browsing during import (worker portal only)
- **Patient Location Entry**: Patients can add location via free-text input supporting formats like "Seattle, WA", "New York", or "98101"; invalid formats prompt helpful examples
- **Distance Calculation Without Location**: When patient hasn't set location, distance indicators are hidden; all sorting and filtering still works based on price and other factors
- **Incomplete Provider Locations**: When provider location is missing or unparseable, show location as-is without distance calculation; don't exclude from results
- **Insurance Eligibility Verification**: 
  - **Success Path**: Policy number and carrier matched → Full benefits auto-populated → User reviews and confirms
  - **Partial Match**: Carrier recognized but policy not found → Generate realistic plan based on carrier patterns → User reviews and edits
  - **No Match**: Unrecognized carrier or invalid policy → Clear error message → User falls back to manual entry
  - **API Timeout**: Network or service delay → Show loading state → Timeout after 10s → Offer manual entry option
- **Sample Plans**: Demo users can load pre-configured realistic insurance plans to explore features without real data entry

## Design Direction

The design should evoke trust and competence—clinical clarity without sterility. Healthcare costs cause anxiety; the interface should feel calm, organized, and reassuring like a knowledgeable financial advisor. A minimal interface serves the complexity of the data, reducing cognitive load while surfacing critical information at the right moments.

## Color Selection

**Complementary** (Medical trust blue with warm accent for human touch)

The primary blue conveys medical professionalism and trustworthiness, while warm amber accents add approachability and highlight important financial insights without alarm.

- **Primary Color**: Deep Medical Blue `oklch(0.45 0.15 250)` - Conveys healthcare expertise, trust, and clinical authority
- **Secondary Colors**: 
  - Soft Slate `oklch(0.55 0.02 250)` - Supporting information, borders, subtle backgrounds
  - Light Background `oklch(0.98 0.005 250)` - Card and panel backgrounds maintaining subtle blue tint
- **Accent Color**: Warm Amber `oklch(0.70 0.15 65)` - Cost highlights, savings indicators, AI assistance markers, CTAs
- **Foreground/Background Pairings**:
  - Background (Light Blue-Gray `oklch(0.98 0.005 250)`): Dark Slate text `oklch(0.20 0.02 250)` - Ratio 14.8:1 ✓
  - Card (White `oklch(1 0 0)`): Dark Slate text `oklch(0.20 0.02 250)` - Ratio 16.5:1 ✓
  - Primary (Deep Blue `oklch(0.45 0.15 250)`): White text `oklch(1 0 0)` - Ratio 8.9:1 ✓
  - Secondary (Soft Slate `oklch(0.55 0.02 250)`): White text `oklch(1 0 0)` - Ratio 4.8:1 ✓
  - Accent (Warm Amber `oklch(0.70 0.15 65)`): Dark Slate text `oklch(0.20 0.02 250)` - Ratio 7.2:1 ✓
  - Muted (Light Gray `oklch(0.96 0.005 250)`): Medium Gray text `oklch(0.50 0.02 250)` - Ratio 5.9:1 ✓

## Font Selection

Typography should balance professional authority with approachability—clear enough for dense financial data yet warm enough to reduce anxiety. Inter provides excellent readability at small sizes for pricing tables while maintaining friendly curves at display sizes.

- **Typographic Hierarchy**:
  - H1 (Page Title): Inter SemiBold / 32px / -0.02em tracking / 1.2 line-height
  - H2 (Section Header): Inter SemiBold / 24px / -0.01em tracking / 1.3 line-height
  - H3 (Subsection): Inter Medium / 18px / 0em tracking / 1.4 line-height
  - Body (Content): Inter Regular / 15px / 0em tracking / 1.6 line-height
  - Small (Metadata): Inter Regular / 13px / 0.01em tracking / 1.5 line-height
  - Pricing (Cost Display): Inter SemiBold / 20px / -0.01em tracking / tabular-nums
  - Code (Data References): JetBrains Mono Regular / 14px / monospace for CPT codes and file names

## Animations

Animations should reassure and guide—subtle transitions that communicate system responsiveness and data relationships without drawing attention to themselves. Motion reinforces that the AI is thinking, data is loading, or comparisons are being made.

- **Purposeful Meaning**: Loading states use gentle pulse animations to convey AI processing; cost comparisons slide into view to show relational changes; success states use subtle scale to confirm actions
- **Hierarchy of Movement**: 
  - Critical: AI response generation (typing indicator with subtle pulse)
  - High: Data import progress (smooth progress bar with percentage)
  - Medium: Search results appearing (staggered fade-in from top)
  - Low: Hover states on cards (gentle lift with shadow)

## Component Selection

- **Components**:
  - **Button (Role Toggle)**: Patient/Healthcare Worker switcher in header with distinct visual states
  - **Dialog**: Data import wizard (worker portal), cost breakdown details
  - **Sheet**: AI Financial Navigator (worker), collapsible side panels
  - **Card**: Provider results, pricing summaries, data source tiles with subtle shadow and hover lift
  - **Table**: Detailed pricing comparisons with sortable columns, sticky headers for long datasets
  - **Input**: Search bars with AI autocomplete, file upload zones with drag-and-drop (worker portal)
  - **Tabs**: Worker portal (Data Integration, Reporting & Insights); Patient experience (Cost Estimator, Compare Options, Financial Wellness)
  - **Badge**: Data source labels (Employer/Carrier/Health System), status indicators (Fresh/Stale), comparison counts
  - **Skeleton**: Loading states during AI processing and data parsing
  - **Alert**: Data validation warnings, missing information notices, potential savings highlights
  - **Separator**: Visual division between cost components and experience sections
  - **Tooltip**: Explain medical terminology, show full data source details on hover
  - **Progress**: File upload and parsing status (worker portal)

- **Customizations**:
  - Custom role switcher in header with Patient/Healthcare Worker toggle
  - Dual-experience layout with distinct information architecture per role
  - Custom file upload component with visual file type detection and validation preview (worker portal)
  - AI chat interface with streaming response support and citation links (both experiences, different contexts)
  - Financial wellness history view showing past AI explanations (patient experience)
  - Cost breakdown visualization showing price variations with highlighting (patient experience)
  - Reporting dashboard with aggregate metrics and data quality monitoring (worker portal)

- **States**:
  - Role Toggle: Active role (solid primary), Inactive role (outline)
  - Buttons: Default (solid), Hover (subtle lift + shadow), Active (slight press), Disabled (reduced opacity + no interaction)
  - Inputs: Default (border), Focus (blue ring + border color shift), Error (red border + icon), Success (green border + checkmark)
  - Cards: Default (subtle shadow), Hover (elevated shadow + border highlight), Selected (blue border + background tint)
  - Data import: Idle → Validating (spinner) → Processing (progress) → Success (checkmark animation) → Error (red alert)
  - Experience Views: Patient (search-focused, wellness-oriented) vs. Worker (data-focused, analytics-oriented)

- **Icon Selection**:
  - User: Patient role indicator
  - Users: Healthcare Worker role indicator
  - Upload / CloudArrowUp: Data import (worker portal)
  - MagnifyingGlass: Search procedures and providers (patient)
  - ArrowsLeftRight: Comparison mode (patient)
  - Heart: Financial wellness tools (patient)
  - Sparkle: AI assistant features (both experiences)
  - Database: Data sources management (worker portal)
  - ChartBar: Reporting and insights (worker portal)
  - MapPin: Provider location display
  - NavigationArrow: Distance indicator from patient location
  - Warning / Info: Alerts and tooltips
  - Check / X: Validation states

- **Spacing**:
  - Page padding: `p-6` (24px) on mobile, `p-8` (32px) on desktop
  - Card padding: `p-6` (24px)
  - Section gaps: `gap-8` (32px) between major sections
  - Element gaps: `gap-4` (16px) within cards, `gap-2` (8px) for tight groups
  - Button padding: `px-4 py-2` (16px / 8px) for medium, `px-6 py-3` for large
  - Experience headers: `mb-6` (24px) separation from content

- **Mobile**:
  - Role switcher remains accessible in header on all screen sizes
  - Stack comparison tables vertically as individual cards on mobile
  - Tab labels truncate on mobile (e.g., "Cost Estimator" → "Search")
  - Simplified search with filter drawer instead of sidebar
  - Touch-friendly 44px minimum tap targets for all interactive elements
  - Horizontal scroll for wide pricing tables with sticky first column
  - Full-screen sheets for AI assistants on mobile devices
