# Planning Guide

A healthcare cost transparency platform that aggregates and analyzes pricing data from employers, insurance carriers, and health systems, using AI to make complex medical pricing understandable and actionable for patients.

**Experience Qualities**:
1. **Trustworthy** - Healthcare finance is deeply personal; every interaction should feel secure, accurate, and reliable with clear data sourcing
2. **Clarifying** - Transform overwhelming CSV files and complex medical pricing into digestible insights that empower decision-making
3. **Supportive** - Guide users through intimidating healthcare cost navigation with AI assistance that feels like a knowledgeable ally

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - Handles multiple data sources (employer pricing, carrier directories, health system pricing), AI-powered analysis, data import/parsing, user-specific cost comparisons, and personalized recommendations

## Essential Features

### Data Import & Management
- **Functionality**: Upload and parse machine-readable pricing files (CSV, JSON) from employers, carriers, and health systems
- **Purpose**: Centralize fragmented healthcare pricing data into a unified, searchable database
- **Trigger**: User clicks "Import Data" and selects file source type
- **Progression**: Select source type → Upload file → AI validates/parses structure → Preview data summary → Confirm import → Data indexed and searchable
- **Success criteria**: Successfully parse 95%+ of standard transparency file formats; provide clear error messages for malformed data

### AI Cost Assistant
- **Functionality**: Natural language interface to query pricing data, explain costs, and compare options
- **Purpose**: Make complex medical pricing accessible without requiring healthcare finance expertise
- **Trigger**: User types question in chat interface or selects pre-built query templates
- **Progression**: Enter question → AI analyzes relevant data → Structured response with pricing breakdown → Suggest related queries → Save findings
- **Success criteria**: Return accurate, contextualized answers within 3 seconds; cite data sources; handle ambiguous medical terminology

### Provider & Procedure Search
- **Functionality**: Search for specific procedures, providers, or facilities with cost comparisons
- **Purpose**: Enable informed decision-making by surfacing actual pricing variations across providers
- **Trigger**: User enters procedure name, CPT code, or provider name
- **Progression**: Enter search term → AI disambiguates/suggests matches → Display results with cost ranges → Filter by location/network → View detailed breakdown
- **Success criteria**: Surface results from all imported data sources; show cost variations clearly; explain what's included in pricing

### Cost Comparison Tool
- **Functionality**: Side-by-side comparison of pricing for same procedure across providers/plans
- **Purpose**: Quantify potential savings and identify best value options
- **Trigger**: User selects multiple providers or adds items to comparison
- **Progression**: Select items to compare → View comparison matrix → AI highlights key differences → Show total cost estimates → Export or save comparison
- **Success criteria**: Account for insurance coverage, deductibles, and out-of-pocket maximums; clearly show all-in patient responsibility

### Data Source Management
- **Functionality**: Track imported data sources, update status, and manage data freshness
- **Purpose**: Maintain data accuracy and help users understand which employers/carriers are represented
- **Trigger**: Navigate to data sources dashboard
- **Progression**: View all sources → See import date/status → Update or re-import → Delete outdated sources → View coverage gaps
- **Success criteria**: Clear visibility into data recency; alert users when data is >90 days old

## Edge Case Handling

- **Malformed CSV Files**: AI attempts to detect structure and suggests column mappings; provides specific validation errors with line numbers
- **Missing Pricing Data**: Clearly indicate when pricing is unavailable for specific procedures; suggest alternatives or related codes with available data
- **Ambiguous Medical Terms**: AI offers disambiguation options (e.g., "MRI" → "MRI brain vs. MRI knee vs. MRI spine")
- **Conflicting Pricing**: When multiple sources show different prices for same service, display all with sources and explain potential reasons
- **Empty State**: Guide first-time users with sample data option and clear instructions on where to obtain transparency files
- **Large File Imports**: Show progress indicator; process in background; allow continued browsing during import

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
  - **Dialog**: Data import wizard, cost breakdown details, AI explanation overlays
  - **Card**: Provider results, pricing summaries, data source tiles with subtle shadow and hover lift
  - **Table**: Detailed pricing comparisons with sortable columns, sticky headers for long datasets
  - **Input**: Search bars with AI autocomplete, file upload zones with drag-and-drop
  - **Tabs**: Switch between "Search," "Compare," "Data Sources," "AI Assistant"
  - **Badge**: Data source labels (Employer/Carrier/Health System), status indicators (Fresh/Stale)
  - **Button**: Primary (Start Import, Ask AI), Secondary (Cancel, Clear), Ghost (Actions in tables)
  - **Skeleton**: Loading states during AI processing and data parsing
  - **Alert**: Data validation warnings, missing information notices
  - **Separator**: Visual division between cost components in breakdowns
  - **Tooltip**: Explain medical terminology, show full data source details on hover
  - **Progress**: File upload and parsing status
  - **Sheet**: Slide-in AI assistant panel from right side

- **Customizations**:
  - Custom file upload component with visual file type detection and validation preview
  - AI chat interface with streaming response support and citation links
  - Cost breakdown visualization showing insurance vs. patient responsibility with stacked bars
  - Provider map integration for geographic cost comparison (future enhancement)

- **States**:
  - Buttons: Default (solid), Hover (subtle lift + shadow), Active (slight press), Disabled (reduced opacity + no interaction)
  - Inputs: Default (border), Focus (blue ring + border color shift), Error (red border + icon), Success (green border + checkmark)
  - Cards: Default (subtle shadow), Hover (elevated shadow + border highlight), Selected (blue border + background tint)
  - Data import: Idle → Validating (spinner) → Processing (progress) → Success (checkmark animation) → Error (red alert)

- **Icon Selection**:
  - Upload / CloudArrowUp: Data import
  - MagnifyingGlass: Search procedures and providers
  - ChartBar: Cost comparisons
  - Sparkle / Stars: AI assistant features
  - Database: Data sources management
  - Warning / Info: Alerts and tooltips
  - Check / X: Validation states
  - ArrowsLeftRight: Comparison mode

- **Spacing**:
  - Page padding: `p-6` (24px) on mobile, `p-8` (32px) on desktop
  - Card padding: `p-6` (24px)
  - Section gaps: `gap-8` (32px) between major sections
  - Element gaps: `gap-4` (16px) within cards, `gap-2` (8px) for tight groups
  - Button padding: `px-4 py-2` (16px / 8px) for medium, `px-6 py-3` for large

- **Mobile**:
  - Stack comparison tables vertically as individual cards on mobile
  - Floating action button for AI assistant (opens as full-screen sheet on mobile vs. side panel on desktop)
  - Simplified search with filter drawer instead of sidebar
  - Touch-friendly 44px minimum tap targets for all interactive elements
  - Horizontal scroll for wide pricing tables with sticky first column
