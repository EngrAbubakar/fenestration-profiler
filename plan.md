# Aluminum Profile Calculator Implementation Plan

The goal is to build a frontend application that calculates dimensions for aluminum profiles used in doors and windows. The application will take overall dimensions (width/height) and possibly configuration types (e.g., sliding, fixed, number of panels) to output specific cut lengths for various components.

## Scope Summary
- **Input:** Overall Width, Overall Height, Type (Window/Door), Number of Panels/Sashes.
- **Components to Calculate:**
  - Interlock
  - Lock stile
  - Side jamb
  - Top rail
  - Bottom rail
  - Top track
  - Bottom track
  - Glass dimensions
  - Top divider
  - Bottom divider
- **Output:** A list of profiles with their respective lengths and quantities.
- **Persistence:** Local-only (no database). Uses `localStorage` if saving calculations is requested later, but initially just a live calculator.

## Assumptions & Open Questions
- **Calculation Formulas:** Aluminum systems vary (e.g., Euro-groove, sliding systems, 70 series, etc.). Since no specific system was provided, I will implement a "Standard Sliding System" formula as a default, but make the logic modular so it can be adjusted.
- **Units:** Default to Millimeters (mm).
- **Number of Panels:** User needs to specify if it's a 2-track, 3-track, or specific sash count.

## Affected Areas
- **Frontend:** New UI components for inputs, a results table, and a "Profile System" configuration (optional/simplified).
- **Logic Layer:** A utility to handle the math based on input dimensions and system deductions.

## Phases

### Phase 1: Logic & Constants
- Define the standard deductions for common aluminum profiles.
- Create a `calculator.ts` utility that takes `width`, `height`, and `type` to return the profile list.
- **Owner:** `frontend_engineer`

### Phase 2: UI Components
- Build an input form using Shadcn components (`Input`, `Select`, `Label`).
- Create a results display using `Table` or `Card` list.
- **Owner:** `frontend_engineer`

### Phase 3: Integration & Refinement
- Connect the form state to the calculator logic.
- Add a "Print" or "Download" summary feature (using browser print styles).
- Improve UX with visual diagrams if possible (simple SVG or CSS representations).
- **Owner:** `frontend_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the calculation logic and the user interface.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3
- **Scope:** 
    - Create `src/lib/calculator-logic.ts` containing the formulas for the profiles mentioned.
    - Create a main application view in `src/App.tsx` (or a dedicated component).
    - Use `src/components/ui` components (Table, Input, Button, Card) to build the interface.
    - Include the following profiles: Interlock, Lock style, Sidejamb, Top rail, Bottom rail, Top track, Bottom track, Glass, Top divider, Bottom divider.
- **Files:** 
    - `src/lib/calculator-logic.ts`
    - `src/App.tsx`
    - `src/components/CalculatorForm.tsx` (if modularizing)
- **Depends on:** none
- **Acceptance criteria:**
    - User can enter Width and Height.
    - User can see a list of all 10+ profiles with calculated lengths.
    - The UI is responsive and clean.
    - Standard deductions (e.g., -40mm for rails, -10mm for glass gaps) are applied correctly.
