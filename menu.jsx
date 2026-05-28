/* global React */
const { useEffect: useEffectMenu, useState: useStateMenu } = React;

const MENU_ITEMS = [
  { id: "home",    label: "Home",     code: "00", desc: "// init.exe",        color: "ink",     glyph: "◆" },
  { id: "work",    label: "Work",     code: "01", desc: "// projects/*",      color: "crimson", glyph: "▶" },
  { id: "about",   label: "About",    code: "02", desc: "// who.am.i",        color: "canary",  glyph: "✦" },
  { id: "resume",  label: "Resume",   code: "03", desc: "// history.log",     color: "ink",     glyph: "✶" },
  { id: "skills",  label: "Skills",   code: "04", desc: "// stack.json",      color: "crimson", glyph: "▲" },
  { id: "contact", label: "Contact",  code: "05", desc: "// dm.me",           color: "canary",  glyph: "✱" },
];

function MenuOverlay({ open, current, onPick, onClose, speed = 1 }) {
  const [renderItems, setRenderItems] = useStateMenu(false);
  const [hoverIdx, setHoverIdx] = useStateMenu(null);
  useEffectMenu(() => {
    if (open) {
      const t = setTimeout(() => setRenderItems(true), 200 / speed);
      return () => clearTimeout(t);
    } else {
      setRenderItems(false);
      setHoverIdx(null);
    }
  }, [open, speed]);

  return (
    <div className={"menu-overlay" + (open ? " is-open" : "")}>
      {/* slamming red panel from right */}
      <div className="menu-panel-red"></div>
      <div className="menu-panel-black"></div>
      <div className="menu-halftone halftone-yellow"></div>

      {/* Header strip */}
      <div className="menu-header">
        <div className="menu-header-l">
          <span className="mono menu-time">{getNowStr()}</span>
          <span className="menu-pill">NAV_MENU // OPEN</span>
        </div>
        <button className="menu-close" onClick={onClose}>
          <span className="x-line a"></span>
          <span className="x-line b"></span>
          <span className="mono">ESC</span>
        </button>
      </div>

      {/* Tiles */}
      <div className="menu-grid">
        {MENU_ITEMS.map((m, i) => (
          <button
            key={m.id}
            className={"menu-tile c-" + m.color
              + (current === m.id ? " is-current" : "")
              + (hoverIdx === i ? " is-focused" : "")}
            style={{ "--delay": `${i * 60 / speed}ms` }}
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(prev => prev === i ? null : prev)}
            onClick={() => onPick(m.id)}
          >
            <div className="tile-code mono">{m.code}</div>
            <div className="tile-glyph">{m.glyph}</div>
            <div className="tile-label">
              <TickerText text={m.label} active={hoverIdx === i} speed={speed} />
            </div>
            <div className="tile-desc mono">{m.desc}</div>
            {current === m.id && <div className="tile-current">▸ HERE</div>}
          </button>
        ))}
      </div>

      {/* Footer hints */}
      <div className="menu-footer mono">
        <span>ESC EXIT</span>
      </div>

      <style>{`
        .menu-overlay {
          position: fixed; inset: 0; z-index: 5000;
          pointer-events: none;
          --speed: ${speed};
        }
        .menu-overlay.is-open { pointer-events: auto; }

        .menu-panel-black, .menu-panel-red, .menu-halftone {
          position: absolute; inset: 0;
          transition: transform calc(.5s / var(--speed)) cubic-bezier(.77,0,.18,1);
        }
        .menu-panel-black {
          background: var(--ink);
          transform: translateX(101%);
          clip-path: polygon(8% 0, 100% 0, 100% 100%, 0 100%);
        }
        .menu-panel-red {
          background: var(--crimson);
          transform: translateX(101%);
          clip-path: polygon(4% 0, 100% 0, 100% 100%, 0 100%);
          transition-delay: calc(.08s / var(--speed));
        }
        .menu-halftone {
          opacity: 0;
          mix-blend-mode: multiply;
          transition: opacity calc(.3s / var(--speed)) ease;
        }
        .menu-overlay.is-open .menu-panel-red { transform: translateX(0); }
        .menu-overlay.is-open .menu-panel-black { transform: translateX(0); }
        .menu-overlay.is-open .menu-halftone { opacity: 0.15; }

        .menu-header {
          position: absolute; top: 0; left: 0; right: 0;
          display: flex; justify-content: space-between; align-items: center;
          padding: 22px 32px;
          color: var(--bone);
          z-index: 4;
          opacity: 0;
          transform: translateY(-20px);
          transition: opacity calc(.3s / var(--speed)) ease calc(.3s / var(--speed)),
                      transform calc(.3s / var(--speed)) ease calc(.3s / var(--speed));
        }
        .menu-overlay.is-open .menu-header { opacity: 1; transform: translateY(0); }
        .menu-header-l { display: flex; gap: 16px; align-items: center; transform: translate(30px, -10px); }
        .menu-time { font-size: 13px; letter-spacing: 0.2em; opacity: 0.8; }
        .menu-pill {
          font-family: var(--f-impact);
          font-size: 11px;
          letter-spacing: 0.2em;
          padding: 4px 10px;
          background: var(--canary); color: var(--ink);
        }
        .menu-close {
          position: relative;
          display: flex; align-items: center; gap: 12px;
          padding: 10px 16px;
          background: var(--ink);
          color: var(--bone);
          border: 2px solid var(--bone);
        }
        .menu-close:hover { background: var(--crimson); }
        .x-line { display: block; width: 14px; height: 2px; background: currentColor; position: relative; }
        .x-line.a { transform: rotate(45deg) translateY(1px); position: absolute; }
        .x-line.b { transform: rotate(-45deg) translateY(1px); }

        .menu-grid {
          position: absolute;
          left: 20%; right: 20%;
          top: 50%;
          transform: translateY(-50%);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 9px;
          z-index: 5;
        }

        .menu-tile {
          position: relative;
          aspect-ratio: 1 / 1.05;
          padding: 11px;
          background: var(--bone);
          color: var(--ink);
          text-align: left;
          overflow: hidden;
          opacity: 0;
          transform: translateY(40px) rotate(-2deg) skewY(-2deg);
          transition: transform calc(.45s / var(--speed)) cubic-bezier(.2,1.2,.3,1) var(--delay),
                      opacity calc(.25s / var(--speed)) ease var(--delay),
                      box-shadow calc(.15s / var(--speed)) ease;
          clip-path: polygon(0 4%, 100% 0, 100% 96%, 0 100%);
          box-shadow: 4px 4px 0 var(--ink);
        }
        .menu-overlay.is-open .menu-tile {
          opacity: 1; transform: translateY(0) rotate(-2deg) skewY(-2deg);
        }
        .menu-tile:hover {
          transform: translate(-4px, -4px) rotate(-2deg) skewY(-2deg);
          box-shadow: 12px 12px 0 var(--canary);
        }
        .menu-tile.c-crimson { background: var(--crimson); color: var(--bone); box-shadow: 4px 4px 0 var(--ink); }
        .menu-tile.c-canary { background: var(--canary); color: var(--ink); box-shadow: 4px 4px 0 var(--ink); }
        .menu-tile.c-ink { background: var(--ink); color: var(--bone); box-shadow: 4px 4px 0 var(--crimson); outline: 2px solid var(--bone); outline-offset: -4px; }
        .menu-tile.is-current {
          outline: 4px solid var(--canary);
          outline-offset: -10px;
        }
        .menu-tile.c-canary.is-current { outline-color: var(--crimson); }
        .menu-tile.is-focused {
          transform: translate(-12px, -12px) rotate(-2deg) skewY(-2deg) scale(1.04) !important;
          box-shadow:
            12px 12px 0 var(--canary),
            24px 24px 0 var(--crimson),
            0 0 0 5px var(--canary);
          z-index: 6;
        }
        .menu-tile.c-canary.is-focused {
          box-shadow:
            12px 12px 0 var(--crimson),
            24px 24px 0 var(--ink),
            0 0 0 5px var(--crimson);
        }
        .menu-tile.c-crimson.is-focused {
          box-shadow:
            12px 12px 0 var(--canary),
            24px 24px 0 var(--ink),
            0 0 0 5px var(--canary);
        }
        .menu-tile.c-ink.is-focused {
          box-shadow:
            12px 12px 0 var(--crimson),
            24px 24px 0 var(--canary),
            0 0 0 5px var(--canary);
        }

        .tile-code {
          position: absolute; top: 9px; right: 11px;
          font-size: 10px; letter-spacing: 0.2em; opacity: 0.7;
        }
        .tile-glyph {
          font-size: 28px;
          line-height: 1;
          margin-top: 4px;
          font-family: var(--f-display);
        }
        .tile-label {
          font-family: var(--f-display);
          font-size: clamp(18px, 2vw, 32px);
          line-height: 0.9;
          margin-top: auto;
          position: absolute;
          left: 11px; bottom: 24px;
          text-transform: uppercase;
        }
        .tile-desc {
          position: absolute;
          left: 11px; bottom: 13px;
          font-size: 10px;
          letter-spacing: 0.1em;
          opacity: 0.7;
        }
        .tile-current {
          position: absolute;
          top: 15px; left: 11px;
          font-family: var(--f-impact);
          font-size: 10px;
          letter-spacing: 0.15em;
        }

        .menu-footer {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          display: flex; justify-content: center; gap: 36px;
          padding: 18px;
          color: var(--bone);
          font-size: 11px;
          letter-spacing: 0.2em;
          opacity: 0;
          transition: opacity calc(.3s / var(--speed)) ease calc(.45s / var(--speed));
          z-index: 6;
        }
        .menu-overlay.is-open .menu-footer { opacity: 0.7; }

        @media (max-width: 900px) {
          .menu-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}

function getNowStr() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " // " +
         d.toLocaleDateString([], { weekday: "short" }).toUpperCase();
}

/* ============ TICKER TEXT ============ */
function TickerText({ text, active, speed = 1 }) {
  const [shown, setShown] = useStateMenu(text);
  const [phase, setPhase] = useStateMenu("idle"); // idle | typing
  useEffectMenu(() => {
    let cancel = false;
    if (active) {
      // erase to blank, then type back in letter-by-letter
      setPhase("typing");
      setShown("");
      const step = 60 / speed;
      let i = 0;
      const tick = () => {
        if (cancel) return;
        i++;
        setShown(text.slice(0, i));
        if (i < text.length) setTimeout(tick, step);
        else setTimeout(() => !cancel && setPhase("idle"), 400 / speed);
      };
      const start = setTimeout(tick, 80 / speed);
      return () => { cancel = true; clearTimeout(start); };
    } else {
      setShown(text);
      setPhase("idle");
    }
  }, [active, text, speed]);

  return (
    <span className="ticker">
      <span className="ticker-txt">{shown || "\u00a0"}</span>
      {(active || phase === "typing") && <span className="ticker-caret">▌</span>}
      <style>{`
        .ticker { display: inline-flex; align-items: baseline; }
        .ticker-caret {
          display: inline-block;
          margin-left: 2px;
          color: var(--canary);
          animation: caret-blink 0.6s steps(2) infinite;
          font-family: var(--f-display);
        }
        .c-canary .ticker-caret { color: var(--crimson); }
        .c-ink .ticker-caret { color: var(--canary); }
        @keyframes caret-blink {
          to { opacity: 0; }
        }
      `}</style>
    </span>
  );
}

window.MenuOverlay = MenuOverlay;
window.MENU_ITEMS = MENU_ITEMS;
