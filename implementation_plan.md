# Implementation Plan - Worth The Swap

## Goal Description
Build "Worth The Swap", a community-driven platform for mindful spending. The site allows users to check if a hyped product is worth the money or if there are better alternatives ("Smart Swaps"). The request highlights a specific "high-end apothecary" aesthetic with warm neutrals, a dominant search interface, and specific interactive workflows.

## User Review Required
> [!IMPORTANT]
> **Tech Stack**: I am proposing **Vite + React** for this project. The requirements (real-time search, interactive multi-step workflows, dynamic state) strongly suggest a SPA (Single Page Application) framework rather than static HTML/JS.

> [!NOTE]
> **Design**: I will implement the requested color palette and typography using standard CSS Variables for easy key-wide theme management.
> - **Colors**: Cream (Base), Nude (Secondary), Muted Pink (Accent), Deep Royal Blue (Action), Dark Coffee (Text).
> - **Typography**: Montserrat (Headings), Open Sans (Body), Space Grotesk (Verdict Labels).

## Proposed Changes

### Project Structure
I will create a new directory `worth-the-swap` in `C:\Users\chira\.gemini\antigravity\scratch\`.

### Design System (`src/index.css`)
- Define CSS Variables for the palette.
- Import Fonts from Google Fonts.
- Global styles for "Subtle Drop Shadows" and "Increased White Space".

### Components
#### [NEW] `src/components/Navbar.jsx`
- Logo centered/placed strategically.
- Clean, minimal.

#### [NEW] `src/components/Hero.jsx`
- Main entry point.
- **Dominant Search Bar**: Large, high-contrast action color.

#### [NEW] `src/components/FeaturedHype.jsx`
- Carousel showing top searched products.

#### [NEW] `src/components/HowItWorks.jsx`
- 3-step guide with icons.

#### [NEW] `src/components/LivePulse.jsx`
- Stat counter for money saved.

#### [NEW] `src/components/NewThreadWizard.jsx`
- The 2-step process for adding items (Target -> Choice).

### Logic
- **Search Logic**: For this initial version, I will use valid mock data to demonstrate the "Found" vs "Not Found" scenarios.

## Verification Plan
### Automated Tests
- Build check: `npm run build` to ensure no errors.
- Lint check: `npm run lint`.

### Manual Verification
- **Visual Check**: Verify the "Warm Neutral" aesthetic and "Apothecary" vibe.
- **Workflow Check**:
    - Type "Dyson Airwrap" -> See dropdown.
    - Type "Unknown Item" -> See "Start Alternative Thread" button.
    - Click "Start Alternative Thread" -> Verify Step 1 & 2 UI.
