"use client";

import { Ruler, Sparkles, Utensils, Info, TrendingUp, AlertTriangle, Eye } from "lucide-react";
import { GrowthRecord } from "@/lib/growth";

export function Module1VisualGuide({ records = [] }: { records?: GrowthRecord[] }) {
  const zBands = [
    { range: "Z < -3.0", label: "Severe Stunting / Wasting", color: "#ef4444", bg: "rgba(239,68,68,0.12)" },
    { range: "-3.0 ≤ Z < -2.0", label: "Moderate Deficit (Monitor)", color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
    { range: "-2.0 ≤ Z ≤ +2.0", label: "Healthy WHO Normal Range", color: "#10b981", bg: "rgba(16,185,129,0.12)" },
    { range: "Z > +2.0", label: "Tall / Overweight Watch", color: "#06b6d4", bg: "rgba(6,182,212,0.12)" },
  ];

  const proportions = [
    { age: "1 Year Old", ratio: "1 : 4 (25%)", note: "Head is ~25% of total height" },
    { age: "3 Years Old", ratio: "1 : 5 (20%)", note: "Torso & legs lengthen rapidly" },
    { age: "5 Years Old", ratio: "1 : 6 (16.7%)", note: "Approaching childhood proportions" },
  ];

  // Compute longitudinal growth velocity when >= 2 records exist
  const sorted = [...records].sort(
    (a, b) => new Date(a.dateOfMeasurement).getTime() - new Date(b.dateOfMeasurement).getTime()
  );
  let velocityCard: {
    heightRate: string;
    weightRate: string;
    monthsSpan: number;
    isSlow: boolean;
  } | null = null;

  if (sorted.length >= 2) {
    const prev = sorted[sorted.length - 2];
    const curr = sorted[sorted.length - 1];
    const diffMonths = Math.max(
      0.5,
      (new Date(curr.dateOfMeasurement).getTime() - new Date(prev.dateOfMeasurement).getTime()) /
        (1000 * 60 * 60 * 24 * 30.4375)
    );
    const hRate = (curr.height - prev.height) / diffMonths;
    const wRate = (curr.weight - prev.weight) / diffMonths;
    velocityCard = {
      heightRate: hRate.toFixed(2),
      weightRate: wRate.toFixed(2),
      monthsSpan: Number(diffMonths.toFixed(1)),
      isSlow: hRate < 0.25 && curr.ageInMonths < 36,
    };
  }

  return (
    <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Ruler size={20} style={{ color: "#a78bfa" }} />
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>WHO Z-Score, Velocity &amp; Body Proportion Reference</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Visual guide to understanding Z-scores, head-to-body ratios, and longitudinal growth velocity.
            </p>
          </div>
        </div>
        <span className="tech-pill">WHO MGRS 0–60m</span>
      </div>

      {/* Longitudinal Growth Velocity Indicator */}
      {velocityCard && (
        <div
          style={{
            padding: "0.95rem 1.15rem",
            borderRadius: "12px",
            background: velocityCard.isSlow ? "rgba(245,158,11,0.12)" : "rgba(16,185,129,0.1)",
            border: `1px solid ${velocityCard.isSlow ? "rgba(245,158,11,0.4)" : "rgba(16,185,129,0.35)"}`,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            {velocityCard.isSlow ? (
              <AlertTriangle size={18} style={{ color: "#fcd34d" }} />
            ) : (
              <TrendingUp size={18} style={{ color: "#6ee7b7" }} />
            )}
            <div>
              <div style={{ fontSize: "0.88rem", fontWeight: 700 }}>
                Recent Growth Velocity ({velocityCard.monthsSpan} mo interval)
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Height: <strong>{velocityCard.heightRate} cm/mo</strong> • Weight: <strong>{velocityCard.weightRate} kg/mo</strong>
              </div>
            </div>
          </div>
          <span
            style={{
              fontSize: "0.76rem",
              fontWeight: 700,
              color: velocityCard.isSlow ? "#fcd34d" : "#6ee7b7",
            }}
          >
            {velocityCard.isSlow ? "Slow Velocity — Monitor Closely" : "Healthy Positive Velocity"}
          </span>
        </div>
      )}

      {/* Z-Score Bands */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "0.75rem" }}>
        {zBands.map((b) => (
          <div
            key={b.range}
            style={{
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              background: b.bg,
              border: `1px solid ${b.color}40`,
            }}
          >
            <div style={{ fontSize: "0.8rem", fontWeight: 800, color: b.color }}>{b.range}</div>
            <div style={{ fontSize: "0.85rem", fontWeight: 600, marginTop: "0.2rem" }}>{b.label}</div>
          </div>
        ))}
      </div>

      {/* Head-to-Body Proportions & Velocity */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.85rem" }}>
        {proportions.map((p) => (
          <div
            key={p.age}
            style={{
              padding: "0.9rem 1rem",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--border-light)",
            }}
          >
            <div style={{ fontSize: "0.78rem", color: "#c084fc", fontWeight: 700 }}>{p.age}</div>
            <div style={{ fontSize: "1.05rem", fontWeight: 800, marginTop: "0.15rem" }}>
              Head : Height = {p.ratio}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>{p.note}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Info size={15} style={{ color: "#a78bfa", flexShrink: 0 }} />
        <span>
          <strong>Expected Growth Velocity:</strong> ~25 cm in Year 1, ~12 cm in Year 2, and ~6–8 cm/year from Ages 2–5.
        </span>
      </div>
    </div>
  );
}

export function Module2VisualGuide() {
  const foodGroups = [
    { emoji: "🌾", name: "Grains & Tubers", ex: "Rice, oats, ragi, potato" },
    { emoji: "🫘", name: "Legumes & Nuts", ex: "Dal, chickpeas, groundnut" },
    { emoji: "🥛", name: "Dairy Products", ex: "Milk, curd, paneer" },
    { emoji: "🥚", name: "Eggs", ex: "Boiled or scrambled egg" },
    { emoji: "🥬", name: "Vitamin-A Greens", ex: "Spinach, carrot, pumpkin" },
    { emoji: "🍌", name: "Other Fruits/Veg", ex: "Banana, apple, tomato" },
    { emoji: "🍗", name: "Protein / Fish", ex: "Soft fish, chicken (if non-veg)" },
    { emoji: "🥣", name: "Fortified / Milk", ex: "Breastmilk or iron-fortified" },
  ];

  const muacZones = [
    { color: "#10b981", bg: "rgba(16,185,129,0.12)", range: "MUAC ≥ 12.5 cm", status: "Green • Well-Nourished" },
    { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", range: "11.5 – 12.4 cm", status: "Yellow • Moderate Acute (MAM)" },
    { color: "#ef4444", bg: "rgba(239,68,68,0.12)", range: "MUAC < 11.5 cm", status: "Red • Severe Acute (SAM)" },
  ];

  const visualSigns = [
    { sign: "👁️ Lower Eyelid Pallor", deficiency: "Iron / Anaemia", note: "Pale inner eyelid instead of healthy pink-red." },
    { sign: "😊 Cheek / Ankle Puffiness", deficiency: "Protein (Oedema)", note: "Swelling around cheeks or feet indicates protein gap." },
    { sign: "✨ Dry / Spotted Sclera", deficiency: "Vitamin A", note: "Dullness or white foamy patches (Bitot's spots) on eyes." },
    { sign: "💇 Brittle / Discolored Hair", deficiency: "Severe Malnutrition", note: "Thin, easily pluckable hair or reddish 'flag sign'." },
  ];

  return (
    <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1.25rem", marginTop: "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Utensils size={20} style={{ color: "#22d3ee" }} />
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>WHO Dietary Diversity (MDD), MUAC &amp; Deficiency Signs</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Aim for at least 5 of the 8 WHO food groups daily and watch for early visual deficiency cues.
            </p>
          </div>
        </div>
        <span className="tech-pill">WHO IYCF Standards</span>
      </div>

      {/* 8 Food Groups Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "0.75rem" }}>
        {foodGroups.map((fg) => (
          <div
            key={fg.name}
            style={{
              padding: "0.8rem 0.9rem",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--border-light)",
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
            }}
          >
            <span style={{ fontSize: "1.45rem" }}>{fg.emoji}</span>
            <div>
              <div style={{ fontSize: "0.84rem", fontWeight: 700 }}>{fg.name}</div>
              <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>{fg.ex}</div>
            </div>
          </div>
        ))}
      </div>

      {/* MUAC Thresholds */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.75rem" }}>
        {muacZones.map((mz) => (
          <div
            key={mz.range}
            style={{
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              background: mz.bg,
              border: `1px solid ${mz.color}45`,
            }}
          >
            <div style={{ fontSize: "0.82rem", fontWeight: 800, color: mz.color }}>{mz.range}</div>
            <div style={{ fontSize: "0.85rem", fontWeight: 600, marginTop: "0.2rem" }}>{mz.status}</div>
          </div>
        ))}
      </div>

      {/* Visual Deficiency Spotter */}
      <div>
        <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.6rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
          <Eye size={15} style={{ color: "#22d3ee" }} /> Clinical Visual Deficiency Spotter
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.75rem" }}>
          {visualSigns.map((vs) => (
            <div
              key={vs.sign}
              style={{
                padding: "0.85rem 1rem",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border-light)",
              }}
            >
              <div style={{ fontSize: "0.86rem", fontWeight: 700 }}>{vs.sign}</div>
              <div style={{ fontSize: "0.75rem", color: "#22d3ee", fontWeight: 700, marginTop: "0.15rem" }}>{vs.deficiency}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>{vs.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Sparkles size={15} style={{ color: "#22d3ee", flexShrink: 0 }} />
        <span>
          <strong>Iron Absorption Tip:</strong> Pair iron-rich lentils/spinach with Vitamin C (lemon, orange, tomato) to boost absorption and reduce conjunctival pallor.
        </span>
      </div>
    </div>
  );
}
