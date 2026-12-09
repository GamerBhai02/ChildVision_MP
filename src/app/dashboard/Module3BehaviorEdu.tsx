"use client";

import { useState } from "react";
import {
  Brain,
  Baby,
  Users,
  Volume2,
  Eye,
  Smile,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Footprints,
  Puzzle,
  MessageCircle,
  HeartHandshake,
  Star,
} from "lucide-react";

type AudienceMode = "both" | "parent" | "child";

interface MotorMilestone {
  id: string;
  ageRange: string;
  title: string;
  emoji: string;
  childCue: string;
  childAction: string;
  parentTeach: string;
  healthySign: string;
  watchSign: string;
  poseType: "tummy" | "sit" | "crawl" | "stand" | "walk" | "run";
}

const MOTOR_MILESTONES: MotorMilestone[] = [
  {
    id: "tummy",
    ageRange: "0 – 3 Months",
    title: "Tummy Time & Head Lift",
    emoji: "🐢",
    childCue: "Look up at the bright star, little turtle!",
    childAction: "Lift your head and push up on your elbows!",
    parentTeach:
      "Place a colorful toy or mirror 20–30 cm in front of your baby during supervised awake tummy time for 3–5 minutes, 2–3 times daily.",
    healthySign: "Lifts head 45°–90° and turns toward your voice.",
    watchSign: "Little or no head control by 4 months — discuss with pediatrician.",
    poseType: "tummy",
  },
  {
    id: "sit",
    ageRange: "4 – 9 Months",
    title: "Sitting Without Support",
    emoji: "🧸",
    childCue: "Sit tall like a teddy bear!",
    childAction: "Keep your back straight and reach for your favorite toy!",
    parentTeach:
      "Sit behind your child with soft pillows around them. Roll a soft ball gently back and forth to build core balance.",
    healthySign: "Sits steadily with hands free to explore objects.",
    watchSign: "Unable to sit with support by 9 months.",
    poseType: "sit",
  },
  {
    id: "crawl",
    ageRange: "7 – 10 Months",
    title: "Crawling & Cross-Pattern",
    emoji: "🐾",
    childCue: "Crawl like a happy puppy!",
    childAction: "Move opposite hand and knee together to reach the ball!",
    parentTeach:
      "Place an interesting toy just out of reach on a soft mat. Encourage alternating left-right arm and leg movement.",
    healthySign: "Symmetric left/right limb movement and eager exploration.",
    watchSign: "Dragging one side consistently or no mobility by 11 months.",
    poseType: "crawl",
  },
  {
    id: "stand",
    ageRange: "6 – 10 Months",
    title: "Pulling Up & Standing",
    emoji: "🦒",
    childCue: "Stand tall like a giraffe!",
    childAction: "Hold the sofa and bounce your knees up and down!",
    parentTeach:
      "Place toys on a sturdy low sofa or activity table to motivate pulling up. Ensure barefoot grip on non-slip surfaces.",
    healthySign: "Bears weight evenly on both legs with upright spine alignment.",
    watchSign: "Refuses to bear weight on legs by 12 months.",
    poseType: "stand",
  },
  {
    id: "walk",
    ageRange: "9 – 15 Months",
    title: "First Independent Steps",
    emoji: "👣",
    childCue: "Step, step, hooray! Walk to Mommy & Daddy!",
    childAction: "Arms out wide for balance — take 3 big steps!",
    parentTeach:
      "Kneel a few steps away with open arms and a big smile. Avoid wheeled baby walkers; let them practice cruising along furniture.",
    healthySign: "Balanced cadence, alternating heel-to-toe steps.",
    watchSign: "Not walking independently by 18 months.",
    poseType: "walk",
  },
  {
    id: "run",
    ageRange: "14 – 24 Months",
    title: "Running & Kicking",
    emoji: "⚡",
    childCue: "Zoom like a rocket & kick the ball!",
    childAction: "Swing your arms and trot forward safely!",
    parentTeach:
      "Play gentle chase games and roll a large soft ball toward their foot. Practice climbing low cushions to build coordination.",
    healthySign: "Smooth arm-leg swing, recovers balance easily.",
    watchSign: "Frequent unexplained tripping or toe-walking past 24 months.",
    poseType: "run",
  },
];

interface EmotionCard {
  id: string;
  label: string;
  color: string;
  bg: string;
  childPrompt: string;
  speechText: string;
  parentTip: string;
  regulationNote: string;
}

const EMOTIONS: EmotionCard[] = [
  {
    id: "happy",
    label: "Happy",
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.12)",
    childPrompt: "Show a big bright smile! Can you clap your hands?",
    speechText: "Happy! I feel happy and ready to play!",
    parentTip:
      "Mirror your child's smile immediately. Shared joy builds social referencing and strong caregiver attachment.",
    regulationNote: "Healthy social smiles typically emerge by 2–6 months.",
  },
  {
    id: "curious",
    label: "Curious",
    color: "#06b6d4",
    bg: "rgba(6, 182, 212, 0.12)",
    childPrompt: "Ooh! Look with wide eyes! What do you see?",
    speechText: "Curious! Let us look and discover something new!",
    parentTip:
      "Follow your child's gaze and name what they are looking at ('Yes, that is a blue truck!'). This supercharges vocabulary.",
    regulationNote: "Joint attention (looking at object + parent) peaks at 12–18 months.",
  },
  {
    id: "frustrated",
    label: "Frustrated",
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.12)",
    childPrompt: "Take a deep belly breath like blowing out a candle!",
    speechText: "It is okay to feel frustrated. Let us take a slow breath together.",
    parentTip:
      "Stay calm and name the emotion ('You are mad because the tower fell'). Offer a hug before trying again.",
    regulationNote: "Most 2-year-olds recover from frustration within ~2 minutes with co-regulation.",
  },
  {
    id: "shy",
    label: "Shy / Scared",
    color: "#a78bfa",
    bg: "rgba(139, 92, 246, 0.12)",
    childPrompt: "It is safe here! Hold Mommy or Daddy's hand.",
    speechText: "Feeling shy is okay. You are safe with me.",
    parentTip:
      "Never force eye contact or hugs with strangers. Validate their caution and let them warm up at their own pace.",
    regulationNote: "Stranger anxiety around 8–14 months is a normal sign of attachment.",
  },
  {
    id: "surprised",
    label: "Surprised",
    color: "#f472b6",
    bg: "rgba(244, 114, 182, 0.12)",
    childPrompt: "Whoa! Open your mouth like an O! Peek-a-boo!",
    speechText: "Whoa! Peek a boo! What a fun surprise!",
    parentTip:
      "Play gentle Peek-a-Boo and pop-up games. Predictable surprises teach object permanence and emotional flexibility.",
    regulationNote: "Expressive range expansion is a key cognitive-emotional indicator.",
  },
];

interface PlayStage {
  stage: string;
  age: string;
  emoji: string;
  color: string;
  childPlay: string;
  parentGuide: string;
  milestoneFlag: string;
}

const PLAY_STAGES: PlayStage[] = [
  {
    stage: "Solitary Play",
    age: "0 – 18 Months",
    emoji: "🧱",
    color: "#22d3ee",
    childPlay: "Stack 2 big blocks and knock them down! Boom!",
    parentGuide:
      "Give safe, open-ended toys (cups, blocks). Sit nearby quietly so your child feels secure exploring alone.",
    milestoneFlag: "Expected early foundation for focus and motor control.",
  },
  {
    stage: "Parallel Play",
    age: "18 – 24 Months",
    emoji: "🚂",
    color: "#a78bfa",
    childPlay: "Drive your train next to a friend's train! Choo-choo!",
    parentGuide:
      "Arrange playdates with duplicate toys so toddlers can play side-by-side without conflict while observing peers.",
    milestoneFlag: "Builds social awareness before direct sharing begins.",
  },
  {
    stage: "Symbolic / Pretend Play",
    age: "18 – 30 Months",
    emoji: "🍌",
    color: "#f472b6",
    childPlay: "Pretend a banana is a telephone! 'Hello, Teddy!'",
    parentGuide:
      "Model pretend play: feed a doll, stir an empty pot, or make animal voices. Pretend play reflects abstract thinking.",
    milestoneFlag: "Absence of pretend play by 30 months is a key screening cue.",
  },
  {
    stage: "Cooperative Play",
    age: "3 – 4+ Years",
    emoji: "🤝",
    color: "#34d399",
    childPlay: "Let us build a giant castle together! Your turn, my turn!",
    parentGuide:
      "Introduce simple turn-taking games, shared puzzles, and role-play (doctor, shopkeeper) to teach empathy and rules.",
    milestoneFlag: "Shows mature social communication and emotional regulation.",
  },
];

const SOUND_CARDS = [
  {
    title: "Name Response",
    emoji: "🗣️",
    cue: "Call their name softly from the side",
    speak: "Hello little star! Look over here!",
    parentCheck: "Healthy response: turns head toward voice within 1–2 seconds.",
  },
  {
    title: "Puppy Sound",
    emoji: "🐶",
    cue: "Tap to hear & copy the puppy!",
    speak: "Woof woof! The happy puppy says woof woof!",
    parentCheck: "Encourages vocal imitation & auditory attention.",
  },
  {
    title: "Cow Sound",
    emoji: "🐮",
    cue: "Tap to hear & copy the cow!",
    speak: "Moooo! The friendly cow says moo!",
    parentCheck: "Animal sounds bridge babbling into first meaningful words.",
  },
  {
    title: "2-Word Phrase",
    emoji: "💬",
    cue: "Point & say two words together!",
    speak: "More ball! Big truck! Bye bye!",
    parentCheck: "Expected around 18–24 months (e.g., 'more milk', 'go out').",
  },
];

function speakText(text: string) {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.92;
    utter.pitch = 1.1;
    window.speechSynthesis.speak(utter);
  }
}

function MilestonePoseSVG({ poseType }: { poseType: MotorMilestone["poseType"] }) {
  return (
    <svg
      viewBox="0 0 200 130"
      style={{ width: "100%", maxWidth: "240px", height: "130px" }}
      aria-label={`Illustration of ${poseType} milestone`}
    >
      <defs>
        <linearGradient id="poseGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {/* Floor line */}
      <line x1="20" y1="110" x2="180" y2="110" stroke="rgba(255,255,255,0.15)" strokeWidth="3" strokeLinecap="round" />

      {poseType === "tummy" && (
        <g stroke="url(#poseGrad)" strokeWidth="6" strokeLinecap="round" fill="none">
          <circle cx="135" cy="65" r="14" fill="rgba(167,139,250,0.2)" />
          <path d="M122 78 Q90 95 55 98" />
          <path d="M118 82 L125 106 L142 106" />
          <path d="M55 98 L35 104" />
          <circle cx="165" cy="85" r="8" fill="#f59e0b" stroke="none" />
        </g>
      )}
      {poseType === "sit" && (
        <g stroke="url(#poseGrad)" strokeWidth="6" strokeLinecap="round" fill="none">
          <circle cx="90" cy="38" r="15" fill="rgba(167,139,250,0.2)" />
          <line x1="90" y1="53" x2="88" y2="92" />
          <path d="M88 92 L122 105" />
          <path d="M89 65 L118 76" />
          <circle cx="145" cy="98" r="10" fill="#22d3ee" stroke="none" />
        </g>
      )}
      {poseType === "crawl" && (
        <g stroke="url(#poseGrad)" strokeWidth="6" strokeLinecap="round" fill="none">
          <circle cx="138" cy="58" r="14" fill="rgba(167,139,250,0.2)" />
          <line x1="72" y1="74" x2="124" y2="70" />
          <path d="M120 72 L124 106" />
          <path d="M110 72 L100 106" />
          <path d="M74 74 L74 105 L56 105" />
          <circle cx="168" cy="98" r="8" fill="#f472b6" stroke="none" />
        </g>
      )}
      {poseType === "stand" && (
        <g stroke="url(#poseGrad)" strokeWidth="6" strokeLinecap="round" fill="none">
          <rect x="128" y="62" width="42" height="48" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          <circle cx="92" cy="30" r="14" fill="rgba(167,139,250,0.2)" />
          <line x1="92" y1="45" x2="92" y2="78" />
          <line x1="92" y1="78" x2="82" y2="108" />
          <line x1="92" y1="78" x2="104" y2="108" />
          <path d="M92 54 L128 65" />
        </g>
      )}
      {poseType === "walk" && (
        <g stroke="url(#poseGrad)" strokeWidth="6" strokeLinecap="round" fill="none">
          <circle cx="100" cy="28" r="14" fill="rgba(167,139,250,0.2)" />
          <line x1="100" y1="43" x2="100" y2="76" />
          <line x1="100" y1="76" x2="82" y2="108" />
          <line x1="100" y1="76" x2="118" y2="106" />
          <path d="M100 54 L72 48" />
          <path d="M100 54 L128 48" />
        </g>
      )}
      {poseType === "run" && (
        <g stroke="url(#poseGrad)" strokeWidth="6" strokeLinecap="round" fill="none">
          <circle cx="110" cy="28" r="14" fill="rgba(167,139,250,0.2)" />
          <line x1="108" y1="43" x2="96" y2="75" />
          <path d="M96 75 L70 96 L58 90" />
          <path d="M96 75 L118 92 L126 108" />
          <path d="M104 52 L130 44" />
          <path d="M104 52 L78 60" />
          <circle cx="152" cy="96" r="10" fill="#10b981" stroke="none" />
        </g>
      )}
    </svg>
  );
}

function EmotionFaceSVG({ emotion }: { emotion: EmotionCard }) {
  return (
    <svg viewBox="0 0 120 120" style={{ width: "110px", height: "110px" }} aria-label={emotion.label}>
      <circle cx="60" cy="60" r="50" fill={emotion.bg} stroke={emotion.color} strokeWidth="3.5" />
      {/* Eyes */}
      {emotion.id === "happy" && (
        <>
          <path d="M36 48 Q42 40 48 48" stroke={emotion.color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M72 48 Q78 40 84 48" stroke={emotion.color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M38 70 Q60 92 82 70" stroke={emotion.color} strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )}
      {emotion.id === "curious" && (
        <>
          <circle cx="42" cy="48" r="5.5" fill={emotion.color} />
          <circle cx="78" cy="48" r="5.5" fill={emotion.color} />
          <path d="M34 36 Q42 32 50 36" stroke={emotion.color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M70 33 Q78 29 86 35" stroke={emotion.color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="60" cy="76" r="6" fill="none" stroke={emotion.color} strokeWidth="3" />
        </>
      )}
      {emotion.id === "frustrated" && (
        <>
          <line x1="34" y1="38" x2="49" y2="44" stroke={emotion.color} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="86" y1="38" x2="71" y2="44" stroke={emotion.color} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="42" cy="50" r="4.5" fill={emotion.color} />
          <circle cx="78" cy="50" r="4.5" fill={emotion.color} />
          <path d="M40 80 Q60 66 80 80" stroke={emotion.color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {emotion.id === "shy" && (
        <>
          <circle cx="42" cy="50" r="4.5" fill={emotion.color} />
          <circle cx="78" cy="50" r="4.5" fill={emotion.color} />
          <circle cx="32" cy="63" r="6" fill="rgba(244,114,182,0.35)" />
          <circle cx="88" cy="63" r="6" fill="rgba(244,114,182,0.35)" />
          <path d="M46 76 Q60 72 74 76" stroke={emotion.color} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {emotion.id === "surprised" && (
        <>
          <circle cx="42" cy="46" r="6" fill={emotion.color} />
          <circle cx="78" cy="46" r="6" fill={emotion.color} />
          <ellipse cx="60" cy="77" rx="9" ry="12" fill="none" stroke={emotion.color} strokeWidth="3.5" />
        </>
      )}
    </svg>
  );
}

export default function Module3BehaviorEdu({ childAgeMonths }: { childAgeMonths: number }) {
  const [audience, setAudience] = useState<AudienceMode>("both");
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>("walk");
  const [selectedEmotionId, setSelectedEmotionId] = useState<string>("happy");
  const [activeStarPos, setActiveStarPos] = useState<"left" | "center" | "right">("center");

  const activeMilestone =
    MOTOR_MILESTONES.find((m) => m.id === selectedMilestoneId) || MOTOR_MILESTONES[0];
  const activeEmotion = EMOTIONS.find((e) => e.id === selectedEmotionId) || EMOTIONS[0];

  const showParent = audience === "both" || audience === "parent";
  const showChild = audience === "both" || audience === "child";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }} id="view-content-behavior">
      {/* Top Visual Header & Audience Switcher (Zero Inputs) */}
      <div
        className="glass-panel"
        style={{
          borderRadius: "18px",
          padding: "1.75rem",
          background: "linear-gradient(135deg, rgba(244, 114, 182, 0.12) 0%, rgba(139, 92, 246, 0.1) 100%)",
          borderColor: "rgba(244, 114, 182, 0.25)",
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
              background: "rgba(244, 114, 182, 0.18)",
              border: "1px solid rgba(244, 114, 182, 0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f472b6",
              flexShrink: 0,
            }}
          >
            <Brain size={30} />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
              <span className="module-badge badge-rose">Module 3 • Visual Learning Studio</span>
              {childAgeMonths > 0 && (
                <span className="tech-pill">Child Age: {childAgeMonths} months</span>
              )}
            </div>
            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, marginTop: "0.35rem" }}>
              Behavioral, Cognitive & Play Training
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
              Visual, interactive lessons for both parents and toddlers—explore motor milestones,
              emotions, sound cues, and play stages with zero forms or inputs.
            </p>
          </div>
        </div>

        {/* Audience Mode Selector */}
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
            { id: "child", label: "Kid Play Mode", icon: <Baby size={15} /> },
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
                    ? "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)"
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

      {/* SECTION 1: VISUAL MOTOR MILESTONE PATH */}
      <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <Footprints size={22} style={{ color: "#a78bfa" }} />
            <div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>1. Gross Motor Milestone Journey</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                Tap any stage to see the visual posture guide and parent/child coaching.
              </p>
            </div>
          </div>
          <span className="tech-pill">WHO Motor Windows (0–24m)</span>
        </div>

        {/* Clickable Milestone Pills */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "0.75rem",
            marginBottom: "1.5rem",
          }}
        >
          {MOTOR_MILESTONES.map((m) => {
            const isSelected = m.id === activeMilestone.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMilestoneId(m.id)}
                style={{
                  textAlign: "left",
                  padding: "0.9rem",
                  borderRadius: "14px",
                  cursor: "pointer",
                  border: isSelected
                    ? "1px solid rgba(167, 139, 250, 0.7)"
                    : "1px solid var(--border-light)",
                  background: isSelected
                    ? "rgba(139, 92, 246, 0.16)"
                    : "rgba(255, 255, 255, 0.02)",
                  color: "var(--text-main)",
                  transition: "var(--transition-fast)",
                }}
              >
                <div style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>{m.emoji}</div>
                <div style={{ fontSize: "0.75rem", color: "#c084fc", fontWeight: 700 }}>{m.ageRange}</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 700, marginTop: "0.15rem" }}>{m.title}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Milestone Visual Detail */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
            alignItems: "stretch",
            background: "rgba(255, 255, 255, 0.02)",
            borderRadius: "16px",
            padding: "1.25rem",
            border: "1px solid var(--border-light)",
          }}
        >
          {/* Visual Pose Illustration */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(10, 12, 22, 0.65)",
              borderRadius: "14px",
              padding: "1rem",
              border: "1px solid rgba(139, 92, 246, 0.2)",
            }}
          >
            <MilestonePoseSVG poseType={activeMilestone.poseType} />
            <div style={{ fontSize: "0.95rem", fontWeight: 700, marginTop: "0.5rem" }}>
              {activeMilestone.emoji} {activeMilestone.title}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Expected Window: {activeMilestone.ageRange}
            </div>
          </div>

          {/* Child Play Card */}
          {showChild && (
            <div
              style={{
                background: "rgba(6, 182, 212, 0.08)",
                border: "1px solid rgba(6, 182, 212, 0.25)",
                borderRadius: "14px",
                padding: "1.15rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "0.75rem",
              }}
            >
              <div>
                <span className="module-badge badge-cyan">For Child • Play Together</span>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 800, marginTop: "0.6rem" }}>
                  {activeMilestone.childCue}
                </h4>
                <p style={{ fontSize: "0.92rem", color: "var(--text-main)", marginTop: "0.4rem" }}>
                  {activeMilestone.childAction}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ alignSelf: "flex-start", padding: "0.5rem 0.9rem", fontSize: "0.82rem" }}
                onClick={() => speakText(`${activeMilestone.childCue} ${activeMilestone.childAction}`)}
              >
                <Volume2 size={15} /> Read Aloud to Child
              </button>
            </div>
          )}

          {/* Parent Coaching Card */}
          {showParent && (
            <div
              style={{
                background: "rgba(139, 92, 246, 0.08)",
                border: "1px solid rgba(139, 92, 246, 0.25)",
                borderRadius: "14px",
                padding: "1.15rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.65rem",
              }}
            >
              <span className="module-badge badge-purple" style={{ alignSelf: "flex-start" }}>
                For Parents • How to Train & Spot
              </span>
              <p style={{ fontSize: "0.88rem", color: "var(--text-main)" }}>
                {activeMilestone.parentTeach}
              </p>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.83rem", color: "#6ee7b7" }}>
                <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{activeMilestone.healthySign}</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.83rem", color: "#fcd34d" }}>
                <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{activeMilestone.watchSign}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 2: EMOTION MIRROR & SOCIAL ATTENTION */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {/* Emotion & Regulation Mirror */}
        <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Smile size={22} style={{ color: "#f472b6" }} />
            <div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>2. Emotion & Expression Mirror</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                Teach toddlers to recognize & name feelings visually.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {EMOTIONS.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => setSelectedEmotionId(e.id)}
                className="btn"
                style={{
                  padding: "0.45rem 0.85rem",
                  fontSize: "0.82rem",
                  borderRadius: "9999px",
                  background: selectedEmotionId === e.id ? e.bg : "rgba(255,255,255,0.03)",
                  border: `1px solid ${selectedEmotionId === e.id ? e.color : "var(--border-light)"}`,
                  color: selectedEmotionId === e.id ? e.color : "var(--text-muted)",
                }}
              >
                {e.label}
              </button>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
              flexWrap: "wrap",
              background: "rgba(255,255,255,0.02)",
              borderRadius: "14px",
              padding: "1.1rem",
              border: "1px solid var(--border-light)",
            }}
          >
            <EmotionFaceSVG emotion={activeEmotion} />
            <div style={{ flex: 1, minWidth: "180px", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div style={{ fontSize: "1.15rem", fontWeight: 800, color: activeEmotion.color }}>
                {activeEmotion.label}
              </div>
              {showChild && (
                <p style={{ fontSize: "0.88rem", color: "var(--text-main)" }}>
                  <strong>Child Game:</strong> {activeEmotion.childPrompt}
                </p>
              )}
              {showParent && (
                <p style={{ fontSize: "0.83rem", color: "var(--text-muted)" }}>
                  <strong>Parent Coaching:</strong> {activeEmotion.parentTip}
                </p>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                style={{ alignSelf: "flex-start", padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
                onClick={() => speakText(activeEmotion.speechText)}
              >
                <Volume2 size={14} /> Hear Expression
              </button>
            </div>
          </div>
          {showParent && (
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              <Sparkles size={13} style={{ display: "inline", marginRight: "0.35rem", color: "#a78bfa" }} />
              {activeEmotion.regulationNote}
            </div>
          )}
        </div>

        {/* Joint Attention & Eye Contact Game */}
        <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Eye size={22} style={{ color: "#22d3ee" }} />
            <div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>3. Attention & Gaze Training</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                Interactive star-tracking game for kids & joint-attention loop for parents.
              </p>
            </div>
          </div>

          {/* Interactive Star Tracker Visual */}
          <div
            style={{
              background: "rgba(10, 12, 22, 0.7)",
              borderRadius: "14px",
              padding: "1rem",
              border: "1px solid rgba(6, 182, 212, 0.25)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.85rem",
            }}
          >
            <div style={{ fontSize: "0.82rem", color: "#22d3ee", fontWeight: 600 }}>
              Tap a position — ask your child to follow the glowing star with their eyes!
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
                padding: "0.75rem 1.25rem",
                background: "rgba(255,255,255,0.02)",
                borderRadius: "12px",
              }}
            >
              {(["left", "center", "right"] as const).map((pos) => {
                const active = activeStarPos === pos;
                return (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => {
                      setActiveStarPos(pos);
                      speakText(`Look ${pos}! Follow the bright star!`);
                    }}
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      border: active ? "2px solid #f59e0b" : "1px dashed var(--border-light)",
                      background: active ? "rgba(245, 158, 11, 0.2)" : "transparent",
                      color: active ? "#fbbf24" : "var(--text-dim)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transform: active ? "scale(1.15)" : "scale(1)",
                      transition: "var(--transition-fast)",
                    }}
                    aria-label={`Move star ${pos}`}
                  >
                    <Star size={24} fill={active ? "#fbbf24" : "none"} />
                  </button>
                );
              })}
            </div>
          </div>

          {showParent && (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
              <strong style={{ color: "var(--text-main)" }}>Parent 3-Step Joint Attention Loop:</strong>
              <span>1. Hold a toy near your eyes so your child sees your face too.</span>
              <span>2. Point & name it enthusiastically (&ldquo;Look, a yellow star!&rdquo;).</span>
              <span>3. Celebrate when your child looks back at your eyes and smiles.</span>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: SOUND-RESPONSE & LANGUAGE CARDS */}
      <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "1rem" }}>
          <MessageCircle size={22} style={{ color: "#34d399" }} />
          <div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>4. Sound-Response & Language Play</h3>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
              Tap any card to play a gentle spoken prompt for your toddler and observe head-turn & vocal response.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "1rem",
          }}
        >
          {SOUND_CARDS.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => speakText(card.speak)}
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
                gap: "0.45rem",
                transition: "var(--transition-fast)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "1.6rem" }}>{card.emoji}</span>
                <Volume2 size={16} style={{ color: "#34d399" }} />
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{card.title}</div>
              {showChild && <div style={{ fontSize: "0.84rem", color: "#6ee7b7" }}>{card.cue}</div>}
              {showParent && (
                <div style={{ fontSize: "0.79rem", color: "var(--text-muted)" }}>{card.parentCheck}</div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 4: PLAY STAGES VISUAL GUIDE */}
      <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "1rem" }}>
          <Puzzle size={22} style={{ color: "#f59e0b" }} />
          <div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>5. Developmental Play Stages</h3>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
              How play evolves from solo exploration to imaginative & cooperative social play.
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
          {PLAY_STAGES.map((p) => (
            <div
              key={p.stage}
              style={{
                padding: "1.15rem",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${p.color}40`,
                display: "flex",
                flexDirection: "column",
                gap: "0.55rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: "1.6rem" }}>{p.emoji}</span>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: p.color }}>{p.age}</span>
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: 700 }}>{p.stage}</h4>
              {showChild && (
                <p style={{ fontSize: "0.84rem", color: "var(--text-main)" }}>
                  <strong>Play Idea:</strong> {p.childPlay}
                </p>
              )}
              {showParent && (
                <>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{p.parentGuide}</p>
                  <div style={{ fontSize: "0.76rem", color: p.color, fontWeight: 600 }}>
                    {p.milestoneFlag}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 5: LANGUAGE LADDER & DAILY 10-MINUTE BONDING ROUTINE */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <h3 style={{ fontSize: "1.12rem", fontWeight: 700 }}>6. Language &amp; Speech Ladder (0–36m)</h3>
          {[
            { age: "0–6m", stage: "Cooing & Social Babble", tip: "Respond to babbles like a real conversation ('conversational turns')." },
            { age: "7–12m", stage: "Mama / Dada & Gestures", tip: "Wave bye-bye, point to objects, and clap hands together." },
            { age: "12–18m", stage: "First 5–20 Single Words", tip: "Name everyday objects slowly during meals and bath time." },
            { age: "18–24m", stage: "2-Word Phrases", tip: "Expand 1 word into 2: Child says 'Ball' → You say 'Blue ball!'" },
            { age: "24–36m", stage: "Short Sentences & Questions", tip: "Ask open questions: 'Where did Teddy go?' instead of yes/no." },
          ].map((l) => (
            <div
              key={l.age}
              style={{
                padding: "0.75rem 0.9rem",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border-light)",
                display: "flex",
                gap: "0.75rem",
                alignItems: "flex-start",
              }}
            >
              <span className="module-badge badge-purple" style={{ flexShrink: 0 }}>{l.age}</span>
              <div>
                <div style={{ fontSize: "0.9rem", fontWeight: 700 }}>{l.stage}</div>
                {showParent && <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>{l.tip}</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.75rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <h3 style={{ fontSize: "1.12rem", fontWeight: 700 }}>7. Daily 10-Minute Parent-Child Routine</h3>
          <p style={{ fontSize: "0.83rem", color: "var(--text-muted)" }}>
            Tap any step to hear a friendly activity prompt for your toddler:
          </p>
          {[
            { time: "3 Min", title: "Face-to-Face Song & Smile", speech: "Let us sing and clap our hands together! Yay!" },
            { time: "4 Min", title: "Point & Name Picture Book", speech: "Look at the book! Can you point to the puppy?" },
            { time: "3 Min", title: "Roll & Catch Soft Ball", speech: "Ready, set, roll the ball! Catch it with both hands!" },
          ].map((r) => (
            <button
              key={r.title}
              type="button"
              onClick={() => speakText(r.speech)}
              style={{
                textAlign: "left",
                padding: "0.9rem 1rem",
                borderRadius: "12px",
                background: "rgba(16, 185, 129, 0.08)",
                border: "1px solid rgba(16, 185, 129, 0.25)",
                color: "var(--text-main)",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#34d399" }}>{r.time}</div>
                <div style={{ fontSize: "0.92rem", fontWeight: 700 }}>{r.title}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{r.speech}</div>
              </div>
              <Volume2 size={16} style={{ color: "#34d399", flexShrink: 0 }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
