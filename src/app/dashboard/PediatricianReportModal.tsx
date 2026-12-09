"use client";

import { FileDown, X, Stethoscope, CheckCircle2 } from "lucide-react";
import { GrowthRecord } from "@/lib/growth";
import { EyelidRecord, MealRecord } from "@/lib/nutrition";

interface PediatricianReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  childName: string;
  parentName: string;
  sex: string;
  ageMonths: number;
  latestRecord: GrowthRecord | null;
  eyelidRecords: EyelidRecord[];
  mealRecords: MealRecord[];
  wellnessScore: number | null;
  wellnessLabel: string;
}

export default function PediatricianReportModal({
  isOpen,
  onClose,
  childName,
  parentName,
  sex,
  ageMonths,
  latestRecord,
  eyelidRecords,
  mealRecords,
  wellnessScore,
  wellnessLabel,
}: PediatricianReportModalProps) {
  if (!isOpen) return null;

  const latestEyelid = eyelidRecords.length > 0 ? eyelidRecords[0] : null;
  const latestMeal = mealRecords.length > 0 ? mealRecords[0] : null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(5, 6, 11, 0.85)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: "100%",
          maxWidth: "720px",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "20px",
          padding: "2rem",
          background: "#0d111f",
          border: "1px solid rgba(139, 92, 246, 0.35)",
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", borderBottom: "1px solid var(--border-light)", paddingBottom: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(139,92,246,0.16)", display: "flex", alignItems: "center", justifyContent: "center", color: "#a78bfa" }}>
              <Stethoscope size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 800 }}>ChildVision Pediatrician Clinical Summary</h2>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                Generated on {new Date().toLocaleDateString()} • WHO 0–60m Standards
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn"
            aria-label="Close report"
          >
            <X size={18} />
          </button>
        </div>

        {/* Child Profile */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.75rem", background: "rgba(255,255,255,0.03)", padding: "1rem", borderRadius: "12px" }}>
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Child Name</div>
            <div style={{ fontWeight: 700 }}>{childName}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Parent / Guardian</div>
            <div style={{ fontWeight: 700 }}>{parentName}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Age &amp; Sex</div>
            <div style={{ fontWeight: 700, textTransform: "capitalize" }}>{ageMonths} months ({sex})</div>
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Composite Wellness</div>
            <div style={{ fontWeight: 700, color: "#a78bfa" }}>{wellnessScore ? `${wellnessScore}/100 (${wellnessLabel})` : "Pending Scan"}</div>
          </div>
        </div>

        {/* Module 1 Growth Summary */}
        <div style={{ border: "1px solid var(--border-light)", borderRadius: "12px", padding: "1rem" }}>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#a78bfa", marginBottom: "0.6rem" }}>
            Module 1 — Physical Growth &amp; WHO Z-Scores
          </h3>
          {latestRecord ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.65rem", fontSize: "0.85rem" }}>
              <div>Height: <strong>{latestRecord.height.toFixed(1)} cm</strong> (Z: {latestRecord.zScores.hfa.toFixed(2)}, {Math.round(latestRecord.percentiles.hfa)}th %ile)</div>
              <div>Weight: <strong>{latestRecord.weight.toFixed(1)} kg</strong> (Z: {latestRecord.zScores.wfa.toFixed(2)}, {Math.round(latestRecord.percentiles.wfa)}th %ile)</div>
              <div>BMI: <strong>{latestRecord.bmi.toFixed(1)}</strong> (Z: {latestRecord.zScores.bfa.toFixed(2)})</div>
              <div>Posture / Symmetry: <strong>{latestRecord.postureAlignment ?? "Normal"} / {latestRecord.limbSymmetry ?? "Symmetrical"}</strong></div>
            </div>
          ) : (
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>No physical growth records logged yet.</p>
          )}
        </div>

        {/* Module 2 Nutrition Summary */}
        <div style={{ border: "1px solid var(--border-light)", borderRadius: "12px", padding: "1rem" }}>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#22d3ee", marginBottom: "0.6rem" }}>
            Module 2 — Nutritional Health &amp; Pallor Screening
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.65rem", fontSize: "0.85rem" }}>
            <div>
              Conjunctival Pallor:{" "}
              <strong>
                {latestEyelid ? `${latestEyelid.classification.replace("_", " ")} (${Math.round(latestEyelid.confidence * 100)}%)` : "Not scanned yet"}
              </strong>
            </div>
            <div>
              Latest Dietary Diversity:{" "}
              <strong>
                {latestMeal ? `${latestMeal.diversityScore}/8 WHO Food Groups` : "No meal logs yet"}
              </strong>
            </div>
          </div>
        </div>

        {/* Modules 3 & 4 Visual Training Readiness */}
        <div style={{ border: "1px solid var(--border-light)", borderRadius: "12px", padding: "1rem" }}>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#34d399", marginBottom: "0.5rem" }}>
            Modules 3 &amp; 4 — Behavioral Learning &amp; Home Safety
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
              <CheckCircle2 size={14} style={{ color: "#34d399" }} />
              <span>Visual Gross Motor, Emotion Mirror, Gaze Star-Tracker &amp; Language Ladder active.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
              <CheckCircle2 size={14} style={{ color: "#34d399" }} />
              <span>Interactive Room Safety Map, Safe Sleep Posture &amp; WHO Screen-Limit Swaps active.</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", paddingTop: "0.5rem" }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              if (typeof window !== "undefined") window.print();
            }}
          >
            <FileDown size={16} /> Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}
