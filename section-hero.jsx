/* global React */
const { useEffect: useEffS, useState: useStS, useRef: useRefS } = React;

/* ============ DATA ============ */
const PROJECTS = [
  {
    id: "p1",
    title: "COMPOSAIR",
    tag: "Creative Tool · Python",
    year: "2024",
    role: "Solo Dev",
    desc: "Webcam-based MIDI instrument. Pinch your fingers in the air and the program plays notes. Real-time hand tracking at 30 FPS via MediaPipe, FluidSynth for audio, mido for MIDI export. Ships as a standalone cross-platform executable. 69 unit tests across gesture math, pinch state machine, velocity estimator and MIDI format.",
    stack: ["Python", "MediaPipe", "OpenCV", "FluidSynth", "mido", "PyInstaller"],
    accent: "crimson",
    type: "TOOL",
    url: "https://github.com/MrDarkey45/ComposAir",
    wip: true
  },
  {
    id: "p2",
    title: "E-CLINIQ",
    tag: "React + Node",
    year: "2024",
    role: "Lead Dev",
    desc: "Medical practice management system with role-based access control across four user types (Nurse, Doctor, Admin, Patient). JWT auth, appointment scheduling with conflict detection, electronic prescriptions, and real-time inventory with automatic stock deduction. 15+ RESTful endpoints with middleware-based route protection.",
    stack: ["React 18", "Node.js", "Express", "SQLite", "JWT"],
    accent: "canary",
    type: "FULLSTACK",
    url: "https://github.com/MrDarkey45/E-Cliniq",
    image: "uploads/pasted-1779996889702-0.png"
  },
  {
    id: "p3",
    title: "WEAPON FORGE MOD",
    tag: "Game Mod · RimWorld",
    year: "2025",
    role: "Solo",
    desc: "RimWorld Steam Workshop mod adding a tiered Weapon Forge system to the Odyssey DLC. Rename ranged weapons and permanently imprint traits using Archochips. Published and actively maintained on the Steam Workshop.",
    stack: ["RimWorld XML", "C#", "Steam Workshop"],
    accent: "crimson",
    type: "MOD",
    url: "https://github.com/MrDarkey45/Weapon-Trait-Manipulator--Rimworld---Steam-Workshop-Mod-",
    steamUrl: "https://steamcommunity.com/sharedfiles/filedetails/?id=3725455633",
    image: "uploads/Preview.png"
  },
  {
    id: "p4",
    title: "CRK OPTIMIZER",
    tag: "Algorithm Tool · Python",
    year: "2024",
    role: "Solo",
    desc: "Cookie Run Kingdom team optimizer that processes structured game data and applies algorithmic logic to generate optimal team synergy recommendations. A clean end-to-end project demonstrating independent initiative and algorithm design.",
    stack: ["Python", "Algorithms", "Data Structures"],
    accent: "canary",
    type: "ALGO",
    url: "https://github.com/MrDarkey45/Cookie-Run-Kingdom---Team-up-Optimizer",
    image: "uploads/pasted-1779996586952-0.png"
  },
  {
    id: "p5",
    title: "STEAM ANALYSIS",
    tag: "Data Analytics · Python",
    year: "2024",
    role: "Solo",
    desc: "End-to-end analytics on the Steam games marketplace. Composite popularity scoring across release volume, recommendations and pricing. Interactive Plotly visualizations of genre trends over time, plus polynomial regression to generate 12-month genre forecasts, built to help indie devs spot which genres are gaining momentum.",
    stack: ["Python", "pandas", "NumPy", "Plotly", "scikit-learn"],
    accent: "crimson",
    type: "DATA",
    url: "https://github.com/MrDarkey45/SteamGamesAnalysis",
    image: "uploads/pasted-1779996186938-0.png"
  },
  {
    id: "p6",
    title: "DOTA 2 ASSISTANT",
    tag: "Game Tool · In Progress",
    year: "2025",
    role: "Solo Dev",
    desc: "In-game assistant for DotA 2 that suggests item builds during the match and counters for enemy heroes. Ongoing project combining real-time data parsing and algorithmic recommendation logic.",
    stack: ["Python", "FastAPI", "Anthropic SDK", "Pydantic"],
    accent: "canary",
    type: "GAME",
    url: "https://github.com/MrDarkey45/DotA2-Assistant",
    inProgress: true,
    wip: true
  },
  {
    id: "p7",
    title: "BUDGETER",
    tag: "Personal Finance · React + TS",
    year: "2024",
    role: "Solo Dev",
    desc: "Personal budgeting app: income, expenses, recurring bills, per-category limits, charts, and dark mode. TypeScript monorepo with a React + MUI client and an Express + sql.js server. Returning soon for a modern overhaul.",
    stack: ["TypeScript", "React", "Material UI", "Express", "sql.js", "Vite"],
    accent: "crimson",
    type: "FINANCE",
    url: "https://github.com/MrDarkey45/Budgeter",
    wip: true
  },
];

const EXPERIENCE = [
  { when: "SEP 2024 – MAR 2025", what: "Junior Consultant", where: "CGI PHILIPPINES",
    bullets: [
      "Designed & deployed a company-wide Flask/FastAPI scheduling app across multiple office locations",
      "Retrained ML models per business requirements; iterated prompt engineering to improve AI-driven features",
      "Led two interns through full dev lifecycle: stand-ups, sprint planning, code review",
    ]
  },
  { when: "DEC 2023 – JUL 2024", what: "R&D Assistant", where: "CGI PHILIPPINES",
    bullets: [
      "Proposed and built an enterprise ASR system using OpenAI Whisper + Hugging Face Transformers end-to-end",
      "Built ETL pipelines from Kaggle & Mozilla CommonVoice; designed evaluation benchmarks for accuracy, latency & hallucination rate",
      "Collaborated with senior engineers on system design; produced research docs supporting reproducibility",
    ]
  },
];

const SKILLS = [
  { group: "LANGUAGES", items: [
    { name: "Python", tier: "DAILY" },
    { name: "TypeScript", tier: "FREQUENT" },
    { name: "JavaScript", tier: "FREQUENT" },
    { name: "SQL", tier: "FREQUENT" },
    { name: "HTML / CSS", tier: "FREQUENT" },
    { name: "C#", tier: "FAMILIAR" },
    { name: "GDScript", tier: "FAMILIAR" },
  ] },
  { group: "AI / ML", items: [
    { name: "Claude", tier: "DAILY" },
    { name: "Anthropic SDK", tier: "FREQUENT" },
    { name: "OpenAI API", tier: "FAMILIAR" },
    { name: "PyTorch", tier: "FAMILIAR" },
    { name: "Hugging Face", tier: "FAMILIAR" },
    { name: "NLP Pipelines", tier: "FAMILIAR" },
  ] },
  { group: "WEB / BACKEND", items: [
    { name: "REST APIs", tier: "DAILY" },
    { name: "React", tier: "FREQUENT" },
    { name: "Vite", tier: "FREQUENT" },
    { name: "FastAPI", tier: "FREQUENT" },
    { name: "Flask", tier: "FREQUENT" },
    { name: "Node.js / Express", tier: "FREQUENT" },
    { name: "Pydantic", tier: "FREQUENT" },
    { name: "Material UI", tier: "FREQUENT" },
  ] },
  { group: "DATA / DB", items: [
    { name: "pandas", tier: "FREQUENT" },
    { name: "NumPy", tier: "FREQUENT" },
    { name: "Plotly", tier: "FREQUENT" },
    { name: "SQLite", tier: "FREQUENT" },
    { name: "MySQL", tier: "FAMILIAR" },
    { name: "PostgreSQL", tier: "FAMILIAR" },
    { name: "scikit-learn", tier: "FAMILIAR" },
  ] },
  { group: "GAME / CREATIVE", items: [
    { name: "Godot", tier: "FREQUENT" },
    { name: "MediaPipe", tier: "FREQUENT" },
    { name: "OpenCV", tier: "FREQUENT" },
    { name: "Blender", tier: "FREQUENT" },
    { name: "FluidSynth / mido", tier: "FAMILIAR" },
  ] },
];

/* ============ HERO ============ */
function HeroSection({ onOpenMenu, density }) {
  return (
    <section className="sec sec-hero">
      <div className="hero-bg-red"></div>
      <div className="hero-halftone halftone"></div>
      <div className="hero-action action-lines"></div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="stamp" style={{ color: "var(--canary)" }}>BUILT.BY.ME // 2026</span>
          <span className="mono hero-coord">N 38.9586° / W 77.3570° · RESTON, VA</span>
        </div>

        <h1 className="hero-title">
          <span className="ht-row-1">
            <span className="ht-impact">BREAK</span>
            <span className="ht-arrow">↘</span>
          </span>
          <span className="ht-row-2">
            <span className="ht-serif">the</span>
            <span className="ht-stab">/</span>
            <span className="ht-impact">MOLD,</span>
          </span>
          <span className="ht-row-3">
            <span className="ht-serif">built</span>
            <span className="ht-bone">by</span>
            <span className="ht-fight">YOU</span>
            <span className="ht-back">.</span>
          </span>
        </h1>

        <div className="hero-meta">
          <div className="hero-blurb">
            <span className="mono">[ INTRO_001 ]</span>
            <p>
              I'm <b>MrDarkey</b> (Darcy Medina), a software engineer and AI/ML developer based in Reston, VA.
              I build full-stack apps, data pipelines, and the occasional game mod, game, or tool that
              scratches an itch nobody else was going to scratch.
              This is a record of the things I've shipped, broken, and learned from.
            </p>
          </div>
          <div className="hero-cta-wrap">
            <div className="hero-cta-shout">START HERE!</div>
            <button className="hero-cta" onClick={onOpenMenu}>
              <span>OPEN MENU</span>
              <span className="hero-cta-arrow">▸</span>
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <Stat n="07" label="PROJECTS" />
          <Stat n="15" label="REPOS" />
          <Stat n="09" label="CERTS" />
          <Stat n="02" label="ROLES" />
        </div>
      </div>

      {/* Floating sticker labels */}
      <div className="sticker s-game">AI / ML</div>
      <div className="sticker s-code">FULL-STACK</div>
      <div className="sticker s-jam">GAME DEV</div>

      <style>{`
        .sec-hero {
          position: relative;
          height: 100%;
          padding: clamp(40px, 6vw, 80px);
          overflow: hidden;
        }
        .hero-bg-red {
          position: absolute;
          inset: 0;
          background: var(--crimson);
          clip-path: polygon(58% 0, 100% 0, 100% 100%, 42% 100%);
        }
        .hero-halftone {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          mix-blend-mode: multiply;
        }
        .hero-action {
          position: absolute;
          width: 1600px; height: 1600px;
          right: -700px; bottom: -700px;
          opacity: 0.12;
          pointer-events: none;
          animation: spin calc(80s / var(--speed)) linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .hero-content {
          position: relative;
          z-index: 2;
          height: 100%;
          display: grid;
          grid-template-rows: auto 1fr auto auto;
          gap: 28px;
        }

        .hero-eyebrow { display: flex; gap: 18px; align-items: center; flex-wrap: wrap; }
        .hero-coord { font-size: 11px; letter-spacing: 0.2em; opacity: 0.7; }

        .hero-title {
          font-family: var(--f-display);
          line-height: 0.85;
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-self: end;
          margin-bottom: 12px;
        }
        .ht-row-1, .ht-row-2, .ht-row-3 {
          display: flex; align-items: baseline; gap: 18px;
          flex-wrap: wrap;
        }
        .ht-mr {
          font-family: var(--f-serif); font-style: italic;
          font-size: clamp(32px, 4vw, 60px);
          color: var(--ink); transform: translateY(-10px);
        }
        .ht-d {
          font-size: clamp(90px, 13vw, 200px);
          background: var(--ink); color: var(--bone);
          padding: 0 18px; line-height: 0.85;
          transform: rotate(-2deg);
        }
        .ht-arrow {
          font-size: clamp(32px, 4vw, 60px);
          color: var(--canary);
          font-family: var(--f-impact);
        }
        .ht-serif {
          font-family: var(--f-serif); font-style: italic;
          font-size: clamp(56px, 8vw, 130px);
          color: var(--ink);
        }
        .ht-stab {
          font-size: clamp(56px, 8vw, 130px);
          color: var(--crimson);
          transform: rotate(8deg);
        }
        .ht-impact {
          font-size: clamp(56px, 8vw, 130px);
          background: var(--canary); color: var(--ink);
          padding: 0 14px;
          transform: rotate(-1deg);
        }
        .ht-bone {
          font-family: var(--f-serif); font-style: italic;
          font-size: clamp(40px, 5.5vw, 90px);
          color: var(--bone);
          text-shadow: 4px 4px 0 var(--ink);
        }
        .ht-fight {
          font-size: clamp(40px, 5.5vw, 90px);
          color: var(--bone);
          background: var(--ink);
          padding: 0 14px;
        }
        .ht-back {
          font-family: var(--f-serif); font-style: italic;
          font-size: clamp(40px, 5.5vw, 90px);
          color: var(--ink);
        }

        .hero-meta {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 24px;
          align-items: end;
        }
        .hero-blurb {
          position: relative;
          max-width: 540px;
          padding: 16px 22px 18px;
          padding-left: 22px;
          background: var(--bone);
          clip-path: polygon(0 6%, 100% 0, 98% 100%, 2% 94%);
          box-shadow: 6px 6px 0 var(--ink);
        }
        .hero-blurb::before {
          content: "";
          position: absolute;
          top: -6px; left: -6px; right: 10px; bottom: 14px;
          background: var(--canary);
          z-index: -1;
          clip-path: polygon(0 8%, 100% 0, 100% 92%, 0 100%);
        }
        .hero-blurb .mono { font-size: 11px; letter-spacing: 0.2em; opacity: 0.7; }
        .hero-blurb p {
          margin-top: 8px;
          font-size: ${density > 1 ? 17 : 15}px;
          line-height: 1.55;
          color: var(--ink);
        }
        .hero-blurb b { background: var(--canary); padding: 0 4px; }
        .hero-cta-wrap {
          align-self: center;
          position: relative;
          padding: 36px 12px 18px;
          margin-top: 6px;
        }
        .hero-cta-shout {
          position: absolute;
          top: -2px;
          left: -32px;
          background: var(--canary);
          color: var(--ink);
          font-family: var(--f-impact);
          font-size: 14px;
          letter-spacing: 0.15em;
          padding: 8px 14px;
          transform: rotate(-12deg);
          border: 2px solid var(--ink);
          box-shadow: 3px 3px 0 var(--ink);
          z-index: 2;
          white-space: nowrap;
          animation: hero-shout-bob calc(2.2s / var(--speed)) ease-in-out infinite;
        }
        .hero-cta-shout::after {
          content: "";
          position: absolute;
          bottom: -10px;
          left: 65%;
          width: 0; height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-top: 12px solid var(--ink);
        }
        @keyframes hero-shout-bob {
          0%, 100% { transform: rotate(-12deg) translateY(0); }
          50%      { transform: rotate(-10deg) translateY(-3px); }
        }
        .hero-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 14px;
          padding: 20px 36px;
          background: var(--bone);
          color: var(--ink);
          font-family: var(--f-impact);
          font-size: 22px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: 3px solid var(--ink);
          cursor: pointer;
          box-shadow:
            6px 6px 0 var(--crimson),
            6px 6px 0 3px var(--ink);
          transition:
            transform calc(0.15s / var(--speed)) ease,
            box-shadow calc(0.15s / var(--speed)) ease,
            background calc(0.15s / var(--speed)) ease;
        }
        .hero-cta-arrow { color: var(--crimson); font-size: 26px; }
        .hero-cta:hover {
          transform: translate(-3px, -3px);
          background: var(--canary);
          box-shadow:
            9px 9px 0 var(--crimson),
            9px 9px 0 3px var(--ink);
        }
        .hero-cta:hover .hero-cta-arrow { color: var(--ink); }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          padding-top: 24px;
          padding-left: 80px;
          border-top: 3px solid var(--ink);
        }

        .sticker {
          position: absolute;
          z-index: 3;
          font-family: var(--f-impact);
          padding: 8px 14px;
          border: 3px solid var(--ink);
          background: var(--bone);
          color: var(--ink);
          letter-spacing: 0.1em;
          pointer-events: none;
        }
        .s-game {
          top: 6%; right: 22%;
          transform: rotate(8deg);
          background: transparent;
          color: rgba(246, 244, 239, 0.35);
          border: 2px dashed rgba(246, 244, 239, 0.3);
          box-shadow: none;
          font-weight: 400;
        }
        .s-code {
          top: 32%; right: 6%;
          transform: rotate(-6deg);
          background: transparent;
          color: rgba(246, 244, 239, 0.35);
          border: 2px dashed rgba(246, 244, 239, 0.3);
          box-shadow: none;
          font-weight: 400;
        }
        .s-jam {
          bottom: 12%; right: 8%;
          transform: rotate(4deg);
          background: transparent;
          color: rgba(246, 244, 239, 0.35);
          border: 2px dashed rgba(246, 244, 239, 0.3);
          box-shadow: none;
          font-weight: 400;
        }

        /* ── Responsive Hero ── */
        @media (max-width: 768px) {
          .sec-hero { padding: 80px 20px 28px; height: auto; min-height: 100vh; overflow-y: auto; }
          .hero-bg-red { clip-path: polygon(0 55%, 100% 45%, 100% 100%, 0 100%); }
          .hero-content { grid-template-rows: auto auto auto auto; gap: 16px; }
          .hero-eyebrow { flex-direction: column; align-items: flex-start; gap: 8px; }
          .hero-coord { display: none; }
          .ht-row-1, .ht-row-2, .ht-row-3 { gap: 8px; flex-wrap: wrap; }
          .ht-serif { font-size: clamp(36px, 10vw, 64px); }
          .ht-stab { font-size: clamp(36px, 10vw, 64px); }
          .ht-impact { font-size: clamp(48px, 13vw, 90px); }
          .ht-bone, .ht-back, .ht-fight { font-size: clamp(48px, 13vw, 90px); }
          .hero-meta { flex-direction: column; gap: 24px; align-items: flex-start; }
          .hero-blurb { max-width: 100%; }
          .hero-cta-wrap { align-self: flex-start; }
          .hero-stats { gap: 20px; flex-wrap: wrap; }
          .sticker { display: none; }
          .hero-action { display: none; }
        }
        @media (max-width: 480px) {
          .sec-hero { padding: 72px 16px 24px; }
          .hero-stats { gap: 14px; }
          .hero-cta { font-size: 17px; padding: 15px 24px; }
          .hero-cta-shout { font-size: 11px; padding: 6px 10px; left: -16px; }
        }
        @media (min-width: 1024px) and (max-width: 1279px) {
          .hero-bg-red { clip-path: polygon(52% 0, 100% 0, 100% 100%, 36% 100%); }
        }
        @media (min-width: 1600px) {
          .sec-hero { padding: clamp(60px, 5vw, 100px); }
          .ht-serif { font-size: clamp(80px, 9vw, 160px); }
          .ht-impact { font-size: clamp(100px, 14vw, 220px); }
        }
      `}</style>
    </section>
  );
}

function Stat({ n, label }) {
  return (
    <div className="stat">
      <div className="stat-n">{n}</div>
      <div className="stat-l mono">{label}</div>
      <style>{`
        .stat { display: flex; flex-direction: column; gap: 4px; }
        .stat-n { font-family: var(--f-display); font-size: clamp(34px, 4vw, 56px); line-height: 1; }
        .stat-l { font-size: 10px; letter-spacing: 0.2em; opacity: 0.7; }
      `}</style>
    </div>
  );
}

window.HeroSection = HeroSection;
window.PROJECTS = PROJECTS;
window.EXPERIENCE = EXPERIENCE;
window.SKILLS = SKILLS;
