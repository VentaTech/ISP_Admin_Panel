export const colors = {
// ----------------------------------------
// 1. CORE BRAND IDENTITY
// ----------------------------------------
brand: {
balticBlue: '#33658a', // Main Brand Color
porcelain: '#fbfef9', // Main App Background
},

// ----------------------------------------
// 2. INTERACTION (States & Hovers)
// ----------------------------------------
interaction: {
// Hover state for primary buttons (Darker Baltic)
primaryHover: '#254E6D', 
// Pressed/Active state (Even darker)
primaryActive: '#1A3C56', 
// Hover state for ghost/outlined buttons (Transparent Baltic)
secondaryHover: 'rgba(51, 101, 138, 0.08)', 
},

// ----------------------------------------
// 3. SURFACES (Cards, Modals, Sidebars)
// ----------------------------------------
surface: {
paper: '#FFFFFF', // Card backgrounds (Pure white to pop on Porcelain)
background: '#fbfef9', // Global background
subtle: '#F4F7F6', // Alternate background for sidebars/headers
},

// ----------------------------------------
// 4. BORDERS & DIVIDERS
// ----------------------------------------
border: {
// Very subtle border for Cards on Porcelain background
// (Crucial because Porcelain is so light, white needs help defining edges)
subtle: 'rgba(51, 101, 138, 0.12)', 
// Stronger border for Inputs or Active elements
focused: '#33658a', 
},

// ----------------------------------------
// 5. SHADOWS & DEPTH (The "Glow")
// ----------------------------------------
// We use RGBA here so shadows are tinted Blue, not dirty Black.
shadows: {
// Soft, diffuse shadow for Cards
card: '0px 4px 20px rgba(51, 101, 138, 0.08)',
// Stronger shadow for Dropdowns/Modals
dropdown: '0px 8px 30px rgba(26, 60, 86, 0.12)',
// The colored glow under the Primary Button
buttonGlow: '0px 4px 14px rgba(51, 101, 138, 0.4)',
},

// ----------------------------------------
// 6. TEXTOGRAPHY
// ----------------------------------------
text: {
primary: '#182C3A', // Almost Black (Navy tint) - Headlines
secondary: '#556977', // Slate Grey - Paragraphs
disabled: '#9BA6B0', // Disabled text
onPrimary: '#FFFFFF', // Text on top of Baltic Blue buttons
},

} as const;
