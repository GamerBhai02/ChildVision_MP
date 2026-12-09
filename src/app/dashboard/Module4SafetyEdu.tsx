"use client";

import { useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  Users,
  Baby,
  HeartHandshake,
  Volume2,
  Flame,
  Zap,
  AlertTriangle,
  BookOpen,
  MonitorOff,
  BedDouble,
  Footprints,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

type AudienceMode = "both" | "parent" | "child";

interface SafetyZone {
  id: "stairs" | "kitchen" | "sockets" | "choking" | "playcorner";
  name: string;
  emoji: string;
  level: "danger" | "caution" | "safe";
  color: string;
  childRule: string;
  childSpeech: string;
  parentSteps: string[];
  bufferNote: string;
}

const SAFETY_ZONES: SafetyZone[] = [
  {
    id: "stairs",
    name: "Stairs & Balconies",
    emoji: "🪜",
    level: "danger",
    color: "#ef4444",
    childRule: "STOP! Stairs are for holding Mommy or Daddy's hand!",
    childSpeech: "Stop at the stairs! Always hold a grown up's hand!",
    parentSteps: [
      "Install hardware-mounted safety gates at both top and bottom of stairs.",
      "Keep at least a 1-meter clear buffer zone free of ride-on toys near steps.",
      "Teach toddlers to descend stairs backwards on their tummy ('feet first').",
    ],
    bufferNote: "Danger Zone: High fall risk — keep 1m boundary clear.",
  },
  {
    id: "kitchen",
    name: "Kitchen & Hot Stove",
    emoji: "🍳",
    level: "danger",
    color: "#f97316",
    childRule: "HOT! Ouch! Keep 3 big steps back from the stove!",
    childSpeech: "Hot stove! Stay back where it is cool and safe!",
    parentSteps: [
      "Use back burners first and turn all pot handles inward toward the wall.",
      "Mark a visual 'No-Go' floor mat or tape line 1 meter from the stove.",
      "Lock lower cabinets containing knives, detergents, and glass.",
    ],
    bufferNote: "Danger Zone: Thermal & sharp hazard boundary.",
  },
  {
    id: "sockets",
    name: "Electrical Outlets & Cords",
    emoji: "🔌",
    level: "danger",
    color: "#f59e0b",
    childRule: "NO TOUCH! Plugs are only for grown-ups!",
    childSpeech: "Do not touch plugs or wires! They are only for grown ups!",
    parentSteps: [
      "Cover all unused wall sockets with tamper-resistant safety plugs.",
      "Hide or bundle loose charging cables behind furniture.",
      "Keep water cups far away from power strips and appliances.",
    ],
    bufferNote: "Caution Zone: Electrical shock & trip prevention.",
  },
  {
    id: "choking",
    name: "Small Objects (Mouth Risk)",
    emoji: "🧸",
    level: "caution",
    color: "#eab308",
    childRule: "Toys stay in our hands — NOT in our mouth!",
    childSpeech: "Only yummy food goes in our mouth! Toys stay in our hands!",
    parentSteps: [
      "Use the toilet-paper-roll test: if an object fits inside, it is a choking hazard.",
      "Store coins, button batteries, marbles, and older siblings' LEGOs up high.",
      "Supervise closely during snacks; cut grapes and cherry tomatoes lengthwise.",
    ],
    bufferNote: "Hand-to-Mouth Watch: Keep objects > 3.2 cm in play area.",
  },
  {
    id: "playcorner",
    name: "Reading & Block Corner",
    emoji: "📚",
    level: "safe",
    color: "#10b981",
    childRule: "GREEN ZONE! Read books, build tall towers, and explore!",
    childSpeech: "Yay! Green safe zone! Let us read a book and stack big blocks!",
    parentSteps: [
      "Anchor bookshelves to the wall and add soft corner guards on low tables.",
      "Place picture books, wooden blocks, and puzzles at child eye level.",
      "Rotate 4–5 toys weekly to boost focus and cognitive stimulation.",
    ],
    bufferNote: "Safe Zone: High cognitive stimulation environment.",
  },
];

const SLEEP_POSTURES = [
  {
    id: "supine",
    title: "On Back (Supine)",
    badge: "SAFE ✅",
    color: "#10b981",
    desc: "Always place babies under 1 year on their back on a firm, flat mattress with no loose pillows or blankets.",
  },
  {
    id: "side",
    title: "Side Sleeping",
    badge: "CAUTION ⚠️",
    color: "#f59e0b",
    desc: "Unstable position — infants can easily roll from their side onto their stomach during deep sleep.",
  },
  {
    id: "prone",
    title: "Face Down (Prone)",
    badge: "UNSAFE 🛑",
    color: "#ef4444",
    desc: "Increases SIDS & airway obstruction risk in infants. Gently roll back to supine if observed.",
  },
];

const SCREEN_SWAPS = [
  {
    from: "📱 Phone",
    to: "📖 Picture Book",
    title: "Story & Pointing",
    speech: "Swap the phone for a colorful picture book! Point at the animals!",
    benefit: "Builds joint attention & +2x vocabulary vs. passive video.",
  },
  {
    from: "📺 TV Cartoon",
    to: "🧱 Wooden Blocks",
    title: "Tower Builders",
    speech: "Turn off the TV and build a super tall block tower!",
    benefit: "Develops spatial reasoning, grip strength, and patience.",
  },
  {
    from: "📲 Tablet Game",
    to: "🎶 Sing & Clap",
    title: "Rhythm & Movement",
    speech: "Put the tablet away and clap your hands to a happy song!",
    benefit: "Improves auditory processing, rhythm, and social bonding.",
  },
];

const SAFE_HAZARD_SCENARIOS = [
  {
    id: "stove",
    question: "Which one is safe for little hands?",
    options: [
      { label: "🍳 Hot Stove", safe: false, feedback: "Oops! Hot stove is ouch! Stay back!" },
      { label: "📚 Story Book", safe: true, feedback: "Yay! Story books are safe and fun!" },
    ],
  },
  {
    id: "socket",
    question: "What should we play with?",
    options: [
      { label: "🧱 Wooden Blocks", safe: true, feedback: "Awesome! Blocks are safe to stack!" },
      { label: "🔌 Wall Plug", safe: false, feedback: "No touch! Wall plugs are only for grown ups!" },
    ],
  },
  {
    id: "stairs",
    question: "How do we stay safe near stairs?",
    options: [
      { label: "🏃 Run Alone", safe: false, feedback: "Stop! Never run on stairs alone!" },
      { label: "🤝 Hold Parent Hand", safe: true, feedback: "Great job! Always hold a grown up's hand!" },
    ],
  },
];

function speakCue(text: string) {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.92;
    utter.pitch = 1.08;
    window.speechSynthesis.speak(utter);
  }
}

export default function Module4SafetyEdu() {
  const [audience, setAudience] = useState<AudienceMode>("both");
  const [selectedZoneId, setSelectedZoneId] = useState<SafetyZone["id"]>("stairs");
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<{ text: string; isSafe: boolean } | null>(null);

  const activeZone = SAFETY_ZONES.find((z) => z.id === selectedZoneId) || SAFETY_ZONES[0];
  const showParent = audience === "both" || audience === "parent";
  const showChild = audience === "both" || audience === "child";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }} id="view-content-safety">
      {/* Header Banner */}
      <div
        className="glass-panel"
        style={{
          borderRadius: "18px",
          padding: "1.75rem",
          background: "linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.1) 100%)",
          borderColor: "rgba(16, 185, 129, 0.25)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.25rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", maxWidth: "660px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "rgba(16, 185, 129, 0.18)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#34d399",
              flexShrink: 0,
            }}
          >
            <ShieldAlert size={30} />
          </div>
          <div>
            <span className="module-badge badge-emerald">Module 4 • Home Safety & Smart Environment</span>
            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, marginTop: "0.35rem" }}>
              Visual Home Safety & Cognitive Environment Academy
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
              Teach toddlers &ldquo;Stop vs. Safe&rdquo; rules visually while guiding parents on
              hazard-proofing, safe sleep, and healthy screen-free play—no inputs required.
            </p>
          </div>
        </div>

        {/* Audience Toggle */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            background: "rgba(5, 6, 11, 0.55)",
            padding: "0.35rem",
            borderRadius: "12px",
            border: "1px solid var(--border-light)",
          }}
        >
          {[
            { id: "both", label: "Parent + Child", icon: <Users size={15} /> },
            { id: "parent", label: "Parent Guide", icon: <HeartHandshake size={15} /> },
            { id: "child", label: "Kid Safety Mode", icon: <Baby size={15} /> },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setAudience(mode.id as AudienceMode)}
              className="btn"
              style={{
                padding: "0.5rem 0.9rem",
                fontSize: "0.82rem",
                borderRadius: "9px",
                background:
                  audience === mode.id
                    ? "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)"
                    : "transparent",
                color: audience === mode.id ? "#fff" : "var(--text-muted)",
              }}
            >
              {mode.icon}
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: INTERACTIVE VISUAL ROOM SAFETY MAP */}
      <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <ShieldCheck size={22} style={{ color: "#34d399" }} />
            <div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>1. Interactive Home Safety Map</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                Tap any room zone on the map or buttons below to learn the safety rule together.
              </p>
            </div>
          </div>
          <span className="tech-pill">Red = Stop • Green = Safe Play</span>
        </div>

        {/* Zone Quick Buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "1.25rem" }}>
          {SAFETY_ZONES.map((z) => {
            const active = z.id === activeZone.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => setSelectedZoneId(z.id)}
                className="btn"
                style={{
                  padding: "0.5rem 0.95rem",
                  fontSize: "0.84rem",
                  borderRadius: "10px",
                  background: active ? `${z.color}25` : "rgba(255,255,255,0.03)",
                  border: `1px solid ${active ? z.color : "var(--border-light)"}`,
                  color: active ? "#fff" : "var(--text-muted)",
                }}
              >
                <span>{z.emoji}</span> {z.name}
              </button>
            );
          })}
        </div>

        {/* Map + Lesson Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.25rem",
            alignItems: "stretch",
          }}
        >
          {/* SVG Floor Plan */}
          <div
            style={{
              background: "rgba(10, 12, 22, 0.75)",
              borderRadius: "16px",
              padding: "1rem",
              border: "1px solid var(--border-light)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg viewBox="0 0 360 220" style={{ width: "100%", maxWidth: "420px", height: "auto" }}>
              {/* Outer Room Walls */}
              <rect x="10" y="10" width="340" height="200" rx="14" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />

              {/* Zone 1: Stairs (Top Left) */}
              <g onClick={() => setSelectedZoneId("stairs")} style={{ cursor: "pointer" }}>
                <rect
                  x="22"
                  y="22"
                  width="95"
                  height="78"
                  rx="10"
                  fill={selectedZoneId === "stairs" ? "rgba(239,68,68,0.28)" : "rgba(239,68,68,0.1)"}
                  stroke="#ef4444"
                  strokeWidth={selectedZoneId === "stairs" ? "3" : "1.5"}
                  strokeDasharray="4 3"
                />
                <text x="69" y="55" textAnchor="middle" fontSize="20">🪜</text>
                <text x="69" y="80" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">Stairs</text>
              </g>

              {/* Zone 2: Kitchen (Top Right) */}
              <g onClick={() => setSelectedZoneId("kitchen")} style={{ cursor: "pointer" }}>
                <rect
                  x="235"
                  y="22"
                  width="103"
                  height="78"
                  rx="10"
                  fill={selectedZoneId === "kitchen" ? "rgba(249,115,22,0.28)" : "rgba(249,115,22,0.1)"}
                  stroke="#f97316"
                  strokeWidth={selectedZoneId === "kitchen" ? "3" : "1.5"}
                  strokeDasharray="4 3"
                />
                <text x="286" y="55" textAnchor="middle" fontSize="20">🍳</text>
                <text x="286" y="80" textAnchor="middle" fill="#fdba74" fontSize="11" fontWeight="700">Kitchen</text>
              </g>

              {/* Zone 3: Sockets (Bottom Left) */}
              <g onClick={() => setSelectedZoneId("sockets")} style={{ cursor: "pointer" }}>
                <rect
                  x="22"
                  y="120"
                  width="95"
                  height="78"
                  rx="10"
                  fill={selectedZoneId === "sockets" ? "rgba(245,158,11,0.28)" : "rgba(245,158,11,0.1)"}
                  stroke="#f59e0b"
                  strokeWidth={selectedZoneId === "sockets" ? "3" : "1.5"}
                  strokeDasharray="4 3"
                />
                <text x="69" y="153" textAnchor="middle" fontSize="20">🔌</text>
                <text x="69" y="178" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Outlets</text>
              </g>

              {/* Zone 4: Small Objects (Center Top) */}
              <g onClick={() => setSelectedZoneId("choking")} style={{ cursor: "pointer" }}>
                <rect
                  x="130"
                  y="22"
                  width="92"
                  height="78"
                  rx="10"
                  fill={selectedZoneId === "choking" ? "rgba(234,179,8,0.28)" : "rgba(234,179,8,0.1)"}
                  stroke="#eab308"
                  strokeWidth={selectedZoneId === "choking" ? "3" : "1.5"}
                  strokeDasharray="4 3"
                />
                <text x="176" y="55" textAnchor="middle" fontSize="20">🧸</text>
                <text x="176" y="80" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="700">Small Toys</text>
              </g>

              {/* Zone 5: Safe Play & Book Corner (Bottom Right) */}
              <g onClick={() => setSelectedZoneId("playcorner")} style={{ cursor: "pointer" }}>
                <rect
                  x="130"
                  y="115"
                  width="208"
                  height="83"
                  rx="12"
                  fill={selectedZoneId === "playcorner" ? "rgba(16,185,129,0.28)" : "rgba(16,185,129,0.12)"}
                  stroke="#10b981"
                  strokeWidth={selectedZoneId === "playcorner" ? "3" : "1.5"}
                />
                <text x="234" y="150" textAnchor="middle" fontSize="22">📚 🧱</text>
                <text x="234" y="176" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">
                  Safe Reading &amp; Block Zone
                </text>
              </g>
            </svg>
          </div>

          {/* Selected Zone Lesson Panel */}
          <div
            style={{
              background: "rgba(255,255,255,0.02)",
              borderRadius: "16px",
              padding: "1.25rem",
              border: `1px solid ${activeZone.color}55`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                <h4 style={{ fontSize: "1.2rem", fontWeight: 800 }}>
                  {activeZone.emoji} {activeZone.name}
                </h4>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    padding: "0.25rem 0.65rem",
                    borderRadius: "9999px",
                    background: `${activeZone.color}22`,
                    color: activeZone.color,
                    border: `1px solid ${activeZone.color}55`,
                  }}
                >
                  {activeZone.level === "safe" ? "SAFE ZONE" : "HAZARD ZONE"}
                </span>
              </div>

              {showChild && (
                <div
                  style={{
                    background: `${activeZone.color}15`,
                    border: `1px solid ${activeZone.color}40`,
                    borderRadius: "12px",
                    padding: "0.95rem",
                  }}
                >
                  <div style={{ fontSize: "0.76rem", fontWeight: 700, color: activeZone.color, textTransform: "uppercase" }}>
                    Child Visual Rule
                  </div>
                  <div style={{ fontSize: "1rem", fontWeight: 700, marginTop: "0.25rem" }}>
                    {activeZone.childRule}
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ marginTop: "0.65rem", padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
                    onClick={() => speakCue(activeZone.childSpeech)}
                  >
                    <Volume2 size={14} /> Hear Safety Rule
                  </button>
                </div>
              )}

              {showParent && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                    Parent Prevention Checklist
                  </div>
                  {activeZone.parentSteps.map((step, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.86rem" }}>
                      <CheckCircle2 size={15} style={{ color: activeZone.color, flexShrink: 0, marginTop: "3px" }} />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", borderTop: "1px solid var(--border-light)", paddingTop: "0.65rem" }}>
              {activeZone.bufferNote}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: SAFE SLEEP & FALL AWARENESS */}
      <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "1rem" }}>
          <BedDouble size={22} style={{ color: "#22d3ee" }} />
          <div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>2. Safe Sleep Posture &amp; Fall Prevention</h3>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
              Visual posture guide for infant crib safety and toddler balance awareness.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "1rem",
          }}
        >
          {SLEEP_POSTURES.map((sp) => (
            <div
              key={sp.id}
              style={{
                padding: "1.15rem",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${sp.color}45`,
                display: "flex",
                flexDirection: "column",
                gap: "0.55rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: "0.98rem" }}>{sp.title}</span>
                <span style={{ fontSize: "0.75rem", fontWeight: 800, color: sp.color }}>{sp.badge}</span>
              </div>
              <svg viewBox="0 0 160 70" style={{ width: "100%", height: "64px" }} aria-label={sp.title}>
                <rect x="10" y="45" width="140" height="16" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" />
                {sp.id === "supine" && (
                  <g fill={sp.color}>
                    <circle cx="48" cy="33" r="10" />
                    <rect x="60" y="29" width="52" height="14" rx="7" />
                    <circle cx="45" cy="29" r="1.5" fill="#05060b" />
                  </g>
                )}
                {sp.id === "side" && (
                  <g fill={sp.color}>
                    <circle cx="48" cy="35" r="10" />
                    <ellipse cx="86" cy="36" rx="26" ry="8" />
                  </g>
                )}
                {sp.id === "prone" && (
                  <g fill={sp.color}>
                    <circle cx="48" cy="38" r="10" />
                    <rect x="60" y="32" width="52" height="12" rx="6" />
                    <line x1="40" y1="45" x2="56" y2="45" stroke="#05060b" strokeWidth="2" />
                  </g>
                )}
              </svg>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{sp.desc}</p>
            </div>
          ))}
        </div>

        {/* Quick Fall Prevention Strip */}
        <div
          style={{
            marginTop: "1rem",
            padding: "0.95rem 1.15rem",
            borderRadius: "12px",
            background: "rgba(6, 182, 212, 0.08)",
            border: "1px solid rgba(6, 182, 212, 0.25)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.75rem",
            fontSize: "0.86rem",
          }}
        >
          <Footprints size={18} style={{ color: "#22d3ee", flexShrink: 0 }} />
          <span>
            <strong>Toddler Fall Rule:</strong> Use non-slip socks or bare feet indoors, pad sharp table
            corners, and teach &ldquo;feet first&rdquo; when climbing off beds or couches.
          </span>
        </div>
      </div>

      {/* SECTION 3: SCREEN TIME & COGNITIVE ENVIRONMENT */}
      <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <MonitorOff size={22} style={{ color: "#a78bfa" }} />
            <div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>3. Healthy Screen Limits &amp; Brain-Boosting Swaps</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                WHO screen-time guidelines paired with fun visual swaps for toddlers.
              </p>
            </div>
          </div>
          <span className="tech-pill">WHO Screen Guidelines</span>
        </div>

        {showParent && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1rem",
              marginBottom: "1.25rem",
            }}
          >
            <div style={{ padding: "1rem", borderRadius: "12px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#fca5a5" }}>UNDER 2 YEARS</div>
              <div style={{ fontSize: "1.25rem", fontWeight: 800, marginTop: "0.2rem" }}>0 Min / Day</div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                Zero sedentary screen time (video-chatting with family is okay).
              </div>
            </div>
            <div style={{ padding: "1rem", borderRadius: "12px", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#fcd34d" }}>AGES 2 – 5 YEARS</div>
              <div style={{ fontSize: "1.25rem", fontWeight: 800, marginTop: "0.2rem" }}>Max 60 Min / Day</div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                Less is better! Co-view high-quality content and talk about what you see.
              </div>
            </div>
            <div style={{ padding: "1rem", borderRadius: "12px", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#6ee7b7" }}>HIGH STIMULATION</div>
              <div style={{ fontSize: "1.25rem", fontWeight: 800, marginTop: "0.2rem" }}>Books &amp; Blocks</div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                Hands-on toys, music, and storybooks build neural pathways fastest.
              </div>
            </div>
          </div>
        )}

        {showChild && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "1rem",
            }}
          >
            {SCREEN_SWAPS.map((swap) => (
              <button
                key={swap.title}
                type="button"
                onClick={() => speakCue(swap.speech)}
                style={{
                  textAlign: "left",
                  padding: "1.1rem",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid var(--border-light)",
                  color: "var(--text-main)",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.88rem", fontWeight: 700 }}>
                  <span>
                    {swap.from} → <span style={{ color: "#34d399" }}>{swap.to}</span>
                  </span>
                  <Volume2 size={15} style={{ color: "#a78bfa" }} />
                </div>
                <div style={{ fontSize: "0.95rem", fontWeight: 700 }}>{swap.title}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{swap.benefit}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 4: STIMULATION PYRAMID & ROOM SAFETY AUDIT */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <h3 style={{ fontSize: "1.12rem", fontWeight: 700 }}>4. Cognitive Stimulation Pyramid</h3>
          <p style={{ fontSize: "0.83rem", color: "var(--text-muted)" }}>
            Prioritize objects that spark active hands-on thinking over passive screens:
          </p>
          {[
            { tier: "🟢 High Cognitive Value", items: "Picture books, wooden blocks, puzzles, musical instruments, art crayons", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
            { tier: "🟡 Medium Cognitive Value", items: "Soft plushies, stacking cups, push-pull cars, sensory balls", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
            { tier: "🟠 Low / Limit Strictly", items: "TV, smartphones, tablets (max 1 hr/day for 2–5y; 0 min under 2y)", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
          ].map((t) => (
            <div
              key={t.tier}
              style={{
                padding: "0.85rem 1rem",
                borderRadius: "12px",
                background: t.bg,
                border: `1px solid ${t.color}40`,
              }}
            >
              <div style={{ fontSize: "0.86rem", fontWeight: 800, color: t.color }}>{t.tier}</div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-main)", marginTop: "0.2rem" }}>{t.items}</div>
            </div>
          ))}
        </div>

        <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <h3 style={{ fontSize: "1.12rem", fontWeight: 700 }}>5. Room-by-Room Quick Safety Audit</h3>
          {[
            { room: "🛋️ Living Room", rule: "Anchor TVs & bookshelves to walls; pad sharp coffee-table edges." },
            { room: "🛏️ Bedroom / Crib", rule: "Keep crib bare (no loose blankets/toys); move cords away from bed." },
            { room: "🛁 Bathroom", rule: "Never leave buckets or tubs filled; keep toilet lids latched & medicines locked." },
          ].map((rm) => (
            <div
              key={rm.room}
              style={{
                padding: "0.85rem 1rem",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border-light)",
              }}
            >
              <div style={{ fontSize: "0.9rem", fontWeight: 700 }}>{rm.room}</div>
              <div style={{ fontSize: "0.81rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>{rm.rule}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 5: TAP-ONLY SAFE VS HAZARD VISUAL GAME */}
      <div
        className="glass-panel"
        style={{
          borderRadius: "18px",
          padding: "1.75rem",
          background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(139,92,246,0.08) 100%)",
          borderColor: "rgba(16,185,129,0.25)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <span className="module-badge badge-emerald">Kid + Parent Tap Game</span>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "0.35rem" }}>
              6. Spot Safe vs. Hazard!
            </h3>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: "0.45rem 0.9rem", fontSize: "0.82rem" }}
            onClick={() => {
              setQuizIndex((prev) => (prev + 1) % SAFE_HAZARD_SCENARIOS.length);
              setQuizFeedback(null);
            }}
          >
            Next Card →
          </button>
        </div>

        <div style={{ fontSize: "1.02rem", fontWeight: 700 }}>
          {SAFE_HAZARD_SCENARIOS[quizIndex].question}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
          {SAFE_HAZARD_SCENARIOS[quizIndex].options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                setQuizFeedback({ text: opt.feedback, isSafe: opt.safe });
                speakCue(opt.feedback);
              }}
              style={{
                padding: "1.25rem",
                borderRadius: "14px",
                fontSize: "1.1rem",
                fontWeight: 800,
                cursor: "pointer",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid var(--border-light)",
                color: "var(--text-main)",
                transition: "var(--transition-fast)",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {quizFeedback && (
          <div
            style={{
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              fontWeight: 700,
              fontSize: "0.92rem",
              background: quizFeedback.isSafe ? "rgba(16,185,129,0.16)" : "rgba(239,68,68,0.16)",
              border: `1px solid ${quizFeedback.isSafe ? "#10b981" : "#ef4444"}`,
              color: quizFeedback.isSafe ? "#6ee7b7" : "#fca5a5",
            }}
          >
            {quizFeedback.isSafe ? "✅ " : "🛑 "}
            {quizFeedback.text}
          </div>
        )}
      </div>
    </div>
  );
}
