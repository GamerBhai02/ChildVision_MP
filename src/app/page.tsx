import Link from "next/link";
import {
  Activity,
  Heart,
  Brain,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Baby,
  Users,
  Stethoscope,
  Eye,
  Volume2,
  Ruler,
  Utensils,
} from "lucide-react";

export default function LandingPage() {
  return (
    <>
      {/* Navigation Header */}
      <header className="landing-header">
        <div className="logo-container" id="landing-logo">
          <Activity className="logo-icon" />
          <span>
            Child<span className="text-gradient-purple">Vision</span>
          </span>
        </div>
        <nav className="nav-actions">
          <Link href="#features" className="nav-link">
            Modules
          </Link>
          <Link href="#audience" className="nav-link">
            For Families
          </Link>
          <Link href="/login" className="nav-link" id="nav-login-btn">
            Sign In
          </Link>
          <Link href="/signup" className="btn btn-primary" id="nav-signup-btn">
            Get Started <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="hero-section">
        <div className="hero-tagline">
          <Sparkles size={14} />
          Multi-Modal AI + Visual Parent &amp; Toddler Learning Platform
        </div>

        <h1 className="hero-title">
          Holistic Growth &amp;{" "}
          <span className="text-gradient-rainbow">Developmental AI</span> for
          Toddlers
        </h1>

        <p className="hero-subtitle">
          One unified platform combining WHO physical growth tracking,
          nutritional &amp; anemia screening, interactive behavioral &amp;
          cognitive training, and visual home-safety education for both parents
          and children (ages 0–5).
        </p>

        <div className="hero-actions">
          <Link href="/signup" className="btn btn-primary" id="hero-cta-signup">
            Create Free Account <ArrowRight size={18} />
          </Link>
          <Link
            href="/login"
            className="btn btn-secondary"
            id="hero-cta-login"
          >
            Access Dashboard
          </Link>
        </div>

        {/* Holistic Highlights Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            width: "100%",
            marginTop: "1.5rem",
          }}
        >
          {[
            {
              icon: <Ruler size={18} style={{ color: "#a78bfa" }} />,
              label: "WHO Z-Score Engine",
              sub: "0–60m Height, Weight & BMI",
            },
            {
              icon: <Utensils size={18} style={{ color: "#22d3ee" }} />,
              label: "Nutrition & Pallor AI",
              sub: "Conjunctiva, MUAC & Meals",
            },
            {
              icon: <Volume2 size={18} style={{ color: "#f472b6" }} />,
              label: "Visual Behavior Studio",
              sub: "Milestones, Emotions & Play",
            },
            {
              icon: <Eye size={18} style={{ color: "#34d399" }} />,
              label: "Home Safety Academy",
              sub: "Room Map, Sleep & Screens",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-panel"
              style={{
                borderRadius: "14px",
                padding: "1rem 1.15rem",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: "0.85rem",
              }}
            >
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: "0.9rem", fontWeight: 700 }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlights Grid */}
        <section className="features-container" id="features">
          <div className="section-header">
            <h2 className="section-title">
              Four Integrated Modules, One Holistic Platform
            </h2>
            <p className="section-subtitle">
              Clinical-grade growth &amp; nutrition screening paired with
              zero-input visual learning studios for parents and toddlers.
            </p>
          </div>

          <div className="features-grid">
            {/* Module 1 */}
            <div className="feature-card glass-panel" id="feature-m1">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="feature-icon-wrapper">
                  <Activity size={24} />
                </div>
                <span className="module-badge badge-purple">Module 1</span>
              </div>
              <h3 className="feature-title">Physical Growth Monitoring</h3>
              <p className="feature-desc">
                AI-assisted height &amp; weight tracking against official WHO
                Z-score percentiles, body proportion ratios, posture alignment,
                and longitudinal growth curves.
              </p>
              <div className="tech-pill-container" style={{ justifyContent: "flex-start" }}>
                <span className="tech-pill">WHO Z-Scores</span>
                <span className="tech-pill">Body Proportions</span>
                <span className="tech-pill">Growth Curves</span>
              </div>
            </div>

            {/* Module 2 */}
            <div className="feature-card glass-panel" id="feature-m2">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="feature-icon-wrapper">
                  <Heart size={24} />
                </div>
                <span className="module-badge badge-cyan">Module 2</span>
              </div>
              <h3 className="feature-title">Nutritional Health Screening</h3>
              <p className="feature-desc">
                Non-invasive anemia conjunctiva pallor detection, meal photo
                nutrition analysis, toddler deficiency-correcting recipes, and
                WHO 8-food-group diversity guides.
              </p>
              <div className="tech-pill-container" style={{ justifyContent: "flex-start" }}>
                <span className="tech-pill">Pallor AI</span>
                <span className="tech-pill">Meal Analyzer</span>
                <span className="tech-pill">MUAC &amp; IYCF</span>
              </div>
            </div>

            {/* Module 3 */}
            <div className="feature-card glass-panel" id="feature-m3">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="feature-icon-wrapper">
                  <Brain size={24} />
                </div>
                <span className="module-badge badge-rose">Module 3</span>
              </div>
              <h3 className="feature-title">
                Behavioral &amp; Cognitive Studio
              </h3>
              <p className="feature-desc">
                Visual, zero-input training for parents and children: animated
                motor milestones, emotion mirror, gaze star-tracker, spoken
                sound-response cards, and play stages.
              </p>
              <div className="tech-pill-container" style={{ justifyContent: "flex-start" }}>
                <span className="tech-pill">Motor SVG Guide</span>
                <span className="tech-pill">Emotion Mirror</span>
                <span className="tech-pill">Voice Prompts</span>
              </div>
            </div>

            {/* Module 4 */}
            <div className="feature-card glass-panel" id="feature-m4">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="feature-icon-wrapper">
                  <ShieldAlert size={24} />
                </div>
                <span className="module-badge badge-emerald">Module 4</span>
              </div>
              <h3 className="feature-title">
                Environment &amp; Safety Academy
              </h3>
              <p className="feature-desc">
                Interactive room safety floor map, safe-sleep posture visuals,
                choking &amp; fall prevention checklists, WHO screen-time
                limits, and fun screen-free play swaps.
              </p>
              <div className="tech-pill-container" style={{ justifyContent: "flex-start" }}>
                <span className="tech-pill">Room Safety Map</span>
                <span className="tech-pill">Safe Sleep</span>
                <span className="tech-pill">Screen Swaps</span>
              </div>
            </div>
          </div>
        </section>

        {/* Built for Parents, Toddlers & Pediatricians */}
        <section
          className="features-container"
          id="audience"
          style={{ paddingTop: 0 }}
        >
          <div className="section-header">
            <h2 className="section-title">
              Designed for Parents, Toddlers &amp; Pediatricians
            </h2>
            <p className="section-subtitle">
              Every insight translates complex pediatric standards into calm,
              visual, actionable guidance.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
              width: "100%",
              textAlign: "left",
            }}
          >
            <div
              className="glass-panel"
              style={{ borderRadius: "16px", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
            >
              <Users size={24} style={{ color: "#a78bfa" }} />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>For Parents</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
                Track growth velocity, spot early nutritional gaps, and get
                step-by-step coaching for milestones, emotional regulation, and
                home hazard-proofing.
              </p>
            </div>

            <div
              className="glass-panel"
              style={{ borderRadius: "16px", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
            >
              <Baby size={24} style={{ color: "#22d3ee" }} />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>For Toddlers</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
                No typing or forms—just tap-friendly visual games, animal sound
                prompts, emotion faces, glowing gaze stars, and memorable
                &ldquo;Stop vs. Safe&rdquo; rules.
              </p>
            </div>

            <div
              className="glass-panel"
              style={{ borderRadius: "16px", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
            >
              <Stethoscope size={24} style={{ color: "#34d399" }} />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                For Pediatricians
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
                Structured WHO Z-scores, longitudinal percentiles, dietary
                diversity checks, and one-click printable summaries ready for
                clinical review.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1.5rem",
              marginTop: "0.5rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.9rem" }}>
              <CheckCircle2 size={18} style={{ color: "var(--success)" }} />
              <span>WHO Child Growth Standards</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.9rem" }}>
              <CheckCircle2 size={18} style={{ color: "var(--success)" }} />
              <span>Non-Invasive Visual Screening</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.9rem" }}>
              <CheckCircle2 size={18} style={{ color: "var(--success)" }} />
              <span>Zero-Input Parent &amp; Child Training</span>
            </div>
          </div>
        </section>
      </main>

      {/* Landing Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border-light)",
          padding: "2rem",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "var(--text-muted)",
        }}
      >
        <p>
          &copy; {new Date().getFullYear()} ChildVision. Holistic AI Growth,
          Nutrition, Behavioral &amp; Safety Platform.
        </p>
      </footer>
    </>
  );
}
