/* global React, EXPERIENCE, SKILLS */

/* ============ ABOUT ============ */
function AboutSection({ density }) {
  return (
    <section className="sec sec-about">
      <div className="about-bg"></div>
      <div className="about-halftone halftone-yellow"></div>

      <header className="about-header">
        <span className="mono eyebrow">[ 02 / ABOUT ]</span>
        <h2 className="about-title">
          <span className="ht-impact" style={{
            background: "var(--ink)", color: "var(--bone)", padding: "0 18px",
            fontFamily: "var(--f-display)", fontSize: "clamp(54px, 7vw, 110px)",
            lineHeight: "0.85", transform: "rotate(-1deg)", display: "inline-block"
          }}>WHO?</span>
          <span style={{
            fontFamily: "var(--f-serif)", fontStyle: "italic",
            fontSize: "clamp(36px, 4.5vw, 70px)", marginLeft: 20
          }}>or, the long version.</span>
        </h2>
      </header>

      <div className="about-grid">
        {/* PORTRAIT */}
        <div className="about-portrait">
          <div className="portrait-frame">
            <img src="uploads/IMG_1513.jpg" alt="Darcy Medina" className="portrait-img" />
            <div className="portrait-tag">FILE: PERSON_0001</div>
          </div>
          <div className="portrait-stamp stamp">MUGSHOT</div>
        </div>

        {/* COPY */}
        <div className="about-copy scroll">
          <p className="lead">
            <span className="dropcap">I</span>
            'm <b>MrDarkey</b> (Darcy Medina), a software engineer and AI/ML
            developer based in Reston, VA. I build full-stack apps, data pipelines,
            NLP systems, and the occasional game or tool that scratches an itch nobody
            else was going to scratch.
          </p>

          <p>
            I got my start at <i>CGI Philippines</i>, first as an R&amp;D assistant building
            enterprise speech recognition systems with Whisper and Hugging Face, then as a
            junior consultant shipping a company-wide scheduling app, retraining ML models,
            and leading two interns through full dev cycles.
            Outside of work I make games and tools in Godot, Blender, and Python.
          </p>

          <div className="about-quote">
            <span className="q-mark">"</span>
            <div className="q-text">
              From games to projects, these are ideas that helped me
              build my portfolio, one shipped thing at a time.
            </div>
            <span className="q-attr mono">// BUILT.BY.ME · MrDarkey</span>
          </div>

          <div className="about-facts">
            <Fact k="BASED" v="Reston, Virginia, USA" />
            <Fact k="STACK" v="Python → React → SQL → GDScript" />
            <Fact k="WEAKNESS" v="Starting side projects at midnight" />
            <Fact k="OPEN TO" v="Roles in eng, AI/ML, data, or game dev" />
          </div>
        </div>
      </div>

      <style>{`
        .sec-about {
          position: relative;
          height: 100%;
          padding: clamp(36px, 5vw, 64px);
          display: grid;
          grid-template-rows: auto 1fr;
          gap: 28px;
          overflow: hidden;
        }
        .about-bg { position: absolute; inset: 0; background: var(--bone); }
        .about-halftone {
          position: absolute; bottom: -20%; left: -10%;
          width: 60%; height: 70%;
          opacity: 0.25;
          pointer-events: none;
        }
        .about-header { position: relative; z-index: 2; }
        .eyebrow { font-size: 11px; letter-spacing: 0.2em; opacity: 0.8; }
        .about-title {
          margin-top: 12px;
          display: flex; align-items: baseline; gap: 18px;
          flex-wrap: wrap;
        }

        .about-grid {
          position: relative; z-index: 2;
          display: grid;
          grid-template-columns: 0.85fr 1fr;
          gap: 40px;
          min-height: 0;
        }

        /* PORTRAIT */
        .about-portrait {
          position: relative;
          padding: 24px;
        }
        .portrait-frame {
          position: relative;
          width: 100%; aspect-ratio: 3/4;
          background: var(--ink);
          padding: 14px;
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,.45);
          box-shadow: 14px 14px 0 var(--crimson);
          transform: rotate(-2deg);
          overflow: hidden;
        }
        .portrait-stripes {
          position: absolute; inset: 14px;
          background: repeating-linear-gradient(45deg,
            rgba(255,255,255,.05) 0 8px, rgba(255,255,255,.1) 8px 16px);
        }
        .portrait-label { font-size: 12px; letter-spacing: 0.2em; z-index: 2; }
        .portrait-img {
          position: absolute; inset: 14px;
          width: calc(100% - 28px); height: calc(100% - 28px);
          object-fit: cover;
          object-position: center 30%;
          display: block;
          filter: grayscale(100%) contrast(1.08);
        }
        .portrait-tag {
          position: absolute; top: 24px; left: 24px;
          font-family: var(--f-impact); font-size: 11px;
          letter-spacing: 0.15em;
          padding: 4px 10px;
          background: var(--canary); color: var(--ink);
          z-index: 3;
        }
        .portrait-stamp {
          position: absolute;
          top: 8%; right: -2%;
          color: var(--crimson);
          background: var(--bone);
          transform: rotate(12deg);
          z-index: 4;
        }

        /* ── Responsive About ── */
        @media (max-width: 768px) {
          .sec-about { padding: 80px 16px 28px; height: auto; min-height: 100vh; overflow-y: auto; }
          .about-grid { grid-template-columns: 1fr; gap: 24px; }
          .about-portrait { padding: 12px; }
          .portrait-frame { aspect-ratio: 4/3; transform: none; box-shadow: 6px 6px 0 var(--crimson); }
          .portrait-stamp { top: -10px; right: 10px; }
          .about-copy { padding-right: 0; font-size: 15px; }
          .about-copy p { max-width: 100%; }
          .about-title { gap: 8px; }
        }
        @media (max-width: 480px) {
          .sec-about { padding: 72px 12px 24px; }
          .about-facts { grid-template-columns: 1fr; }
        }
        @media (min-width: 1600px) {
          .sec-about { padding: clamp(60px, 5vw, 90px); }
          .about-grid { grid-template-columns: 0.7fr 1fr; gap: 56px; }
          .about-copy { font-size: 18px; }
        }

        /* COPY */
        .about-copy {
          padding-right: 8px;
          font-size: ${density > 1 ? 17 : 16}px;
          line-height: 1.6;
          min-height: 0;
        }
        .about-copy p { margin-bottom: 18px; max-width: 60ch; }
        .about-copy b { background: var(--canary); padding: 0 4px; }
        .dropcap {
          font-family: var(--f-serif);
          font-style: italic;
          font-size: 3.4em;
          float: left;
          line-height: 0.85;
          padding-right: 10px;
          padding-top: 4px;
          color: var(--crimson);
        }
        .about-quote {
          position: relative;
          background: var(--ink);
          color: var(--bone);
          padding: 28px 28px 22px;
          margin: 22px 0;
          max-width: 56ch;
          clip-path: polygon(0 6%, 100% 0, 100% 94%, 0 100%);
        }
        .q-mark {
          font-family: var(--f-serif);
          font-size: 80px; line-height: 0.6;
          color: var(--crimson);
          float: left; padding-right: 12px;
        }
        .q-text {
          font-family: var(--f-serif); font-style: italic;
          font-size: 22px; line-height: 1.35;
        }
        .q-attr {
          display: block;
          margin-top: 10px;
          font-size: 11px; letter-spacing: 0.2em;
          opacity: 0.7;
        }

        .about-facts {
          margin-top: 16px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          max-width: 720px;
        }

        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>);

}

function Fact({ k, v }) {
  return (
    <div className="fact">
      <div className="fact-k mono">{k}</div>
      <div className="fact-v">{v}</div>
      <style>{`
        .fact {
          padding: 12px 14px;
          background: var(--bone-dim);
          border-left: 4px solid var(--crimson);
        }
        .fact-k { font-size: 10px; letter-spacing: 0.2em; opacity: 0.7; }
        .fact-v { font-family: var(--f-impact); font-size: 14px; margin-top: 4px; line-height: 1.2; }
      `}</style>
    </div>);

}

/* ============ RESUME ============ */
function ResumeSection({ density }) {
  const [certsExpanded, setCertsExpanded] = React.useState(false);
  const certList = [
  { name: "Build Apps Using React", meta: "Skillsoft · Jan 2024" },
  { name: "CGI: Generative AI Foundations", meta: "CGI Academia · Feb 2024" },
  { name: "Establishing AI Guardrails & Governance", meta: "Skillsoft · Feb 2024" },
  { name: "Machine Learning & Data Analytics", meta: "Skillsoft · Jan 2024" },
  { name: "Python AI Development: Practice", meta: "Skillsoft · Jan 2024" },
  { name: "Artificial Intelligence: Basic AI Theory", meta: "Skillsoft · Jan 2024" },
  { name: "Python — Using Pandas for Visualizations & Time-Series Data", meta: "Skillsoft · Jan 2024" },
  { name: "Python — Introduction to NumPy for Multi-dimensional Data", meta: "Skillsoft · Jan 2024" },
  { name: "Excel with Python: Working with Excel Spreadsheets from Python", meta: "Skillsoft · Dec 2023" }];

  const visibleCerts = certsExpanded ? certList : certList.slice(0, 5);

  return (
    <section className="sec sec-resume">
      <div className="resume-bg"></div>
      <div className="resume-strip">
        <div className="marquee">
          {Array.from({ length: 6 }).map((_, i) =>
          <div className="marquee-row" key={i}>
              <span>HISTORY.LOG</span><span>★</span>
              <span>HISTORY.LOG</span><span>★</span>
              <span>HISTORY.LOG</span><span>★</span>
            </div>
          )}
        </div>
      </div>

      <header className="resume-header">
        <span className="mono eyebrow">[ 03 / RESUME ]</span>
        <h2 className="resume-title">
          <span style={{
            fontFamily: "var(--f-serif)", fontStyle: "italic",
            fontSize: "clamp(36px, 5vw, 72px)"
          }}>the</span>
          <span style={{
            fontFamily: "var(--f-display)",
            fontSize: "clamp(44px, 6.5vw, 100px)",
            background: "var(--crimson)", color: "var(--bone)",
            padding: "0 12px", transform: "rotate(-1deg)",
            display: "inline-block", marginLeft: 12
          }}>RECEIPTS.</span>
        </h2>
      </header>

      <div className="resume-body scroll">
        <div className="timeline">
          {EXPERIENCE.map((e, i) =>
          <div className="tl-item" key={i}>
              <div className="tl-when mono">{e.when}</div>
              <div className="tl-dot">
                <span className="dot-inner"></span>
              </div>
              <div className="tl-card">
                <div className="tl-where">{e.where}</div>
                <div className="tl-what">{e.what}</div>
                <ul className="tl-bullets">
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="resume-aside">
          <div className="aside-card">
            <div className="ac-head">EDUCATION</div>
            <div className="ac-entry">
              <div className="ac-title">B.S. Computer Science</div>
              <div className="ac-meta mono">Asia Pacific College · 2020 – 2024</div>
              <div className="ac-sub">Software Systems · ML &amp; AI focus</div>
            </div>
            <div className="ac-stats">
              <div className="ac-stat">
                <span className="ac-stat-k mono">GPA</span>
                <span className="ac-stat-v">3.8 / 4.0</span>
              </div>
              <div className="ac-stat ac-stat-wide">
                <span className="ac-stat-k mono">THESIS</span>
                <span className="ac-stat-v ac-stat-italic">Preventing Spam and Phishing Messages with the use of Incremental Learning</span>
              </div>
            </div>
          </div>
          <div className="aside-card alt">
            <div className="ac-head ac-head-row">
              <span>CERTIFICATIONS</span>
              <span className="ac-head-count mono">{certsExpanded ? "ALL 9" : "TOP 5 / 9"}</span>
            </div>
            {visibleCerts.map((c, i) =>
            <div className="ac-entry cert" key={c.name}>
                <div className="ac-num mono">{String(i + 1).padStart(2, "0")}</div>
                <div className="ac-entry-body">
                  <div className="ac-title">{c.name}</div>
                  <div className="ac-meta mono">{c.meta}</div>
                </div>
              </div>
            )}
            <button
              className="ac-toggle"
              onClick={() => setCertsExpanded((v) => !v)}
              aria-expanded={certsExpanded}>
              
              <span className="ac-toggle-arrow" style={{ transform: certsExpanded ? "rotate(180deg)" : "rotate(0)" }}>▾</span>
              <span>{certsExpanded ? "SHOW LESS" : `SHOW ${certList.length - 5} MORE`}</span>
            </button>
          </div>
          <a
            className="btn-cut red full"
            href="Darcy_Medina_Resume.pdf"
            download="Darcy_Medina_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer">
            DOWNLOAD CV (.PDF) ▸</a>
        </div>
      </div>

      <style>{`
        .sec-resume {
          position: relative;
          height: 100%;
          padding: clamp(36px, 5vw, 64px) clamp(36px, 5vw, 64px) 0;
          display: grid;
          grid-template-rows: auto auto 1fr;
          gap: 24px;
          overflow: hidden;
        }
        .resume-bg { position: absolute; inset: 0; background: var(--bone); }
        .resume-strip {
          position: relative; z-index: 2;
          background: var(--ink);
          color: var(--canary);
          padding: 10px 0;
          overflow: hidden;
          margin: 0 calc(-1 * clamp(36px, 5vw, 64px));
        }
        .marquee-row {
          display: flex; gap: 36px;
          font-family: var(--f-impact);
          font-size: 22px;
          letter-spacing: 0.1em;
          padding-right: 36px;
        }
        .marquee-row span { display: inline-block; }
        .resume-header { position: relative; z-index: 2; }
        .resume-title {
          margin-top: 6px;
          display: flex; align-items: baseline;
          flex-wrap: wrap;
        }

        .resume-body {
          position: relative; z-index: 2;
          display: grid;
          grid-template-columns: 1.4fr 0.85fr;
          gap: 40px;
          min-height: 0;
          padding-bottom: clamp(36px, 5vw, 64px);
        }

        /* ── Responsive Resume ── */
        @media (max-width: 1024px) {
          .resume-body { grid-template-columns: 1fr; }
          .resume-aside { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
          .resume-aside > a { grid-column: 1 / -1; }
        }
        @media (max-width: 768px) {
          .sec-resume { padding: 80px 16px 28px; height: auto; min-height: 100vh; overflow-y: auto; }
          .resume-body { grid-template-columns: 1fr; gap: 24px; }
          .resume-aside { display: flex; flex-direction: column; gap: 14px; }
          .resume-strip { display: none; }
          .tl-what { font-size: 20px; }
          .tl-bullets li { font-size: 13px; }
          .aside-card { clip-path: none; }
        }
        @media (max-width: 480px) {
          .sec-resume { padding: 72px 12px 24px; }
          .tl-when { font-size: 10px; }
          .tl-what { font-size: 17px; }
        }
        @media (min-width: 1600px) {
          .sec-resume { padding: clamp(60px, 5vw, 90px); }
          .resume-body { grid-template-columns: 1.5fr 0.8fr; gap: 56px; }
          .tl-what { font-size: 32px; }
        }
        .timeline {
          display: grid;
          grid-template-columns: auto auto 1fr;
          gap: 16px 22px;
          align-items: start;
        }
        .tl-item {
          display: contents;
        }
        .tl-when {
          font-size: 12px; letter-spacing: 0.15em;
          padding-top: 22px;
          color: var(--crimson);
          font-weight: 700;
        }
        .tl-dot {
          position: relative;
          padding-top: 22px;
          width: 18px;
        }
        .tl-dot .dot-inner {
          display: block;
          width: 14px; height: 14px;
          background: var(--ink);
          border-radius: 50%;
          box-shadow: 0 0 0 4px var(--canary);
        }
        .tl-dot::before {
          content: "";
          position: absolute;
          top: 30px; bottom: -16px; left: 6px;
          width: 2px; background: var(--ink);
          opacity: 0.4;
        }
        .tl-item:last-child .tl-dot::before { display: none; }
        .tl-card {
          padding: 16px 20px 20px;
          background: var(--bone-dim);
          border-left: 4px solid var(--ink);
          margin-bottom: 8px;
        }
        .tl-where {
          font-family: var(--f-impact);
          font-size: 13px; letter-spacing: 0.15em;
          color: var(--crimson);
        }
        .tl-what {
          font-family: var(--f-display);
          font-size: 28px; line-height: 1;
          margin-top: 4px;
        }
        .tl-bullets {
          list-style: none;
          margin-top: 10px;
          display: flex; flex-direction: column; gap: 4px;
          font-size: ${density > 1 ? 15 : 14}px;
        }
        .tl-bullets li {
          padding-left: 16px;
          position: relative;
        }
        .tl-bullets li::before {
          content: "▸";
          position: absolute; left: 0;
          color: var(--crimson);
        }

        .resume-aside {
          display: flex; flex-direction: column; gap: 14px;
        }
        .aside-card {
          padding: 20px 20px 18px;
          background: var(--ink); color: var(--bone);
          clip-path: polygon(0 0, 100% 2%, 98% 100%, 2% 96%);
        }
        .aside-card.alt { background: var(--canary); color: var(--ink); }
        .ac-head {
          font-family: var(--f-impact);
          font-size: 12px; letter-spacing: 0.2em;
          opacity: 0.7;
          margin-bottom: 14px;
        }
        .ac-row { margin-bottom: 6px; font-size: 14px; line-height: 1.4; }
        .ac-row b { font-family: var(--f-impact); }
        .ac-row .mono { font-size: 11px; letter-spacing: 0.15em; margin-left: 6px; opacity: 0.7; }

        /* Cleaner stacked entries */
        .ac-entry {
          padding: 0 0 12px;
          margin-bottom: 12px;
          border-bottom: 1px dashed currentColor;
        }
        .ac-entry:last-child { border-bottom: 0; margin-bottom: 0; padding-bottom: 0; }
        .ac-title {
          font-family: var(--f-impact);
          font-size: 15px;
          line-height: 1.2;
          letter-spacing: 0.01em;
        }
        .ac-meta {
          font-size: 10px;
          letter-spacing: 0.18em;
          opacity: 0.7;
          margin-top: 4px;
        }
        .ac-sub {
          font-size: 12px;
          line-height: 1.4;
          margin-top: 4px;
          opacity: 0.85;
        }

        /* Education stat strip */
        .ac-stats {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 6px 10px;
          margin-top: 4px;
        }
        .ac-stat {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding: 8px 10px;
          background: rgba(255,255,255,.06);
          border-left: 3px solid var(--canary);
        }
        .ac-stat-wide { grid-column: 1 / -1; }
        .ac-stat-k { font-size: 9px; letter-spacing: 0.2em; opacity: 0.7; }
        .ac-stat-v { font-family: var(--f-impact); font-size: 13px; line-height: 1.3; }
        .ac-stat-italic {
          font-family: var(--f-serif);
          font-style: italic;
          font-weight: 400;
          font-size: 13px;
          letter-spacing: 0;
        }

        /* Certifications: numbered list */
        .ac-entry.cert {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 10px;
          align-items: start;
        }
        .ac-num {
          font-size: 11px;
          letter-spacing: 0.15em;
          opacity: 0.55;
          padding-top: 2px;
        }
        .ac-entry-body { min-width: 0; }
        .aside-card.alt .ac-stat { border-left-color: var(--crimson); background: rgba(10,10,10,.06); }

        /* Head row with count */
        .ac-head-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
          padding-top: 4px;
        }
        .ac-head-count {
          font-family: var(--f-mono);
          font-size: 9px;
          letter-spacing: 0.18em;
          opacity: 0.7;
          padding: 2px 6px;
          background: rgba(10,10,10,.1);
          flex-shrink: 0;
          margin-right: 4px;
        }

        /* Cert expand toggle */
        .ac-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          margin-top: 12px;
          padding: 10px 14px;
          background: var(--ink);
          color: var(--canary);
          font-family: var(--f-impact);
          font-size: 11px;
          letter-spacing: 0.18em;
          cursor: pointer;
          transition: background calc(.15s / var(--speed)) ease,
                      transform calc(.15s / var(--speed)) ease;
        }
        .ac-toggle:hover {
          background: var(--crimson);
          color: var(--bone);
          transform: translateY(-1px);
        }
        .ac-toggle-arrow {
          display: inline-block;
          font-size: 14px;
          line-height: 1;
          transition: transform calc(.25s / var(--speed)) ease;
        }
        .btn-cut.full { justify-content: center; }

        @media (max-width: 1000px) {
          .resume-body { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>);

}

/* ============ SKILLS ============ */
function SkillsSection({ density }) {
  return (
    <section className="sec sec-skills">
      <div className="skills-bg"></div>
      <div className="skills-action action-lines"></div>

      <header className="skills-header">
        <span className="mono eyebrow" style={{ color: "var(--bone)" }}>[ 04 / SKILLS ]</span>
        <h2 className="skills-title">
          <span style={{
            fontFamily: "var(--f-display)",
            fontSize: "clamp(80px, 11vw, 180px)",
            color: "var(--bone)",
            lineHeight: "0.85"
          }}>STACK</span>
          <span style={{
            fontFamily: "var(--f-serif)", fontStyle: "italic",
            fontSize: "clamp(48px, 6vw, 96px)",
            color: "var(--canary)", marginLeft: 16
          }}>the honest list.</span>
        </h2>
      </header>

      <div className="skills-grid scroll">
        {SKILLS.map((s, gi) =>
        <div className="sk-col" key={s.group} style={{ "--gi": gi }}>
            <div className="sk-head">
              <span className="sk-n mono">{String(gi + 1).padStart(2, "0")}</span>
              <span className="sk-group">{s.group}</span>
            </div>
            <div className="sk-items">
              {s.items.map((it, i) =>
            <div key={it.name} className={"sk-item tier-" + it.tier.toLowerCase()} style={{ "--i": i }}>
                  <span className="sk-name">{it.name}</span>
                  <span className="sk-tier">{it.tier}</span>
                </div>
            )}
            </div>
          </div>
        )}
      </div>

      <div className="skills-legend mono">
        <span className="legend-key tier-daily">DAILY</span>
        <span>core daily-driver</span>
        <span className="legend-sep">·</span>
        <span className="legend-key tier-frequent">FREQUENT</span>
        <span>regular professional use</span>
        <span className="legend-sep">·</span>
        <span className="legend-key tier-familiar">FAMILIAR</span>
        <span>worked with / actively learning</span>
      </div>

      <div className="skills-foot">
        <span className="mono">// rolling 12-month inventory · refreshed quarterly</span>
        <span className="stamp" style={{ color: "var(--canary)" }}>HUNGRY FOR MORE</span>
      </div>

      <style>{`
        .sec-skills {
          position: relative;
          height: 100%;
          padding: clamp(36px, 5vw, 64px);
          display: grid;
          grid-template-rows: auto 1fr auto;
          gap: 28px;
          overflow: hidden;
        }
        .skills-bg { position: absolute; inset: 0; background: var(--ink); }
        .skills-action {
          position: absolute;
          width: 1400px; height: 1400px;
          left: -500px; top: -400px;
          opacity: 0.08;
          animation: spin calc(120s / var(--speed)) linear infinite reverse;
        }

        .skills-header { position: relative; z-index: 2; }
        .skills-title {
          margin-top: 12px;
          display: flex; align-items: baseline;
          flex-wrap: wrap;
        }

        .skills-grid {
          position: relative; z-index: 2;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 22px;
          min-height: 0;
          padding-right: 8px;
          color: var(--bone);
        }
        .sk-col {
          padding: 18px 16px;
          background: rgba(255,255,255,.04);
          border-top: 3px solid var(--crimson);
          border-bottom: 3px solid var(--bone);
        }
        .sk-col:nth-child(even) { border-top-color: var(--canary); transform: translateY(8px); }
        .sk-head {
          display: flex; align-items: baseline; gap: 8px;
          margin-bottom: 14px;
        }
        .sk-n { font-size: 11px; letter-spacing: 0.2em; opacity: 0.6; }
        .sk-group {
          font-family: var(--f-impact);
          font-size: 16px; letter-spacing: 0.15em;
        }
        .sk-items { display: flex; flex-direction: column; gap: 8px; }
        .sk-item {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 8px;
          align-items: center;
          padding: 6px 8px 6px 10px;
          background: rgba(255,255,255,.04);
          border-left: 3px solid var(--bone);
        }
        .sk-item.tier-daily { border-left-color: var(--canary); }
        .sk-item.tier-frequent { border-left-color: var(--crimson); }
        .sk-item.tier-familiar { border-left-color: rgba(245,240,230,.3); }
        .sk-name {
          font-family: var(--f-impact);
          font-size: 13px;
          letter-spacing: 0.04em;
        }
        .sk-tier {
          font-family: var(--f-mono);
          font-size: 9px;
          letter-spacing: 0.15em;
          padding: 2px 6px;
          background: var(--bone);
          color: var(--ink);
        }
        .sk-item.tier-daily .sk-tier { background: var(--canary); color: var(--ink); }
        .sk-item.tier-frequent .sk-tier { background: var(--crimson); color: var(--bone); }
        .sk-item.tier-familiar .sk-tier { background: rgba(245,240,230,.15); color: var(--bone); }

        .skills-legend {
          position: relative; z-index: 2;
          display: flex; gap: 10px;
          align-items: center;
          flex-wrap: wrap;
          padding: 14px 0;
          color: var(--bone);
          font-size: 10px; letter-spacing: 0.15em;
          opacity: 0.85;
          margin-top: -4px;
        }
        .legend-key {
          font-family: var(--f-mono);
          font-size: 9px;
          letter-spacing: 0.2em;
          padding: 3px 8px;
        }
        .legend-key.tier-daily { background: var(--canary); color: var(--ink); }
        .legend-key.tier-frequent { background: var(--crimson); color: var(--bone); }
        .legend-key.tier-familiar { background: rgba(245,240,230,.18); color: var(--bone); }
        .legend-sep { opacity: 0.4; }

        .skills-foot {
          position: relative; z-index: 2;
          display: flex; justify-content: space-between; align-items: center;
          padding-top: 18px;
          border-top: 3px solid var(--bone);
          color: var(--bone);
        }
        .skills-foot .mono { font-size: 11px; letter-spacing: 0.2em; opacity: 0.7; }

        @media (max-width: 1100px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
        }

        /* ── Responsive Skills ── */
        @media (max-width: 768px) {
          .sec-skills { padding: 80px 16px 28px; height: auto; min-height: 100vh; overflow-y: auto; }
          .skills-title { margin-top: 6px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
          .sk-col { padding: 12px 10px; transform: none !important; }
          .skills-legend { flex-wrap: wrap; gap: 6px; font-size: 9px; }
          .skills-foot { flex-direction: column; gap: 8px; align-items: flex-start; padding-top: 10px; }
        }
        @media (max-width: 480px) {
          .skills-grid { grid-template-columns: 1fr; }
          .sk-name { font-size: 12px; }
        }
        @media (min-width: 1600px) {
          .sec-skills { padding: clamp(60px, 5vw, 90px); }
          .skills-grid { grid-template-columns: repeat(5, 1fr); gap: 28px; }
          .sk-name { font-size: 15px; }
        }
      `}</style>
    </section>);

}

/* ============ CONTACT ============ */
function ContactSection({ density }) {
  const [status, setStatus] = React.useState("idle"); // idle | sending | sent | error
  const [form, setForm] = React.useState({ name: "", from: "", topic: "Collab", body: "" });
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const FORMSPREE_URL = "https://formspree.io/f/mqejyeyn";

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.from,
          topic: form.topic,
          message: form.body,
          _subject: `[Portfolio · ${form.topic}] from ${form.name}`
        })
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  const mailtoFallback = () => {
    const subject = `[Portfolio · ${form.topic}] from ${form.name}`;
    const body = `Hi MrDarkey,\n\n${form.body}\n\n— ${form.name}\n${form.from}`;
    window.location.href = `mailto:darkey.medina@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const reset = () => {
    setStatus("idle");
    setForm({ name: "", from: "", topic: "Collab", body: "" });
  };

  return (
    <section className="sec sec-contact">
      <div className="contact-bg"></div>
      <div className="contact-yellow"></div>
      <div className="contact-halftone halftone"></div>

      <header className="contact-header">
        <span className="mono eyebrow">[ 05 / CONTACT ]</span>
        <h2 className="contact-title">
          <span style={{
            fontFamily: "var(--f-serif)", fontStyle: "italic",
            fontSize: "clamp(32px, 4vw, 64px)"
          }}>send</span>
          <span style={{
            fontFamily: "var(--f-display)",
            fontSize: "clamp(44px, 6vw, 96px)",
            background: "var(--ink)", color: "var(--canary)",
            padding: "0 14px", marginLeft: 12,
            transform: "rotate(-1deg)", display: "inline-block"
          }}>SIGNAL</span>
        </h2>
      </header>

      <div className="contact-grid">
        <div className="contact-card">
          {status === "idle" || status === "sending" ?
          <form className="contact-form" onSubmit={submit}>
              <div className="cf-row">
                <label className="cf-label mono">NAME</label>
                <input className="cf-input" value={form.name} onChange={upd("name")} placeholder="who's calling" required disabled={status === "sending"} />
              </div>
              <div className="cf-row">
                <label className="cf-label mono">FROM</label>
                <input className="cf-input" type="email" value={form.from} onChange={upd("from")} placeholder="you@signal.now" required disabled={status === "sending"} />
              </div>
              <div className="cf-row">
                <label className="cf-label mono">TOPIC</label>
                <div className="cf-chips">
                  {["Collab", "Contract", "Mentoring", "Hi"].map((t) =>
                <button type="button" key={t}
                className={"cfchip" + (form.topic === t ? " on" : "")}
                disabled={status === "sending"}
                onClick={() => setForm({ ...form, topic: t })}>{t}</button>
                )}
                </div>
              </div>
              <div className="cf-row">
                <label className="cf-label mono">MESSAGE</label>
                <textarea className="cf-input cf-area" rows="5" value={form.body} onChange={upd("body")} placeholder="say something true" required disabled={status === "sending"} />
              </div>
              <button type="submit" className="btn-cut red cf-submit" disabled={status === "sending"}>
                <span>{status === "sending" ? "TRANSMITTING…" : "TRANSMIT ▸"}</span>
              </button>
            </form> :
          status === "sent" ?
          <div className="contact-sent">
              <div className="sent-stamp">SIGNAL RECEIVED</div>
              <p>Message delivered. I'll get back to you within a day or two. Promise.</p>
              <button className="btn-cut" onClick={reset}>SEND ANOTHER</button>
            </div> :

          <div className="contact-sent">
              <div className="sent-stamp err">TRANSMISSION FAILED</div>
              <p>Something blocked the send. Try the fallback below, or copy <b>darkey.medina@gmail.com</b> directly.</p>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn-cut red" onClick={mailtoFallback}>OPEN EMAIL APP ▸</button>
                <button className="btn-cut" onClick={reset}>TRY AGAIN</button>
              </div>
            </div>
          }
        </div>

        <aside className="contact-aside">
          <div className="ca-card ink">
            <div className="ca-head">DIRECT</div>
            <div className="ca-row">
              <span className="mono ca-k">EMAIL</span>
              <span className="ca-v">darkey.medina@gmail.com</span>
            </div>
            <div className="ca-row">
              <span className="mono ca-k">LOCATION</span>
              <span className="ca-v">Reston, VA</span>
            </div>
          </div>

          <div className="ca-card red">
            <div className="ca-head">ELSEWHERE</div>
            <div className="ca-links">
              <a href="https://github.com/MrDarkey45" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/darcymedina" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>

          <div className="ca-stamp stamp">REPLY GUARANTEE: 48H</div>
        </aside>
      </div>

      <style>{`
        .sec-contact {
          position: relative;
          height: 100%;
          padding: clamp(36px, 5vw, 64px);
          display: grid;
          grid-template-rows: auto 1fr;
          gap: 28px;
          overflow: hidden;
        }
        .contact-bg { position: absolute; inset: 0; background: var(--bone); }
        .contact-yellow {
          position: absolute;
          top: -20%; right: -15%;
          width: 70%; height: 80%;
          background: var(--canary);
          clip-path: polygon(20% 0, 100% 0, 100% 80%, 0 100%);
        }
        .contact-halftone {
          position: absolute;
          inset: 0;
          opacity: 0.08;
          pointer-events: none;
        }
        .contact-header { position: relative; z-index: 2; }
        .contact-title {
          margin-top: 12px;
          display: flex; align-items: baseline;
          flex-wrap: wrap;
        }
        .contact-grid {
          position: relative; z-index: 2;
          display: grid;
          grid-template-columns: 1.2fr 0.85fr;
          gap: 30px;
          min-height: 0;
        }

        .contact-card {
          background: var(--bone);
          border: 3px solid var(--ink);
          padding: 28px;
          box-shadow: 12px 12px 0 var(--ink);
        }
        .contact-form { display: flex; flex-direction: column; gap: 14px; }
        .cf-row { display: flex; flex-direction: column; gap: 6px; }
        .cf-label { font-size: 10px; letter-spacing: 0.2em; opacity: 0.7; }
        .cf-input {
          font: inherit;
          font-size: 16px;
          padding: 10px 12px;
          background: var(--bone-dim);
          border: 2px solid var(--ink);
          color: var(--ink);
          outline: none;
        }
        .cf-input:focus {
          background: var(--canary);
          border-color: var(--crimson);
        }
        .cf-area { font-family: var(--f-ui); resize: vertical; }
        .cf-chips { display: flex; gap: 8px; flex-wrap: wrap; }
        .cfchip {
          padding: 8px 14px;
          background: var(--bone-dim);
          border: 2px solid var(--ink);
          font-family: var(--f-impact);
          font-size: 12px;
          letter-spacing: 0.1em;
        }
        .cfchip.on { background: var(--ink); color: var(--canary); }
        .cf-submit { align-self: flex-start; margin-top: 6px; }

        .contact-sent {
          padding: 30px 12px;
          text-align: center;
          display: flex; flex-direction: column; align-items: center; gap: 18px;
        }
        .sent-stamp {
          font-family: var(--f-impact);
          padding: 10px 18px;
          border: 4px solid var(--crimson);
          color: var(--crimson);
          letter-spacing: 0.15em;
          transform: rotate(-3deg);
        }
        .sent-stamp.err {
          border-color: var(--ink);
          color: var(--ink);
          background: var(--canary);
        }
        .contact-sent p {
          font-family: var(--f-serif); font-style: italic;
          font-size: 22px; max-width: 36ch;
        }

        .contact-aside {
          position: relative;
          display: flex; flex-direction: column; gap: 14px;
        }
        .ca-card { padding: 18px 20px; }
        .ca-card.ink { background: var(--ink); color: var(--bone); }
        .ca-card.red { background: var(--crimson); color: var(--bone); }
        .ca-head {
          font-family: var(--f-impact);
          font-size: 12px; letter-spacing: 0.2em;
          opacity: 0.7;
          margin-bottom: 10px;
        }
        .ca-row { display: flex; gap: 10px; align-items: baseline; margin-bottom: 6px; }
        .ca-k { font-size: 10px; letter-spacing: 0.2em; opacity: 0.7; min-width: 70px; }
        .ca-v { font-family: var(--f-impact); font-size: 16px; }
        .ca-links { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .ca-links a {
          font-family: var(--f-impact);
          padding: 8px 10px;
          background: rgba(255,255,255,.12);
          letter-spacing: 0.1em;
          transition: background calc(.15s / var(--speed)) ease;
        }
        .ca-links a:hover { background: var(--bone); color: var(--crimson); }

        .ca-stamp {
          align-self: center;
          background: var(--bone);
          color: var(--ink);
          margin-top: 8px;
        }

        @media (max-width: 1000px) {
          .contact-grid { grid-template-columns: 1fr; }
        }

        /* ── Responsive Contact ── */
        @media (max-width: 768px) {
          .sec-contact { padding: 80px 16px 28px; height: auto; min-height: 100vh; overflow-y: auto; }
          .contact-grid { grid-template-columns: 1fr; gap: 20px; }
          .contact-card { padding: 18px; box-shadow: 6px 6px 0 var(--ink); }
          .contact-yellow { display: none; }
          .contact-title { margin-top: 6px; }
          .cf-submit { width: 100%; justify-content: center; }
          .contact-aside { flex-direction: row; flex-wrap: wrap; gap: 12px; }
          .ca-card { flex: 1; min-width: 140px; }
          .ca-stamp { display: none; }
          .cfchip { padding: 6px 10px; }
        }
        @media (max-width: 480px) {
          .sec-contact { padding: 72px 12px 24px; }
          .contact-aside { flex-direction: column; }
          .ca-links { grid-template-columns: 1fr; }
        }
        @media (min-width: 1600px) {
          .sec-contact { padding: clamp(60px, 5vw, 90px); }
          .contact-grid { grid-template-columns: 1.3fr 0.8fr; gap: 40px; }
          .contact-card { padding: 36px; }
          .cf-input { font-size: 17px; }
        }
      `}</style>
    </section>);

}

window.AboutSection = AboutSection;
window.ResumeSection = ResumeSection;
window.SkillsSection = SkillsSection;
window.ContactSection = ContactSection;