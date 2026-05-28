/* global React, PROJECTS */
const { useState: useStW } = React;

function WorkSection({ density }) {
  const [active, setActive] = useStW(PROJECTS[0].id);
  const sel = PROJECTS.find((p) => p.id === active);

  return (
    <section className="sec sec-work">
      <div className="work-bg"></div>
      <div className="work-halftone halftone-red"></div>

      {/* HEADER */}
      <header className="work-header">
        <div className="work-eyebrow">
          <span className="mono">[ 01 / WORK ]</span>
          <span className="work-divider"></span>
          <span className="mono">07 RECORDS RECOVERED</span>
        </div>
        <h2 className="work-title">
          <span className="ht-serif">things i</span>
          <span className="work-built">BUILT.</span>
        </h2>
      </header>

      <div className="work-body">
        {/* LEFT: list */}
        <div className="work-list scroll">
          {PROJECTS.map((p, i) =>
          <div className="work-row-wrap" key={p.id}>
            <button
              className={"work-row c-" + p.accent + (active === p.id ? " is-active" : "")}
              onClick={() => setActive(p.id)}>
            
              <div className="row-idx mono">{String(i + 1).padStart(2, "0")}</div>
              <div className="row-main">
                <div className="row-title">{p.title}</div>
                <div className="row-tag mono">{p.tag} · {p.year}</div>
              </div>
              <div className="row-type">{p.type}</div>
              <div className="row-arrow">▸</div>
            </button>
          </div>
          )}
        </div>

        {/* RIGHT: detail */}
        <div className="work-detail" key={sel.id}>
          <div className={"detail-frame c-" + sel.accent}>
            <div className="detail-img">
              {sel.image ? (
                <img src={sel.image} alt={sel.title} className="detail-real-img" />
              ) : (
                <>
                  <div className="img-stripes"></div>
                  {!sel.wip && (
                    <span className="img-label mono">{`// ${sel.id}_capture.png — drop screenshot here`}</span>
                  )}
                </>
              )}
              {sel.wip && (
                <>
                  <div className="dimg-tape dimg-tape-1">
                    <span>WORK IN PROGRESS · WORK IN PROGRESS · </span>
                  </div>
                  <div className="dimg-tape dimg-tape-2">
                    <span>WORK IN PROGRESS · WORK IN PROGRESS · </span>
                  </div>
                </>
              )}
              <div className="img-stamp">{sel.type}</div>
            </div>
            <div className="detail-meta">
              <div className="detail-row">
                <span className="mono dlabel">ROLE</span>
                <span className="dval">{sel.role}</span>
              </div>
              <div className="detail-row">
                <span className="mono dlabel">YEAR</span>
                <span className="dval">{sel.year}</span>
              </div>
              <div className="detail-row">
                <span className="mono dlabel">TYPE</span>
                <span className="dval">{sel.tag}</span>
              </div>
            </div>
          </div>

          <div className="detail-text">
            <h3 className="detail-title" style={{ fontWeight: "600" }}>{sel.title}</h3>
            <p className="detail-desc">{sel.desc}</p>
            <div className="detail-stack">
              {sel.stack.map((s) => <span key={s} className="chip mono">{s}</span>)}
            </div>
            <div className="detail-actions">
              {sel.url && (
                <a
                  className="gh-icon"
                  href={sel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View source on GitHub"
                  title="View source on GitHub"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-1.96c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.97.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12v3.15c0 .31.21.67.8.56C20.21 21.38 23.5 17.07 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
                  </svg>
                  <span className="gh-label mono">SOURCE</span>
                </a>
              )}
              {sel.steamUrl && (
                <a
                  className="gh-icon"
                  href={sel.steamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View on Steam Workshop"
                  title="View on Steam Workshop"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path fill="currentColor" d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.718L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.455 1.012zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.662 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.252 0-2.265-1.014-2.265-2.265z"/>
                  </svg>
                  <span className="gh-label mono">WORKSHOP</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .sec-work {
          position: relative;
          height: 100%;
          padding: clamp(36px, 5vw, 64px);
          display: grid;
          grid-template-rows: auto 1fr;
          gap: 28px;
          overflow: hidden;
        }
        .work-bg {
          position: absolute; inset: 0;
          background: var(--bone);
        }
        .work-halftone {
          position: absolute; top: -10%; right: -10%;
          width: 60%; height: 50%;
          opacity: 0.18;
          pointer-events: none;
        }

        .work-header { position: relative; z-index: 2; }
        .work-eyebrow {
          display: flex; align-items: center; gap: 16px;
          font-size: 11px; letter-spacing: 0.2em;
          opacity: 0.8;
        }
        .work-divider { flex: 0 0 60px; height: 2px; background: var(--ink); }
        .work-title {
          display: flex; align-items: baseline; gap: 18px;
          margin-top: 12px;
          flex-wrap: wrap;
        }
        .work-title .ht-serif {
          font-family: var(--f-serif); font-style: italic;
          font-size: clamp(56px, 8vw, 120px);
          line-height: 0.9;
        }
        .work-built {
          font-family: var(--f-display);
          font-size: clamp(80px, 11vw, 180px);
          background: var(--ink); color: var(--bone);
          padding: 0 18px;
          line-height: 0.85;
          transform: rotate(-1deg);
        }

        .work-body {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 36px;
          min-height: 0;
        }

        /* LIST */
        .work-list {
          display: flex; flex-direction: column; gap: 10px;
          padding-right: 8px;
          min-height: 0;
        }
        .work-row-wrap {
          position: relative;
          overflow: visible;
        }
        .work-row {
          display: grid;
          grid-template-columns: auto 1fr auto auto;
          gap: 18px; align-items: center;
          padding: 18px 22px;
          background: var(--bone);
          border: 3px solid var(--ink);
          text-align: left;
          transition: transform calc(.2s / var(--speed)) ease,
                      background calc(.2s / var(--speed)) ease;
          clip-path: polygon(0 0, 100% 0, 98% 100%, 2% 100%);
        }
        .work-row:hover { transform: translateX(4px); }
        .work-row.is-active { background: var(--ink); color: var(--bone); }
        .work-row.is-active.c-crimson { background: var(--crimson); }
        .work-row.is-active.c-canary { background: var(--canary); color: var(--ink); }
        .row-idx { font-size: 12px; letter-spacing: 0.2em; opacity: 0.7; }
        .row-title { font-family: var(--f-display); font-size: 28px; line-height: 1; }
        .row-tag { font-size: 10px; letter-spacing: 0.15em; opacity: 0.7; margin-top: 4px; }
        .row-type {
          font-family: var(--f-impact); font-size: 11px;
          letter-spacing: 0.15em;
          padding: 4px 10px;
          background: var(--canary); color: var(--ink);
        }
        .work-row.is-active.c-canary .row-type { background: var(--ink); color: var(--canary); }
        .row-arrow { font-family: var(--f-display); font-size: 28px; }

        /* DETAIL */
        .work-detail {
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow-y: auto;
          overflow-x: hidden;
          gap: 22px;
          min-height: 0;
          padding-bottom: 16px;
          scrollbar-width: thin;
          scrollbar-color: var(--crimson) transparent;
          animation: pop calc(.4s / var(--speed)) cubic-bezier(.2,1.1,.3,1);
        }
        @keyframes pop {
          from { opacity: 0; transform: translateY(10px) rotate(-0.5deg); }
          to   { opacity: 1; transform: translateY(0)  rotate(0); }
        }
        .detail-frame {
          position: relative;
          background: var(--ink);
          border: 3px solid var(--ink);
          padding: 14px 14px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          box-shadow: 10px 10px 0 var(--crimson);
        }
        .detail-frame.c-crimson,
        .detail-frame.c-ink {
          background: var(--ink);
          box-shadow: 10px 10px 0 var(--crimson);
        }
        .detail-frame.c-canary {
          background: var(--canary);
          box-shadow: 10px 10px 0 var(--ink);
        }
        .detail-img {
          position: relative;
          background: var(--ink-2);
          aspect-ratio: 16 / 9;
          min-height: 120px;
          max-height: 260px;
          flex: 0 0 auto;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .detail-frame.c-canary .detail-img { background: var(--ink); }
        .img-stripes {
          position: absolute; inset: 0;
          background: repeating-linear-gradient(45deg,
            rgba(255,255,255,.04) 0 8px,
            rgba(255,255,255,.08) 8px 16px);
        }
        .img-label { color: rgba(255,255,255,.4); font-size: 11px; letter-spacing: 0.2em; z-index: 1; }
        .detail-real-img {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
        }
        .dimg-tape {
          position: absolute;
          left: -20%; right: -20%;
          top: 50%;
          background: var(--canary);
          color: var(--ink);
          font-family: var(--f-impact, var(--f-display));
          font-weight: 900;
          font-size: 15px;
          letter-spacing: 0.18em;
          padding: 7px 0;
          white-space: nowrap;
          overflow: hidden;
          border-top: 2px solid var(--ink);
          border-bottom: 2px solid var(--ink);
          box-shadow: 0 6px 18px rgba(0,0,0,.45);
          z-index: 3;
          display: flex;
        }
        .dimg-tape span {
          display: inline-block;
          animation: wip-scroll 14s linear infinite;
          padding-right: 1em;
        }
        .dimg-tape span::after {
          content: "WORK IN PROGRESS · WORK IN PROGRESS · ";
        }
        .dimg-tape-1 { transform: translateY(-50%) rotate(-9deg); }
        .dimg-tape-2 {
          transform: translateY(-50%) rotate(7deg);
          background: var(--crimson);
          color: var(--bone);
        }
        .dimg-tape-2 span { animation-direction: reverse; }
        @keyframes wip-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .img-stamp {
          position: absolute;
          top: 14px; right: 14px;
          font-family: var(--f-impact);
          font-size: 12px; letter-spacing: 0.15em;
          padding: 4px 8px;
          background: var(--crimson); color: var(--bone);
          z-index: 2;
        }
        .detail-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 4px 0 0;
        }
        .detail-row {
          display: inline-flex;
          align-items: stretch;
          min-width: 0;
          max-width: 100%;
          background: var(--bone);
          color: var(--ink);
          border: 2px solid var(--bone);
          overflow: hidden;
        }
        .dlabel {
          display: inline-flex; align-items: center;
          background: var(--ink);
          color: var(--canary);
          padding: 4px 8px;
          font-size: 10px;
          letter-spacing: 0.2em;
          opacity: 1;
        }
        .dval {
          display: inline-flex; align-items: center;
          padding: 4px 10px;
          font-family: var(--f-impact);
          font-size: 13px;
          letter-spacing: 0.05em;
        }

        .detail-text { display: flex; flex-direction: column; gap: 12px; }
        .detail-title {
          font-family: var(--f-display);
          font-size: clamp(24px, 2.6vw, 36px);
          line-height: 0.95;
          letter-spacing: -0.01em;
          margin-top: 14px;
        }
        .detail-desc {
          font-size: ${density > 1 ? 17 : 15}px;
          line-height: 1.55;
          max-width: 540px;
        }
        .detail-stack { display: flex; flex-wrap: wrap; gap: 6px; }
        .chip {
          padding: 4px 10px;
          background: var(--ink); color: var(--bone);
          font-size: 11px; letter-spacing: 0.15em;
        }
        .detail-actions { display: flex; gap: 12px; margin-top: 4px; align-items: center; }
        .gh-icon {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 4px;
          color: var(--ink);
          transition: transform calc(.15s / var(--speed)) ease, color calc(.15s / var(--speed)) ease;
        }
        .gh-icon:hover { color: var(--crimson); transform: translateY(-2px); }
        .gh-icon svg { display: block; }
        .gh-label { font-size: 11px; letter-spacing: 0.2em; opacity: 0.7; }

        /* ── Responsive Work ── */
        @media (max-width: 1100px) {
          .work-body { grid-template-columns: 1fr; gap: 24px; }
          .work-list { max-height: 340px; }
        }
        @media (max-width: 768px) {
          .sec-work { padding: 80px 16px 28px; height: auto; min-height: 100vh; overflow-y: auto; }
          .work-body { grid-template-columns: 1fr; gap: 20px; }
          .work-list { max-height: none; overflow-y: visible; padding-right: 0; }
          .work-title .ht-serif { font-size: clamp(36px, 10vw, 64px); }
          .work-built { font-size: clamp(52px, 14vw, 100px); padding: 0 10px; }
          .work-row { padding: 14px 16px; gap: 10px; }
          .row-title { font-size: 20px; }
          .row-type { font-size: 10px; padding: 3px 7px; }
          .row-arrow { font-size: 20px; }
          .detail-title { font-size: clamp(22px, 6vw, 32px); margin-top: 10px; }
          .detail-desc { max-width: 100%; font-size: 14px; }
          .detail-frame { box-shadow: 6px 6px 0 var(--crimson); }
        }
        @media (max-width: 480px) {
          .sec-work { padding: 72px 12px 24px; }
          .row-idx { display: none; }
          .row-type { display: none; }
          .detail-meta { gap: 6px; }
        }
        @media (min-width: 1600px) {
          .sec-work { padding: clamp(60px, 5vw, 90px); }
          .work-body { grid-template-columns: 1.1fr 1fr; gap: 48px; }
          .row-title { font-size: 32px; }
          .detail-title { font-size: clamp(28px, 2.8vw, 44px); }
          .detail-desc { font-size: 17px; }
        }
      `}</style>
    </section>);

}

window.WorkSection = WorkSection;