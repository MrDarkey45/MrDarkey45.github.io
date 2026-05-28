/* global React, ReactDOM, Splash, MenuOverlay, MENU_ITEMS,
   HeroSection, WorkSection, AboutSection, ResumeSection, SkillsSection, ContactSection,
   TweaksPanel, useTweaks, TweakSection, TweakSlider, TweakToggle, TweakRadio, TweakSelect */

const { useState, useEffect, useCallback } = React;

const TYPE_PAIRS = {
  "punk-mix": {
    display: "'Anton', sans-serif",
    serif: "'DM Serif Display', serif",
    impact: "'Archivo Black', sans-serif",
    ui: "'Space Grotesk', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  "editorial": {
    display: "'Bebas Neue', sans-serif",
    serif: "'Playfair Display', serif",
    impact: "'Oswald', sans-serif",
    ui: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  "industrial": {
    display: "'Archivo Black', sans-serif",
    serif: "'IBM Plex Serif', serif",
    impact: "'Archivo Black', sans-serif",
    ui: "'IBM Plex Sans', sans-serif",
    mono: "'IBM Plex Mono', monospace",
  },
};

function App({ initial }) {
  const [t, setTweak] = useTweaks(initial);
  const [showSplash, setShowSplash] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState("home");
  const [transitioning, setTransitioning] = useState(false);

  // Apply typography + chaos + density + theme + scale to <html>/<body>
  useEffect(() => {
    const pair = TYPE_PAIRS[t.typePair] || TYPE_PAIRS["punk-mix"];
    const r = document.documentElement;
    r.style.setProperty("--f-display", pair.display);
    r.style.setProperty("--f-serif", pair.serif);
    r.style.setProperty("--f-impact", pair.impact);
    r.style.setProperty("--f-ui", pair.ui);
    r.style.setProperty("--f-mono", pair.mono);
    r.style.setProperty("--speed", String(t.speed));
    r.style.setProperty("--chaos", String(t.chaos));
    r.style.setProperty("--density", String(t.density));
    r.style.zoom = t.uiScale || 1;
    document.body.classList.toggle("theme-dark", t.theme === "dark");
  }, [t]);

  const goTo = useCallback((id) => {
    if (id === section) { setMenuOpen(false); return; }
    setMenuOpen(false);
    setTransitioning(true);
    setTimeout(() => {
      setSection(id);
      setTimeout(() => setTransitioning(false), 400 / t.speed);
    }, 350 / t.speed);
  }, [section, t.speed]);

  // Esc closes menu. Tab toggles menu when no splash.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { setMenuOpen(false); return; }
      if (e.key === "Tab" && !showSplash) { e.preventDefault(); setMenuOpen(m => !m); return; }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showSplash, menuOpen]);

  const currentMeta = MENU_ITEMS.find(m => m.id === section);

  return (
    <div className="app" data-chaos={Math.round(t.chaos)}>
      {showSplash && <Splash onDone={() => setShowSplash(false)} speed={t.speed} />}

      {/* Top chrome */}
      <Chrome
        current={currentMeta}
        onOpenMenu={() => setMenuOpen(true)}
        speed={t.speed}
      />

      {/* Section stage */}
      <main className={"stage" + (transitioning ? " is-wiping" : "")}>
        <SectionRouter id={section} density={t.density} onOpenMenu={() => setMenuOpen(true)} />
        <Wipe active={transitioning} speed={t.speed} />
      </main>

      {/* Floating extras */}
      <CornerStamp />
      <SideRibbon />

      {/* Menu overlay */}
      <MenuOverlay
        open={menuOpen}
        current={section}
        onPick={goTo}
        onClose={() => setMenuOpen(false)}
        speed={t.speed}
      />

      {/* Tweaks panel */}
      <TweaksPanel title="TWEAKS // ART DIRECTION">
        <TweakSection label="Screen">
          <TweakRadio label="Monitor preset" value={
            t.uiScale === 0.8 ? "sm" :
            t.uiScale === 0.9 ? "mid" :
            t.uiScale === 1.0 ? "std" :
            t.uiScale === 1.15 ? "lg" :
            t.uiScale === 1.25 ? "xl" : "custom"
          }
            options={[
              { label: "80%", value: "sm" },
              { label: "90%", value: "mid" },
              { label: "100%", value: "std" },
              { label: "115%", value: "lg" },
              { label: "125%", value: "xl" },
            ]}
            onChange={(v) => {
              const map = { sm: 0.8, mid: 0.9, std: 1.0, lg: 1.15, xl: 1.25 };
              setTweak("uiScale", map[v] ?? 1.0);
            }} />
          <TweakSlider label="Fine-tune scale" value={t.uiScale ?? 1} min={0.6} max={1.5} step={0.05}
            onChange={(v) => setTweak("uiScale", v)} />
        </TweakSection>
        <TweakSection label="Motion">
          <TweakSlider label="Animation speed" value={t.speed} min={0.5} max={2.5} step={0.1}
            onChange={(v) => setTweak("speed", v)} />
        </TweakSection>
        <TweakSection label="Composition">
          <TweakSlider label="Chaos / collage intensity" value={t.chaos} min={1} max={10} step={1}
            onChange={(v) => setTweak("chaos", v)} />
          <TweakSlider label="Layout density" value={t.density} min={0.85} max={1.25} step={0.05}
            onChange={(v) => setTweak("density", v)} />
        </TweakSection>
        <TweakSection label="Typography">
          <TweakSelect label="Type pairing" value={t.typePair}
            options={[
              { label: "Punk Mix (Anton + DM Serif)", value: "punk-mix" },
              { label: "Editorial (Bebas + Playfair)", value: "editorial" },
              { label: "Industrial (Archivo + IBM)", value: "industrial" },
            ]}
            onChange={(v) => setTweak("typePair", v)} />
        </TweakSection>
        <TweakSection label="Theme">
          <TweakRadio label="Light / Dark" value={t.theme}
            options={[{ label: "Light", value: "light" }, { label: "Dark", value: "dark" }]}
            onChange={(v) => setTweak("theme", v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

function SectionRouter({ id, density, onOpenMenu }) {
  switch (id) {
    case "home": return <HeroSection density={density} onOpenMenu={onOpenMenu} />;
    case "work": return <WorkSection density={density} />;
    case "about": return <AboutSection density={density} />;
    case "resume": return <ResumeSection density={density} />;
    case "skills": return <SkillsSection density={density} />;
    case "contact": return <ContactSection density={density} />;
    default: return <HeroSection density={density} onOpenMenu={onOpenMenu} />;
  }
}

/* ============ CHROME ============ */
function Chrome({ current, onOpenMenu, speed }) {
  const [now, setNow] = useState(getClock());
  useEffect(() => {
    const id = setInterval(() => setNow(getClock()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="chrome">
      <div className="chrome-l">
        <div className="brand">
          <span className="brand-mark">★</span>
          <span className="brand-name">MRDARKEY</span>
          <span className="brand-sub mono">BUILT.BY.ME</span>
        </div>
      </div>
      <div className="chrome-c">
        <span className="chrome-current">
          <span className="cc-code mono">{current?.code ?? "00"}</span>
          <span className="cc-glyph">/</span>
          <span className="cc-label">{current?.label ?? "Home"}</span>
        </span>
      </div>
      <div className="chrome-r">
        <span className="mono chrome-now">{now}</span>
        <button className="chrome-menu" onClick={onOpenMenu}>
          <span className="cm-bar"></span>
          <span className="cm-bar mid"></span>
          <span className="cm-bar"></span>
          <span className="cm-label">MENU</span>
        </button>
      </div>

      <style>{`
        .chrome {
          position: fixed; top: 0; left: 0; right: 0;
          z-index: 200;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 14px 22px;
          background: linear-gradient(to bottom, rgba(245,240,230,.95), rgba(245,240,230,.7) 80%, transparent);
          pointer-events: none;
        }
        body.theme-dark .chrome {
          background: linear-gradient(to bottom, rgba(10,10,10,.95), rgba(10,10,10,.5) 80%, transparent);
        }
        .chrome > * { pointer-events: auto; }
        .chrome-l, .chrome-r { display: flex; align-items: center; gap: 18px; }
        .chrome-r { justify-content: flex-end; }
        .chrome-c { display: flex; justify-content: center; }

        .brand { display: flex; align-items: baseline; gap: 8px; }
        .brand-mark {
          font-family: var(--f-display);
          color: var(--crimson);
          font-size: 26px;
          line-height: 0.8;
          transform: rotate(-12deg);
          display: inline-block;
        }
        .brand-name {
          font-family: var(--f-display);
          font-size: 22px;
          letter-spacing: 0.05em;
        }
        .brand-sub { font-size: 11px; letter-spacing: 0.2em; opacity: 0.6; }

        .chrome-current {
          display: flex; align-items: baseline; gap: 8px;
          background: var(--ink); color: var(--bone);
          padding: 6px 14px;
          clip-path: polygon(4% 0, 100% 0, 96% 100%, 0 100%);
        }
        body.theme-dark .chrome-current { background: var(--crimson); }
        .cc-code { font-size: 11px; letter-spacing: 0.2em; opacity: 0.7; }
        .cc-glyph { color: var(--canary); }
        .cc-label {
          font-family: var(--f-impact);
          font-size: 13px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .chrome-now { font-size: 11px; letter-spacing: 0.2em; opacity: 0.7; }
        .chrome-menu {
          position: relative;
          display: flex; flex-direction: column; gap: 4px;
          padding: 8px 14px 8px 32px;
          background: var(--crimson); color: var(--bone);
          clip-path: polygon(6% 0, 100% 0, 94% 100%, 0 100%);
          transition: transform calc(.15s / ${speed}) ease;
        }
        .chrome-menu:hover { transform: translate(-2px, -2px); }
        .cm-bar {
          position: absolute;
          left: 12px; width: 14px; height: 2px;
          background: currentColor;
        }
        .cm-bar:nth-child(1) { top: 12px; }
        .cm-bar.mid { top: 18px; width: 9px; }
        .cm-bar:nth-child(3) { top: 24px; }
        .cm-label {
          font-family: var(--f-impact);
          font-size: 12px;
          letter-spacing: 0.2em;
        }

        /* ── Responsive Chrome ── */
        @media (max-width: 768px) {
          .chrome { padding: 10px 12px; grid-template-columns: 1fr auto; }
          .chrome-c { display: none; }
          .chrome-now { display: none; }
          .brand-sub { display: none; }
          .brand-name { font-size: 16px; }
          .brand-mark { font-size: 20px; }
          .chrome-menu { padding: 6px 10px 6px 24px; }
          .cm-label { font-size: 10px; }
        }
        @media (max-width: 768px) {
          .side-ribbon { display: none; }
          .corner-stamp { width: 40px; height: 40px; bottom: 10px; left: 10px; }
          .cs-ring span { font-size: 5.5px; }
          .cs-core { font-size: 9px; }
        }
        @media (min-width: 1600px) {
          .chrome { padding: 18px 32px; }
          .brand-name { font-size: 28px; }
          .chrome-menu { padding: 10px 18px 10px 38px; }
        }
      `}</style>
    </header>
  );
}

function getClock() {
  const d = new Date();
  const day = d.toLocaleDateString([], { weekday: "short" }).toUpperCase();
  const time = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return `${day} · ${time}`;
}

/* ============ WIPE TRANSITION ============ */
function Wipe({ active, speed }) {
  return (
    <div className={"wipe" + (active ? " on" : "")}>
      <div className="wipe-red"></div>
      <div className="wipe-black"></div>
      <div className="wipe-yellow"></div>
      <div className="wipe-text">
        <span className="wipe-glyph">▶</span>
        <span className="wipe-label">NEXT</span>
        <span className="wipe-glyph">▶</span>
      </div>
      <style>{`
        .wipe {
          position: absolute; inset: 0;
          z-index: 100;
          pointer-events: none;
        }
        .wipe-red, .wipe-black, .wipe-yellow {
          position: absolute; inset: 0;
          transform: translateX(-101%) skewX(-14deg);
          transition: transform calc(.5s / ${speed}) cubic-bezier(.77,0,.18,1);
        }
        .wipe-red { background: var(--crimson); transition-delay: 0s; }
        .wipe-black { background: var(--ink); transition-delay: calc(.06s / ${speed}); }
        .wipe-yellow { background: var(--canary); transition-delay: calc(.12s / ${speed}); }

        .wipe.on .wipe-red { transform: translateX(0) skewX(-14deg); }
        .wipe.on .wipe-black { transform: translateX(0) skewX(-14deg); }
        .wipe.on .wipe-yellow { transform: translateX(0) skewX(-14deg); }

        .wipe-text {
          position: absolute;
          inset: 0;
          display: flex; align-items: center; justify-content: center; gap: 18px;
          opacity: 0;
          color: var(--bone);
          font-family: var(--f-display);
          font-size: clamp(60px, 8vw, 120px);
          letter-spacing: 0.05em;
          transition: opacity calc(.2s / ${speed}) ease;
        }
        .wipe.on .wipe-text { opacity: 1; transition-delay: calc(.15s / ${speed}); }
        .wipe-glyph { color: var(--canary); }
      `}</style>
    </div>
  );
}

/* ============ CORNER STAMP + RIBBON ============ */
function CornerStamp() {
  return (
    <div className="corner-stamp">
      <div className="cs-ring">
        <span>✦ ORIGINAL WORK ·</span>
        <span> MRDARKEY //</span>
        <span> 2026 ·</span>
      </div>
      <div className="cs-core">M<br/>R<br/>D</div>
      <style>{`
        .corner-stamp {
          position: fixed;
          bottom: 16px; left: 16px;
          z-index: 150;
          width: 56px; height: 56px;
          pointer-events: none;
        }
        .cs-ring {
          position: absolute; inset: 0;
          border-radius: 50%;
          background: var(--ink);
          color: var(--canary);
          font-family: var(--f-impact);
          font-size: 9px;
          letter-spacing: 0.15em;
          animation: spin-stamp calc(14s / var(--speed)) linear infinite;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        body.theme-dark .cs-ring { background: var(--crimson); color: var(--bone); }
        @keyframes spin-stamp { to { transform: rotate(360deg); } }
        .cs-ring span { position: absolute; top: 4px; left: 50%; transform-origin: center 24px; font-size: 7px; }
        .cs-ring span:nth-child(1) { transform: translateX(-50%) rotate(0deg); }
        .cs-ring span:nth-child(2) { transform: translateX(-50%) rotate(120deg); }
        .cs-ring span:nth-child(3) { transform: translateX(-50%) rotate(240deg); }

        .cs-core {
          position: absolute;
          left: 50%; top: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--f-display);
          font-size: 12px; line-height: 0.9;
          color: var(--canary);
          text-align: center;
        }
        body.theme-dark .cs-core { color: var(--bone); }
      `}</style>
    </div>
  );
}

function SideRibbon() {
  return (
    <div className="side-ribbon">
      <span className="sr-text">PORTFOLIO_V07</span>
      <span className="sr-dot">●</span>
      <span className="sr-text">EST. 2018</span>
      <span className="sr-dot">●</span>
      <span className="sr-text">MADE BY HAND</span>
      <style>{`
        .side-ribbon {
          position: fixed;
          right: 14px; top: 50%;
          transform: translateY(-50%) rotate(90deg);
          transform-origin: right center;
          display: flex; gap: 14px;
          color: var(--ink);
          font-family: var(--f-impact);
          font-size: 11px;
          letter-spacing: 0.3em;
          opacity: 0.5;
          z-index: 50;
          pointer-events: none;
          white-space: nowrap;
        }
        body.theme-dark .side-ribbon { color: var(--bone); }
        .sr-dot { color: var(--crimson); }
      `}</style>
    </div>
  );
}

window.App = App;
