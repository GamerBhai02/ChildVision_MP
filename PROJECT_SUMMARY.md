# ChildVision — Complete Project Summary

## 1. Project Overview
**ChildVision** is a multi-modal AI and visual education web platform built to monitor holistic growth, nutrition, behavioral development, and home safety for children aged **0–5 years (0–60 months)**. It unifies clinical pediatric standards (WHO MGRS Z-scores, WHO IYCF dietary diversity, MUAC cutoffs, CDC motor/language milestones, and WHO screen-time limits) into a single parent-and-toddler-friendly web application.

- **Live Deployment:** `https://child-vision-mp.vercel.app/`
- **Framework:** Next.js `16.2.10` (App Router, Turbopack), React `19.2.4`, TypeScript `5`
- **Backend & Auth:** Firebase Authentication + Cloud Firestore + Next.js Route Handlers
- **AI & Vision:** Google Gemini `2.0 Flash` (`@google/generative-ai`), Roboflow Serverless (`pallor-detection/3`), and deterministic clinical fallback engines
- **Anthropometrics:** `@pedi-growth/core` WHO LMS reference tables

---

## 2. Detailed Breakdown of All Implemented Modules

### A. Landing Page & Authentication
- **Landing Page (`src/app/page.tsx`):**
  - Hero section with 4-pillar holistic highlights (`WHO Z-Score Engine`, `Nutrition & Pallor AI`, `Visual Behavior Studio`, `Home Safety Academy`).
  - Detailed cards for all 4 modules and a 3-column audience section (**For Parents**, **For Toddlers**, **For Pediatricians**).
- **Authentication (`src/app/login/page.tsx`, `src/app/signup/page.tsx`, `src/lib/firebase.ts`):**
  - Email/password sign-up and sign-in via Firebase Auth.
  - Stores parent name, child name, biological sex, and date of birth in Firestore (`users` collection) and dynamically computes `childAgeMonths`.

### B. Dashboard Overview & Clinical Reporting (`src/app/dashboard/page.tsx`, `PediatricianReportModal.tsx`)
- **Composite Wellness Score:** Weighted circular progress ring derived from latest height, weight, and BMI Z-score deviations.
- **Live Metric Cards:** Latest Toddler Height (cm + percentile + Z-score), Weight (kg + percentile + Z-score), and Safety status.
- **Core Modules Navigation:** Active status badges linking directly to Modules 1–4.
- **Holistic Daily Highlights:** Quick-jump cards for daily play, home safety, and nutrition checks.
- **Pediatrician Clinical Summary Modal (`PediatricianReportModal.tsx`):** Aggregates child profile, Module 1 Z-scores/proportions, Module 2 pallor/diversity status, and Module 3/4 readiness into a clean **Print / Save as PDF** (`window.print()`) clinical report.

### C. Module 1 — Physical Growth Monitoring
- **Anthropometric Calculation (`src/lib/growth.ts`):** Computes Height-for-Age (HFA), Weight-for-Age (WFA), BMI-for-Age (BFA), Head Circumference-for-Age (HCFA), Weight-for-Length/Height (WFL), and Head-to-Height ratio, classifying results into WHO categories (`Normal`, `Stunted`, `Severely Stunted`, `Wasted`, `Overweight`, etc.).
- **Interactive WHO Growth Chart (`src/app/dashboard/GrowthChart.tsx`):**
  - Supports **Height**, **Weight**, **BMI**, and **Head Circumference** curves (`src/lib/whoCurves.ts`).
  - **Focused Age Zoom vs. Full 0–60m** toggle so measurements around the child's current age fill the viewport clearly.
  - **Interactive Point Inspector:** Hovering or tapping any point highlights it and displays Date, Age, Measurement, Percentile, Z-Score, and Status.
  - Shaded green **Healthy Zone (`-2` to `+2 SD`)**, 50th Median line, and `±3 SD` threshold lines with unclipped labels.
- **Growth Velocity & Proportions (`Module1And2VisualGuides.tsx`):**
  - Automatically calculates longitudinal **Height Velocity (cm/mo)** and **Weight Velocity (kg/mo)** between the two most recent measurements and flags slow velocity.
  - Displays WHO Z-score bands and age-based Head-to-Height ratios (`1:4` at 1y, `1:5` at 3y, `1:6` at 5y).
- **AI Pediatric Growth Coach (`/api/analyze-growth`):**
  - Uses **`gemini-2.0-flash`** with optional standing photo inspection for posture alignment and limb symmetry, plus automatic fallback to `generateFallbackClinicalAnalysis` if the API key is missing or unavailable.

### D. Module 2 — Nutritional Health Screening
- **Conjunctival Pallor Screening (`/api/detect-pallor`, `src/lib/nutrition.ts`):**
  - Sends compressed lower-eyelid photos to Roboflow (`pallor-detection/3`) with a **`gemini-2.0-flash`** vision fallback and clinical fallback to classify `Normal_Conjuctiva` vs. `Pale_Conjuctiva`.
- **Meal Logging & AI Nutrition Coach (`/api/analyze-nutrition`):**
  - Logs daily meals against the **8 WHO Food Groups** (Minimum Dietary Diversity target: `≥ 5/8` groups/day).
  - Cross-references Module 1 growth Z-scores + Module 2 pallor scans + last 5 days of meal logs using **`gemini-2.0-flash`** to detect combined risks (e.g., Wasting + Low Diversity, Pallor + Low Iron) and generate tailored toddler recipes.
- **WHO Dietary Diversity, MUAC & Deficiency Spotter (`Module1And2VisualGuides.tsx`):**
  - Visual 8-food-group grid, WHO MUAC cutoffs (`≥ 12.5 cm` Green, `11.5–12.4 cm` Yellow, `< 11.5 cm` Red), and a 4-card Clinical Visual Deficiency Spotter (Pallor, Oedema, Vitamin A eye clarity, Hair flag sign).

### E. Module 3 — Behavioral, Cognitive & Play Learning Studio (`Module3BehaviorEdu.tsx`)
Designed as a **zero-input visual training studio** for both parents and toddlers, with an **Audience Toggle** (`Parent + Child`, `Parent Guide`, `Kid Play Mode`) and browser `speechSynthesis` read-aloud cues:
1. **Gross Motor Milestone Journey (0–24m):** 6 interactive stages (`Tummy Time`, `Sitting`, `Crawling`, `Standing`, `Walking`, `Running`) with custom SVG posture diagrams, child play prompts, and parent coaching/watch signs.
2. **Emotion & Expression Mirror:** Interactive SVG faces (`Happy`, `Curious`, `Frustrated`, `Shy / Scared`, `Surprised`) teaching toddlers emotion naming and parents co-regulation.
3. **Attention & Gaze Training:** Interactive glowing star-tracker game paired with the parent 3-step joint-attention loop.
4. **Sound-Response & Language Play:** Tap-to-hear voice cards (`Name Response`, `Puppy Sound`, `Cow Sound`, `2-Word Phrase`).
5. **Developmental Play Stages:** Visual cards for `Solitary`, `Parallel`, `Symbolic / Pretend`, and `Cooperative` play.
6. **Language & Speech Ladder (0–36m):** Age-by-age speech expectations and parent expansion tips.
7. **Daily 10-Minute Parent-Child Routine:** 3-step tap-to-hear bonding routine.

### F. Module 4 — Visual Home Safety & Smart Environment Academy (`Module4SafetyEdu.tsx`)
Designed as a **zero-input visual safety academy** with an **Audience Toggle** (`Parent + Child`, `Parent Guide`, `Kid Safety Mode`) and voice cues:
1. **Interactive SVG Home Safety Map:** Clickable floor-plan zones (`Stairs & Balconies`, `Kitchen & Hot Stove`, `Electrical Outlets & Cords`, `Small Objects / Mouth Risk`, `Reading & Block Corner`) displaying kid-friendly "Stop vs. Safe" rules and parent prevention checklists.
2. **Safe Sleep Posture & Fall Prevention:** Custom SVG crib posture illustrations (`Supine ✅`, `Side ⚠️`, `Prone 🛑`) and toddler stair/fall rules.
3. **WHO Screen Limits & Brain-Boosting Swaps:** Age limits (`0 min` under 2y, `Max 60 min/day` for 2–5y) and tap-to-hear **Screen → Play** swaps (`Phone → Picture Book`, `TV → Wooden Blocks`, `Tablet → Sing & Clap`).
4. **Cognitive Stimulation Pyramid:** High / Medium / Low stimulation object tiers.
5. **Room-by-Room Quick Safety Audit:** Living Room, Bedroom/Crib, and Bathroom checklists.
6. **Spot Safe vs. Hazard! Tap Game:** Interactive 3-scenario tap-only quiz for toddlers and parents with instant audio/visual feedback.

---

## 3. API Routes Summary
| Route | Method | Primary Model / Service | Fallback |
| :--- | :--- | :--- | :--- |
| `/api/analyze-growth` | `POST` | Google `gemini-2.0-flash` | `generateFallbackClinicalAnalysis` |
| `/api/analyze-nutrition` | `POST` | Google `gemini-2.0-flash` | `generateFallbackNutritionAnalysis` |
| `/api/detect-pallor` | `POST` | Roboflow `pallor-detection/3` | `gemini-2.0-flash` Vision → Clinical mock |
