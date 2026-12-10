"use client";

import { useState } from "react";
import {
  Sparkles,
  Volume2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Star,
  Trophy,
  CheckCircle2,
  Layers,
  HelpCircle,
} from "lucide-react";

type Mode = "flashcards" | "quiz";
type Category = "All" | "Animals" | "Fruits & Veggies" | "Colors & Shapes" | "Body & Hygiene" | "Good Habits";

interface Flashcard {
  id: string;
  category: Exclude<Category, "All">;
  title: string;
  emoji: string;
  color: string;
  bg: string;
  kidFact: string;
  parentTip: string;
  speech: string;
  shapeSvg?: "circle" | "star" | "triangle" | "heart";
}

const FLASHCARDS: Flashcard[] = [
  // Animals
  { id: "lion", category: "Animals", title: "Lion", emoji: "🦁", color: "#f59e0b", bg: "rgba(245,158,11,0.14)", kidFact: "The brave lion says ROAR! Can you roar softly?", parentTip: "Animal sounds build auditory discrimination and early consonant speech.", speech: "Lion! The friendly lion says roar!" },
  { id: "elephant", category: "Animals", title: "Elephant", emoji: "🐘", color: "#06b6d4", bg: "rgba(6,182,212,0.14)", kidFact: "Elephants have a long trunk to drink water and wave hello!", parentTip: "Ask your toddler to swing their arm like a trunk for gross-motor imitation.", speech: "Elephant! Look at the big elephant with a long trunk!" },
  { id: "puppy", category: "Animals", title: "Puppy", emoji: "🐶", color: "#a78bfa", bg: "rgba(139,92,246,0.14)", kidFact: "The happy puppy wags its tail and says Woof Woof!", parentTip: "Repeating 'woof woof' encourages two-syllable babbling and vocal play.", speech: "Puppy! The happy puppy says woof woof!" },
  { id: "duck", category: "Animals", title: "Duck", emoji: "🦆", color: "#10b981", bg: "rgba(16,185,129,0.14)", kidFact: "Yellow ducklings swim in the pond and say Quack Quack!", parentTip: "Great for practicing lip rounding ('oo' / 'qu') and counting ducks.", speech: "Duck! The little duck says quack quack!" },
  { id: "butterfly", category: "Animals", title: "Butterfly", emoji: "🦋", color: "#f472b6", bg: "rgba(244,114,182,0.14)", kidFact: "Butterflies flutter softly with colorful wings!", parentTip: "Tracking fluttering fingers helps visual smooth-pursuit eye control.", speech: "Butterfly! Flutter, flutter like a pretty butterfly!" },

  // Fruits & Veggies
  { id: "apple", category: "Fruits & Veggies", title: "Red Apple", emoji: "🍎", color: "#ef4444", bg: "rgba(239,68,68,0.14)", kidFact: "Crunchy red apples give us energy to run and jump!", parentTip: "Slice thinly or steam for younger toddlers to prevent choking.", speech: "Red Apple! Crunchy, sweet, and healthy!" },
  { id: "banana", category: "Fruits & Veggies", title: "Yellow Banana", emoji: "🍌", color: "#eab308", bg: "rgba(234,179,8,0.14)", kidFact: "Peel the yellow banana! It is soft and yummy!", parentTip: "Rich in potassium; peeling helps fine-motor pincer grasp.", speech: "Yellow Banana! Peel and eat a yummy banana!" },
  { id: "carrot", category: "Fruits & Veggies", title: "Orange Carrot", emoji: "🥕", color: "#f97316", bg: "rgba(249,115,22,0.14)", kidFact: "Carrots help our eyes see bright and clear!", parentTip: "High in Vitamin A (beta-carotene), protecting eye clarity & immunity.", speech: "Orange Carrot! Carrots keep your eyes super strong!" },
  { id: "spinach", category: "Fruits & Veggies", title: "Green Spinach", emoji: "🥬", color: "#10b981", bg: "rgba(16,185,129,0.14)", kidFact: "Green leaves make our muscles and blood super strong!", parentTip: "Provides plant iron and folate; pair with lemon/tomato for absorption.", speech: "Green Spinach! Leafy greens make you strong!" },
  { id: "mango", category: "Fruits & Veggies", title: "Sweet Mango", emoji: "🥭", color: "#f59e0b", bg: "rgba(245,158,11,0.14)", kidFact: "Juicy golden mango is full of sunshine vitamins!", parentTip: "Excellent source of Vitamin A & C for toddler immunity.", speech: "Sweet Mango! Juicy and full of vitamins!" },

  // Colors & Shapes
  { id: "circle", category: "Colors & Shapes", title: "Blue Circle", emoji: "🔵", color: "#3b82f6", bg: "rgba(59,130,246,0.14)", kidFact: "Round and round like a bouncy ball or a wheel!", parentTip: "Point out round objects around the room (plates, clocks, balls).", speech: "Blue Circle! Round and round like a ball!", shapeSvg: "circle" },
  { id: "star", category: "Colors & Shapes", title: "Golden Star", emoji: "⭐", color: "#fbbf24", bg: "rgba(251,191,36,0.14)", kidFact: "Twinkle, twinkle little star high up in the sky!", parentTip: "Visual shape matching builds early pre-math spatial awareness.", speech: "Golden Star! Twinkle twinkle little star!", shapeSvg: "star" },
  { id: "triangle", category: "Colors & Shapes", title: "Green Triangle", emoji: "🔺", color: "#10b981", bg: "rgba(16,185,129,0.14)", kidFact: "1, 2, 3 pointy corners! Just like a pizza slice!", parentTip: "Count the 3 sides together with your finger to teach early numeracy.", speech: "Green Triangle! One, two, three sides!", shapeSvg: "triangle" },
  { id: "heart", category: "Colors & Shapes", title: "Pink Heart", emoji: "💖", color: "#f472b6", bg: "rgba(244,114,182,0.14)", kidFact: "A warm heart means love, hugs, and kindness!", parentTip: "Connect shapes to feelings—put hands on chest to feel heartbeat.", speech: "Pink Heart! Full of love and big hugs!", shapeSvg: "heart" },

  // Body & Hygiene
  { id: "brush", category: "Body & Hygiene", title: "Brush Teeth", emoji: "🪥", color: "#22d3ee", bg: "rgba(6,182,212,0.14)", kidFact: "Brush up, brush down, keep our shiny teeth clean!", parentTip: "Use a rice-grain smear of fluoride toothpaste twice daily.", speech: "Brush your teeth! Shiny, clean, and bright!" },
  { id: "wash", category: "Body & Hygiene", title: "Wash Hands", emoji: "🧼", color: "#38bdf8", bg: "rgba(56,189,248,0.14)", kidFact: "Bubbles and water wash all the tiny germs away!", parentTip: "Sing 'Happy Birthday' while washing hands before every meal.", speech: "Wash your hands with soap and bubbles!" },
  { id: "water", category: "Body & Hygiene", title: "Drink Water", emoji: "💧", color: "#60a5fa", bg: "rgba(96,165,250,0.14)", kidFact: "Cool clean water keeps our body happy and hydrated!", parentTip: "Offer water regularly between meals instead of sugary juices.", speech: "Drink water! Stay cool, happy, and healthy!" },
  { id: "sleep", category: "Body & Hygiene", title: "Bedtime Sleep", emoji: "😴", color: "#a78bfa", bg: "rgba(139,92,246,0.14)", kidFact: "When we sleep at night, our body and brain grow tall!", parentTip: "Toddlers need 11–14 hours of sleep; growth hormone peaks during deep sleep.", speech: "Time to sleep! Sweet dreams help you grow tall!" },

  // Good Habits
  { id: "books", category: "Good Habits", title: "Read Books", emoji: "📖", color: "#10b981", bg: "rgba(16,185,129,0.14)", kidFact: "Stories take us on adventures! Point to the pictures!", parentTip: "15 minutes of daily picture-book reading doubles early vocabulary.", speech: "Read a book! Stories are full of fun adventures!" },
  { id: "share", category: "Good Habits", title: "Share Toys", emoji: "🤝", color: "#f472b6", bg: "rgba(244,114,182,0.14)", kidFact: "Taking turns makes playtime twice as fun with friends!", parentTip: "Model turn-taking ('My turn, your turn') during block play.", speech: "Share your toys! Playing together is so much fun!" },
  { id: "thankyou", category: "Good Habits", title: "Say Thank You", emoji: "🙏", color: "#fbbf24", bg: "rgba(251,191,36,0.14)", kidFact: "Kind words like Please and Thank You make everyone smile!", parentTip: "Praise polite gestures immediately so social communication sticks.", speech: "Say please and thank you! Kind words make people smile!" },
  { id: "cleanup", category: "Good Habits", title: "Tidy Up Toys", emoji: "🧺", color: "#22d3ee", bg: "rgba(6,182,212,0.14)", kidFact: "Put blocks back in the basket so nobody trips!", parentTip: "Prevents home fall hazards while teaching responsibility.", speech: "Tidy up! Put your toys safely in the basket!" },
];

interface QuizQuestion {
  id: string;
  category: Exclude<Category, "All">;
  question: string;
  speech: string;
  options: { label: string; emoji: string; isCorrect: boolean }[];
  praise: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    category: "Fruits & Veggies",
    question: "Which food helps our eyes see bright and clear?",
    speech: "Which food helps our eyes see bright and clear?",
    options: [
      { label: "Orange Carrot", emoji: "🥕", isCorrect: true },
      { label: "Toy Truck", emoji: "🚚", isCorrect: false },
      { label: "Wall Plug", emoji: "🔌", isCorrect: false },
    ],
    praise: "Awesome! Carrots have Vitamin A for strong eyes!",
  },
  {
    id: "q2",
    category: "Body & Hygiene",
    question: "What do we do with soap and water before eating?",
    speech: "What do we do with soap and water before eating?",
    options: [
      { label: "Wash Hands", emoji: "🧼", isCorrect: true },
      { label: "Watch TV", emoji: "📺", isCorrect: false },
      { label: "Run on Stairs", emoji: "🪜", isCorrect: false },
    ],
    praise: "Yay! Washing hands keeps germs away!",
  },
  {
    id: "q3",
    category: "Animals",
    question: "Which friendly animal has a long trunk and big ears?",
    speech: "Which friendly animal has a long trunk and big ears?",
    options: [
      { label: "Duck", emoji: "🦆", isCorrect: false },
      { label: "Elephant", emoji: "🐘", isCorrect: true },
      { label: "Butterfly", emoji: "🦋", isCorrect: false },
    ],
    praise: "Great job! That is the big elephant!",
  },
  {
    id: "q4",
    category: "Colors & Shapes",
    question: "Which shape is round like a bouncy ball?",
    speech: "Which shape is round like a bouncy ball?",
    options: [
      { label: "Blue Circle", emoji: "🔵", isCorrect: true },
      { label: "Green Triangle", emoji: "🔺", isCorrect: false },
      { label: "Golden Star", emoji: "⭐", isCorrect: false },
    ],
    praise: "Super! A circle goes round and round!",
  },
  {
    id: "q5",
    category: "Good Habits",
    question: "What helps our brain grow smarter instead of phone screens?",
    speech: "What helps our brain grow smarter instead of phone screens?",
    options: [
      { label: "Hot Stove", emoji: "🍳", isCorrect: false },
      { label: "Picture Book", emoji: "📖", isCorrect: true },
      { label: "Smartphone", emoji: "📱", isCorrect: false },
    ],
    praise: "Wonderful! Reading picture books makes our brain strong!",
  },
  {
    id: "q6",
    category: "Body & Hygiene",
    question: "What keeps our teeth shiny and clean morning and night?",
    speech: "What keeps our teeth shiny and clean morning and night?",
    options: [
      { label: "Candy", emoji: "🍬", isCorrect: false },
      { label: "Toothbrush", emoji: "🪥", isCorrect: true },
      { label: "Shoes", emoji: "👟", isCorrect: false },
    ],
    praise: "Woohoo! Brush, brush, brush those shiny teeth!",
  },
  {
    id: "q7",
    category: "Fruits & Veggies",
    question: "Which green veggie gives us iron for strong blood?",
    speech: "Which green veggie gives us iron for strong blood?",
    options: [
      { label: "Green Spinach", emoji: "🥬", isCorrect: true },
      { label: "Ice Cream", emoji: "🍨", isCorrect: false },
      { label: "Balloon", emoji: "🎈", isCorrect: false },
    ],
    praise: "Smart pick! Spinach makes our muscles and blood strong!",
  },
  {
    id: "q8",
    category: "Animals",
    question: "Which animal says 'Woof Woof' and wags its tail?",
    speech: "Which animal says woof woof and wags its tail?",
    options: [
      { label: "Lion", emoji: "🦁", isCorrect: false },
      { label: "Puppy", emoji: "🐶", isCorrect: true },
      { label: "Duck", emoji: "🦆", isCorrect: false },
    ],
    praise: "Yes! The happy puppy says woof woof!",
  },
  {
    id: "q9",
    category: "Good Habits",
    question: "Where should we put our toys after playing?",
    speech: "Where should we put our toys after playing?",
    options: [
      { label: "On the Stairs", emoji: "🪜", isCorrect: false },
      { label: "In the Toy Basket", emoji: "🧺", isCorrect: true },
      { label: "In Our Mouth", emoji: "👄", isCorrect: false },
    ],
    praise: "Great job! Tidying toys keeps everyone safe!",
  },
  {
    id: "q10",
    category: "Body & Hygiene",
    question: "What should we drink when we feel thirsty?",
    speech: "What should we drink when we feel thirsty?",
    options: [
      { label: "Clean Water", emoji: "💧", isCorrect: true },
      { label: "Soda Pop", emoji: "🥤", isCorrect: false },
      { label: "Soap Bubbles", emoji: "🧼", isCorrect: false },
    ],
    praise: "Awesome! Cool water keeps our body healthy!",
  },
];

function speakOut(text: string) {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.92;
    utter.pitch = 1.12;
    window.speechSynthesis.speak(utter);
  }
}

function ShapeVisualSVG({ shape, color }: { shape: NonNullable<Flashcard["shapeSvg"]>; color: string }) {
  return (
    <svg viewBox="0 0 120 120" style={{ width: "92px", height: "92px" }} aria-hidden="true">
      {shape === "circle" && <circle cx="60" cy="60" r="42" fill={`${color}33`} stroke={color} strokeWidth="5" />}
      {shape === "triangle" && (
        <polygon points="60,16 104,98 16,98" fill={`${color}33`} stroke={color} strokeWidth="5" strokeLinejoin="round" />
      )}
      {shape === "star" && (
        <polygon
          points="60,12 73,44 108,46 80,68 90,102 60,82 30,102 40,68 12,46 47,44"
          fill={`${color}33`}
          stroke={color}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      )}
      {shape === "heart" && (
        <path
          d="M60 100 C25 75 14 50 26 32 C37 16 54 24 60 36 C66 24 83 16 94 32 C106 50 95 75 60 100 Z"
          fill={`${color}33`}
          stroke={color}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function Module5KidsLearning() {
  const [mode, setMode] = useState<Mode>("flashcards");
  const [category, setCategory] = useState<Category>("All");
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [learnedIds, setLearnedIds] = useState<string[]>([]);

  // Quiz states
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  const filteredCards =
    category === "All" ? FLASHCARDS : FLASHCARDS.filter((c) => c.category === category);
  const safeIndex = cardIndex % Math.max(1, filteredCards.length);
  const currentCard = filteredCards[safeIndex] || FLASHCARDS[0];

  const categories: Category[] = [
    "All",
    "Animals",
    "Fruits & Veggies",
    "Colors & Shapes",
    "Body & Hygiene",
    "Good Habits",
  ];

  const toggleLearned = (id: string) => {
    setLearnedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const currentQuiz = QUIZ_QUESTIONS[quizIdx];

  const handleQuizChoice = (opt: QuizQuestion["options"][number]) => {
    if (opt.isCorrect) {
      if (!quizFeedback?.correct) {
        setScore((s) => s + 10);
        setStreak((st) => st + 1);
      }
      setQuizFeedback({ correct: true, message: currentQuiz.praise });
      speakOut(currentQuiz.praise);
    } else {
      setStreak(0);
      setQuizFeedback({
        correct: false,
        message: `Almost! ${opt.label} is not the match—try another picture!`,
      });
      speakOut("Oops, try another picture!");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }} id="view-content-learning">
      {/* Header Banner */}
      <div
        className="glass-panel"
        style={{
          borderRadius: "18px",
          padding: "1.75rem",
          background: "linear-gradient(135deg, rgba(245, 158, 11, 0.14) 0%, rgba(236, 72, 153, 0.12) 100%)",
          borderColor: "rgba(245, 158, 11, 0.3)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.25rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", maxWidth: "640px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "rgba(245, 158, 11, 0.2)",
              border: "1px solid rgba(245, 158, 11, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fbbf24",
              flexShrink: 0,
            }}
          >
            <Sparkles size={30} />
          </div>
          <div>
            <span className="module-badge" style={{ background: "rgba(245,158,11,0.15)", color: "#fcd34d", border: "1px solid rgba(245,158,11,0.35)" }}>
              Module 5 • Kids Flashcards &amp; Visual Quiz
            </span>
            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, marginTop: "0.35rem" }}>
              Interactive Visual Learning &amp; Wellness Quiz
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
              Explore {FLASHCARDS.length} colorful flashcards and {QUIZ_QUESTIONS.length} picture quiz games designed for toddler vocabulary, healthy habits, and joyful parent-child learning.
            </p>
          </div>
        </div>

        {/* Mode Toggle */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            background: "rgba(5, 6, 11, 0.6)",
            padding: "0.35rem",
            borderRadius: "12px",
            border: "1px solid var(--border-light)",
          }}
        >
          <button
            type="button"
            className="btn"
            onClick={() => setMode("flashcards")}
            style={{
              padding: "0.55rem 1rem",
              fontSize: "0.85rem",
              borderRadius: "9px",
              background: mode === "flashcards" ? "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)" : "transparent",
              color: mode === "flashcards" ? "#fff" : "var(--text-muted)",
            }}
          >
            <Layers size={15} /> Flashcards ({FLASHCARDS.length})
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setMode("quiz")}
            style={{
              padding: "0.55rem 1rem",
              fontSize: "0.85rem",
              borderRadius: "9px",
              background: mode === "quiz" ? "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)" : "transparent",
              color: mode === "quiz" ? "#fff" : "var(--text-muted)",
            }}
          >
            <HelpCircle size={15} /> Visual Quiz ({QUIZ_QUESTIONS.length})
          </button>
        </div>
      </div>

      {/* FLASHCARDS MODE */}
      {mode === "flashcards" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Category Filter + Progress */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className="btn"
                  style={{
                    padding: "0.45rem 0.9rem",
                    fontSize: "0.8rem",
                    borderRadius: "9999px",
                    background: category === cat ? "rgba(245, 158, 11, 0.2)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${category === cat ? "#f59e0b" : "var(--border-light)"}`,
                    color: category === cat ? "#fcd34d" : "var(--text-muted)",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="tech-pill" style={{ color: "#fbbf24", borderColor: "rgba(251,191,36,0.35)" }}>
              ⭐ Learned: {learnedIds.length} / {FLASHCARDS.length}
            </div>
          </div>

          {/* Active Big Flashcard */}
          <div
            className="glass-panel"
            style={{
              borderRadius: "22px",
              padding: "2rem",
              background: currentCard.bg,
              border: `2px solid ${currentCard.color}66`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "1.25rem",
              maxWidth: "680px",
              width: "100%",
              margin: "0 auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
              <span className="tech-pill" style={{ color: currentCard.color, borderColor: `${currentCard.color}55` }}>
                {currentCard.category} • Card {safeIndex + 1} of {filteredCards.length}
              </span>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: "0.4rem 0.75rem", fontSize: "0.78rem" }}
                onClick={() => toggleLearned(currentCard.id)}
              >
                <Star
                  size={14}
                  fill={learnedIds.includes(currentCard.id) ? "#fbbf24" : "none"}
                  style={{ color: learnedIds.includes(currentCard.id) ? "#fbbf24" : "var(--text-muted)" }}
                />
                {learnedIds.includes(currentCard.id) ? "Learned!" : "Mark Learned"}
              </button>
            </div>

            {/* Visual Graphic */}
            <div
              onClick={() => {
                setIsFlipped((f) => !f);
                speakOut(currentCard.speech);
              }}
              style={{
                cursor: "pointer",
                padding: "1.5rem 2rem",
                borderRadius: "20px",
                background: "rgba(5, 6, 11, 0.55)",
                border: `1px solid ${currentCard.color}44`,
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              {currentCard.shapeSvg ? (
                <ShapeVisualSVG shape={currentCard.shapeSvg} color={currentCard.color} />
              ) : (
                <div style={{ fontSize: "5.25rem", lineHeight: 1 }}>{currentCard.emoji}</div>
              )}

              <h3 style={{ fontSize: "2rem", fontWeight: 800, color: "#fff" }}>{currentCard.title}</h3>

              {!isFlipped ? (
                <p style={{ fontSize: "0.95rem", color: currentCard.color, fontWeight: 600 }}>
                  Tap card to flip &amp; hear! 🔊
                </p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", maxWidth: "500px" }}>
                  <p style={{ fontSize: "1.02rem", color: "#fff", fontWeight: 600 }}>{currentCard.kidFact}</p>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", borderTop: "1px solid var(--border-light)", paddingTop: "0.5rem" }}>
                    <strong>Parent Tip:</strong> {currentCard.parentTip}
                  </p>
                </div>
              )}
            </div>

            {/* Card Controls */}
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem" }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setCardIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
                  setIsFlipped(false);
                }}
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => speakOut(currentCard.speech)}
              >
                <Volume2 size={16} /> Read Aloud
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsFlipped((f) => !f)}
              >
                <RotateCw size={15} /> Flip
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  const rand = Math.floor(Math.random() * filteredCards.length);
                  setCardIndex(rand);
                  setIsFlipped(false);
                }}
              >
                <Shuffle size={15} /> Random
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setCardIndex((prev) => (prev + 1) % filteredCards.length);
                  setIsFlipped(false);
                }}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* All Cards Visual Quick-Jump Grid */}
          <div className="glass-panel" style={{ borderRadius: "18px", padding: "1.5rem" }}>
            <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.9rem" }}>
              Quick Visual Deck ({filteredCards.length} Cards)
            </h4>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(125px, 1fr))",
                gap: "0.75rem",
              }}
            >
              {filteredCards.map((c, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCardIndex(idx);
                      setIsFlipped(false);
                      speakOut(c.title);
                    }}
                    style={{
                      padding: "0.85rem 0.6rem",
                      borderRadius: "12px",
                      background: active ? c.bg : "rgba(255,255,255,0.02)",
                      border: `1px solid ${active ? c.color : "var(--border-light)"}`,
                      color: "#fff",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>{c.emoji}</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700 }}>{c.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VISUAL QUIZ MODE */}
      {mode === "quiz" && (
        <div
          className="glass-panel"
          style={{
            borderRadius: "20px",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            maxWidth: "780px",
            width: "100%",
            margin: "0 auto",
          }}
        >
          {/* Scoreboard */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
            <span className="module-badge badge-purple">
              Question {quizIdx + 1} of {QUIZ_QUESTIONS.length} • {currentQuiz.category}
            </span>
            <div style={{ display: "flex", gap: "0.6rem" }}>
              <span className="tech-pill" style={{ color: "#fbbf24" }}>
                <Trophy size={13} style={{ display: "inline", marginRight: "4px" }} />
                Score: {score}
              </span>
              <span className="tech-pill" style={{ color: "#34d399" }}>
                🔥 Streak: {streak}
              </span>
            </div>
          </div>

          {/* Question */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
            <h3 style={{ fontSize: "1.35rem", fontWeight: 800 }}>{currentQuiz.question}</h3>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: "0.45rem 0.85rem", fontSize: "0.82rem" }}
              onClick={() => speakOut(currentQuiz.speech)}
            >
              <Volume2 size={15} /> Hear Question
            </button>
          </div>

          {/* Visual Choice Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1rem" }}>
            {currentQuiz.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleQuizChoice(opt)}
                style={{
                  padding: "1.5rem 1rem",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid var(--border-light)",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.75rem",
                  transition: "var(--transition-fast)",
                }}
              >
                <span style={{ fontSize: "3.5rem", lineHeight: 1 }}>{opt.emoji}</span>
                <span style={{ fontSize: "1.02rem", fontWeight: 700 }}>{opt.label}</span>
              </button>
            ))}
          </div>

          {/* Feedback */}
          {quizFeedback && (
            <div
              style={{
                padding: "1rem 1.25rem",
                borderRadius: "14px",
                background: quizFeedback.correct ? "rgba(16,185,129,0.16)" : "rgba(245,158,11,0.16)",
                border: `1px solid ${quizFeedback.correct ? "#10b981" : "#f59e0b"}`,
                color: quizFeedback.correct ? "#6ee7b7" : "#fcd34d",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <CheckCircle2 size={18} />
                {quizFeedback.message}
              </span>
              {quizFeedback.correct && (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: "0.45rem 0.9rem", fontSize: "0.84rem" }}
                  onClick={() => {
                    setQuizIdx((i) => (i + 1) % QUIZ_QUESTIONS.length);
                    setQuizFeedback(null);
                  }}
                >
                  Next Question →
                </button>
              )}
            </div>
          )}

          {/* Skip / Reset Controls */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.5rem" }}>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: "0.45rem 0.9rem", fontSize: "0.82rem" }}
              onClick={() => {
                setQuizIdx((i) => (i - 1 + QUIZ_QUESTIONS.length) % QUIZ_QUESTIONS.length);
                setQuizFeedback(null);
              }}
            >
              ← Prev Question
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: "0.45rem 0.9rem", fontSize: "0.82rem" }}
              onClick={() => {
                setQuizIdx((i) => (i + 1) % QUIZ_QUESTIONS.length);
                setQuizFeedback(null);
              }}
            >
              Next Question →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
