# Planning Guide

A cryptocurrency payment gateway demo that simulates the transaction flow for accepting crypto payments with cryptocurrency selection, network selection, QR code generation, processing simulation, and success confirmation.

**Experience Qualities**:
1. **Professional** - Clean, trustworthy interface inspired by established exchanges like Binance that instills confidence in financial transactions
2. **Streamlined** - Clear, step-by-step flow that guides users through the payment process without confusion
3. **Modern** - Contemporary fintech aesthetic with smooth transitions and polished micro-interactions

**Complexity Level**: Light Application (multiple features with basic state)
This is a multi-step transaction flow demo with form inputs, state management, QR code generation, and simulated async processing.

## Essential Features

### Transaction Form
- **Functionality**: Input form for cryptocurrency, network selection, and amount
- **Purpose**: Collect payment details for processing
- **Trigger**: User lands on application
- **Progression**: Select cryptocurrency → Choose network → Enter amount → Generate payment QR
- **Success criteria**: Form validates inputs and displays appropriate networks per currency

### QR Code Generation
- **Functionality**: Generate scannable QR code with wallet address
- **Purpose**: Provide easy mobile wallet scanning for payment
- **Trigger**: User completes form and clicks "Generate Payment"
- **Progression**: Form submission → QR code display → Address shown → Copy button available
- **Success criteria**: QR code displays correctly with valid-looking wallet address

### Transaction Processing Simulation
- **Functionality**: Animated loading state simulating blockchain confirmation
- **Purpose**: Demonstrate real-world transaction waiting period
- **Trigger**: User proceeds from QR code screen
- **Progression**: Click confirm → Processing animation (3-4 seconds) → Success screen
- **Success criteria**: Smooth transition with progress indication

### Success Confirmation
- **Functionality**: Success screen with transaction details
- **Purpose**: Confirm completed transaction with summary
- **Trigger**: Processing simulation completes
- **Progression**: Display confirmation → Show transaction ID → Option to create new transaction
- **Success criteria**: All transaction details displayed accurately

## Edge Case Handling
- **Network Mismatch**: Only display valid networks for selected cryptocurrency
- **Empty Form**: Disable submit button until all required fields completed
- **Invalid Amount**: Validate positive numbers with proper decimal places
- **Copy Failure**: Provide visual feedback for address copy action
- **Browser Back**: Maintain state or reset appropriately when navigating

## Design Direction
The design should feel professional, secure, and cutting-edge - evoking confidence through clean lines, strategic use of crypto-themed accent colors, and smooth transitions that mirror the polished experience of major exchanges like Binance.

## Color Selection
Triadic color scheme with crypto-finance theming - using deep navy as foundation, vibrant yellow-gold as primary action color (evoking Bitcoin and prosperity), and electric blue accents.

- **Primary Color**: Golden Yellow `oklch(0.82 0.15 95)` - Represents value, prosperity, and Bitcoin heritage; used for primary CTAs and success states
- **Secondary Colors**: Deep Navy `oklch(0.20 0.05 255)` for cards and surfaces; Electric Blue `oklch(0.65 0.18 245)` for informational elements
- **Accent Color**: Vibrant Yellow-Gold `oklch(0.85 0.18 90)` - High-energy highlight for active states, hover effects, and attention-grabbing elements
- **Foreground/Background Pairings**:
  - Background (Deep Space `oklch(0.12 0.02 255)`): Light Gray text `oklch(0.95 0 0)` - Ratio 15.2:1 ✓
  - Card (Navy `oklch(0.20 0.05 255)`): White text `oklch(0.98 0 0)` - Ratio 12.8:1 ✓
  - Primary (Golden Yellow `oklch(0.82 0.15 95)`): Dark Navy text `oklch(0.15 0.05 255)` - Ratio 11.4:1 ✓
  - Secondary (Medium Navy `oklch(0.28 0.06 250)`): White text `oklch(0.98 0 0)` - Ratio 9.2:1 ✓
  - Accent (Vibrant Gold `oklch(0.85 0.18 90)`): Dark text `oklch(0.15 0.05 255)` - Ratio 12.1:1 ✓
  - Muted (Slate `oklch(0.25 0.03 255)`): Light Gray `oklch(0.75 0.02 255)` - Ratio 7.8:1 ✓

## Font Selection
Use Inter for its exceptional readability at all sizes and modern, professional character that suits financial applications perfectly.

- **Typographic Hierarchy**:
  - H1 (Page Title): Inter Bold/32px/tight letter-spacing (-0.02em)
  - H2 (Section Headers): Inter Semibold/24px/tight letter-spacing (-0.01em)
  - H3 (Card Titles): Inter Semibold/18px/normal letter-spacing
  - Body (Form Labels, Text): Inter Regular/15px/relaxed line-height (1.6)
  - Small (Helper Text): Inter Regular/13px/normal with muted color
  - Mono (Addresses, IDs): Inter Regular/14px for technical data display

## Animations
Animations should feel smooth and purposeful, reinforcing trust through polished transitions while providing clear feedback - subtle on form interactions, more pronounced during key moments like QR generation and success confirmation.

- **Purposeful Meaning**: Motion communicates progress through the payment flow, with expanding animations for QR code reveal and gentle pulsing during transaction processing to maintain user confidence
- **Hierarchy of Movement**: Form inputs receive subtle focus animations; the QR code generation deserves a satisfying scale-in reveal; processing states use continuous motion to indicate activity; success confirmation includes a celebratory but refined animation

## Component Selection
- **Components**: 
  - Card for containing form sections and QR display with subtle shadow and border
  - Select dropdowns for cryptocurrency and network choice with custom styling
  - Input for amount entry with proper number formatting
  - Button with distinct primary/secondary variants and loading states
  - Progress indicator or Skeleton for processing simulation
  - Badge for network tags and status indicators
  - Separator for visual section division
  - Alert for displaying wallet addresses and important information
  
- **Customizations**: 
  - Custom QR code display area with copy-to-clipboard functionality
  - Animated success icon (checkmark) with circle animation
  - Custom loading spinner with crypto-themed styling
  - Transaction detail list component for success screen
  
- **States**: 
  - Buttons: Default state with gold background, hover with brightness increase, active with slight scale-down, disabled with reduced opacity and no interaction
  - Inputs: Default with subtle border, focus with accent border and glow, error with red border and message, success with green checkmark
  - Select: Closed state, open with dropdown animation, selected item highlighted
  
- **Icon Selection**: 
  - Currency symbols (Bitcoin, Ethereum icons) from Phosphor
  - QrCode for QR display section
  - Copy for clipboard action
  - CheckCircle for success confirmation
  - ArrowRight for progression between steps
  - Network/Globe for network selection
  
- **Spacing**: 
  - Container padding: p-6 (24px) for cards on mobile, p-8 (32px) on desktop
  - Form field spacing: gap-6 (24px) between major sections
  - Input internal padding: p-3 (12px)
  - Button padding: px-6 py-3 for primary actions
  - Section margins: mb-8 (32px) between major UI sections
  
- **Mobile**: 
  - Stack form fields vertically on mobile with full width
  - Reduce card padding to p-4 on small screens
  - Make QR code responsive (max 280px on mobile, 320px on desktop)
  - Bottom-fixed action buttons on mobile for easy thumb access
  - Collapse complex select dropdowns into mobile-optimized pickers
  - Single column layout for all content below 768px breakpoint
