# ChildVision: A Multi-Modal AI System for Holistic Growth & Developmental Monitoring in Toddlers

ChildVision is a holistic, parent-and-toddler-facing AI screening and visual learning platform designed to support early detection of growth deviations, nutritional deficiencies, developmental milestones, and home safety risks in children aged **0 to 5 years (0–60 months)**.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Vanilla CSS**, **Firebase Auth & Firestore**, **Roboflow Inference**, and **Google Gemini 2.0 Flash** (with deterministic clinical fallbacks).

---

## 🌟 Core Modules & Features

### 🏠 Landing Page & Portal Overview
- **Flagship Landing Page** (`src/app/page.tsx`): Showcases the 4-pillar holistic architecture, target audiences (Parents, Toddlers, Pediatricians), and direct portal access.
- **Firebase Cloud Auth & Profiles** (`src/app/login`, `src/app/signup`, `src/lib/firebase.ts`): Parent registration and login with toddler profile storage (name, sex, date of birth) and automatic age-in-months calculation.
- **Dashboard Overview & Pediatrician Report** (`src/app/dashboard/page.tsx`, `src/app/dashboard/PediatricianReportModal.tsx`): Composite Wellness Score ring, latest height/weight/safety metrics, active module status cards, daily holistic highlights, and a **Print / Save as PDF Pediatrician Clinical Summary** modal.

### 📈 Module 1 — Physical Growth Monitoring
- **WHO Z-Score & Percentile Engine** (`src/lib/growth.ts`, `src/lib/whoCurves.ts`): Computes Weight-for-Age (WAZ), Height-for-Age (HAZ), BMI-for-Age (BAZ), Head Circumference-for-Age (HCZ), Weight-for-Length/Height (WFL/WFH), and Head-to-Height ratios using `@pedi-growth/core`.
- **Interactive WHO Growth Chart** (`src/app/dashboard/GrowthChart.tsx`): Custom SVG percentile chart with **Focused Age Zoom vs. Full 0–60m** toggle, shaded `-2` to `+2 SD` Healthy Corridor, hover/tap **Point Inspector**, and color-coded legend.
- **Growth Velocity & Reference Guide** (`src/app/dashboard/Module1And2VisualGuides.tsx`): Automatic longitudinal growth velocity calculation (cm/mo & kg/mo), Z-score bands, and age-based head-to-body proportion cards.
- **Gemini 2.0 Flash Growth Coach** (`/api/analyze-growth`): Evaluates longitudinal timelines and optional standing photos for posture/symmetry, with a clinical fallback if no API key is present.

### 🥗 Module 2 — Nutritional Health Screening
- **Conjunctival Pallor Screening** (`/api/detect-pallor`): Uses Roboflow's `pallor-detection` model with a **Gemini 2.0 Flash Vision** fallback (and clinical fallback) to screen lower-eyelid images for anemia indicators.
- **Meal Logging & AI Dietitian** (`/api/analyze-nutrition`, `src/lib/nutrition.ts`): Tracks daily meals against the **WHO 8-Food-Group Minimum Dietary Diversity (MDD)** standard and cross-references growth & pallor data using **Gemini 2.0 Flash** to generate tailored toddler recipes.
- **Dietary Diversity, MUAC & Deficiency Spotter** (`src/app/dashboard/Module1And2VisualGuides.tsx`): Visual 8-food-group guide, WHO MUAC cutoffs (`≥ 12.5 cm`, `11.5–12.4 cm`, `< 11.5 cm`), and clinical visual deficiency cues.

### 🧠 Module 3 — Behavioral, Cognitive & Play Learning Studio (Zero-Input Visual)
- **Audience Switcher** (`src/app/dashboard/Module3BehaviorEdu.tsx`): Toggle between **Parent + Child**, **Parent Guide**, and **Kid Play Mode**—no forms or text inputs required.
- **Gross Motor Milestone Journey (0–24m)**: Interactive stages (`Tummy Time`, `Sitting`, `Crawling`, `Standing`, `Walking`, `Running`) with custom SVG posture illustrations, toddler play cues (with `speechSynthesis` read-aloud), and parent watch signs.
- **Emotion & Expression Mirror**: Interactive SVG emotion faces (`Happy`, `Curious`, `Frustrated`, `Shy / Scared`, `Surprised`) for toddler emotion recognition and parent co-regulation coaching.
- **Attention & Gaze Star-Tracker**: Tap-to-move glowing star game paired with the parent 3-step joint-attention loop.
- **Sound-Response, Play Stages & Language Ladder**: Tap-to-hear animal/phrase cards, `Solitary` → `Cooperative` play stage cards, a `0–36m` Speech Ladder, and a 10-minute daily bonding routine.

### 🛡️ Module 4 — Visual Home Safety & Smart Environment Academy (Zero-Input Visual)
- **Interactive SVG Home Safety Map** (`src/app/dashboard/Module4SafetyEdu.tsx`): Clickable room zones (`Stairs & Balconies`, `Kitchen & Hot Stove`, `Electrical Outlets`, `Small Objects / Mouth Risk`, `Reading & Block Corner`) with kid-friendly "Stop vs. Safe" voice rules and parent prevention checklists.
- **Safe Sleep Posture & Fall Prevention**: Visual SVG crib posture comparison (`Supine ✅`, `Side ⚠️`, `Prone 🛑`) and toddler fall-prevention rules.
- **WHO Screen Limits & Cognitive Swaps**: Age-based screen limits (`0 min` under 2y, `Max 60 min/day` for 2–5y), **Screen → Play** swap cards, a **Cognitive Stimulation Pyramid**, a **Room-by-Room Safety Audit**, and a tap-only **Spot Safe vs. Hazard!** mini-game.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ and npm v9+
- A Firebase project ([Firebase Console](https://console.firebase.google.com/)) with **Email/Password Auth** and **Cloud Firestore** enabled
- (Optional) A Google Gemini API Key ([Google AI Studio](https://aistudio.google.com/))

### Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

GEMINI_API_KEY=your_gemini_api_key
```

### Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Production Build
```bash
npm run build
npm start
```

---

## 📂 Project Structure

```text
ChildVision_MP/
├── PROJECT_SUMMARY.md                       # Detailed technical & functional project summary
├── README.md                                # Setup, architecture, and feature documentation
└── src/
    ├── lib/
    │   ├── firebase.ts                      # Firebase Auth & Firestore initialization
    │   ├── growth.ts                        # WHO Z-score calculations & Firestore growth CRUD
    │   ├── nutrition.ts                     # Eyelid pallor & meal diversity Firestore CRUD
    │   └── whoCurves.ts                     # WHO LMS reference curve generator (0–60m)
    └── app/
        ├── page.tsx                         # Main landing page
        ├── globals.css                      # Dark glassmorphic design system
        ├── login/page.tsx                   # Parent sign-in
        ├── signup/page.tsx                  # Parent & toddler registration
        ├── api/
        │   ├── analyze-growth/route.ts      # Gemini 2.0 Flash + clinical fallback growth coach
        │   ├── analyze-nutrition/route.ts   # Gemini 2.0 Flash + clinical fallback nutrition coach
        │   └── detect-pallor/route.ts       # Roboflow + Gemini 2.0 Flash vision pallor screening
        └── dashboard/
            ├── page.tsx                     # Main dashboard shell, Overview, Module 1 & 2 workflows
            ├── GrowthChart.tsx              # Interactive WHO SVG growth chart with age zoom
            ├── Module1And2VisualGuides.tsx  # Growth velocity, proportions, MDD & deficiency guides
            ├── Module3BehaviorEdu.tsx       # Zero-input visual behavioral & cognitive studio
            ├── Module4SafetyEdu.tsx         # Zero-input visual home safety & environment academy
            └── PediatricianReportModal.tsx  # Print / PDF-ready clinical summary modal
```
