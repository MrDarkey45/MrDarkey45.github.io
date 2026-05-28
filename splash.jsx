/* global React */
const { useEffect, useState } = React;

function Splash({ onDone, speed = 1 }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400 / speed);
    const t2 = setTimeout(() => setPhase(2), 1100 / speed);
    const t3 = setTimeout(() => setPhase(3), 1900 / speed);
    const t4 = setTimeout(() => onDone && onDone(), 2700 / speed);
    return () => [t1,t2,t3,t4].forEach(clearTimeout);
  }, [speed, onDone]);

  return (
    <div className="splash-root" data-phase={phase}>
      {/* Black slam panel */}
      <div className="splash-panel splash-black"></div>
      {/* Yellow slash */}
      <div className="splash-panel splash-yellow"></div>
      {/* Red slash */}
      <div className="splash-panel splash-red"></div>

      {/* Halftone burst */}
      <div className="splash-burst halftone-red"></div>

      {/* Logo lockup — ORIGINAL: ransom-note "MRD" stamped */}
      <div className="splash-logo">
        <div className="logo-row">
          <span className="logo-letter l-1">M</span>
          <span className="logo-letter l-2">R</span>
          <span className="logo-letter l-3">D</span>
          <span className="logo-letter l-4">.</span>
        </div>
        <div className="logo-sub">
          <span className="mono">// portfolio_v07 //</span>
        </div>
      </div>

      {/* Stamps */}
      <div className="splash-stamp s-1">BUILT.BY.ME</div>
      <div className="splash-stamp s-2">VOL.&nbsp;001</div>
      <div className="splash-stamp s-3">AI · CODE · GAMES</div>

      {/* Skip */}
      <button className="splash-skip mono" onClick={() => onDone && onDone()}>SKIP &gt;&gt;</button>

      <style>{`
        .splash-root {
          position: fixed; inset: 0; z-index: 9999;
          overflow: hidden;
          pointer-events: auto;
          background: var(--bone);
        }
        .splash-panel {
          position: absolute; inset: 0;
          transition: transform calc(.5s / ${speed}) cubic-bezier(.77,0,.18,1);
        }
        .splash-black {
          background: var(--ink);
          transform: translateY(101%);
          clip-path: polygon(0 0, 100% 0, 100% 92%, 0 100%);
        }
        .splash-yellow {
          background: var(--canary);
          transform: translateX(-101%) skewX(-12deg);
          width: 70%;
        }
        .splash-red {
          background: var(--crimson);
          transform: translateX(101%) skewX(-12deg);
          left: auto; right: -10%; width: 60%;
          clip-path: polygon(15% 0, 100% 0, 100% 100%, 0 100%);
        }
        .splash-root[data-phase="1"] .splash-black { transform: translateY(0); }
        .splash-root[data-phase="1"] .splash-yellow { transform: translateX(-30%) skewX(-12deg); }
        .splash-root[data-phase="2"] .splash-black { transform: translateY(0); }
        .splash-root[data-phase="2"] .splash-yellow { transform: translateX(-30%) skewX(-12deg); }
        .splash-root[data-phase="2"] .splash-red { transform: translateX(0) skewX(-12deg); }
        .splash-root[data-phase="3"] .splash-black,
        .splash-root[data-phase="3"] .splash-yellow,
        .splash-root[data-phase="3"] .splash-red {
          transform: translateY(-110%);
        }

        .splash-burst {
          position: absolute;
          width: 140vmax; height: 140vmax;
          left: 50%; top: 50%;
          transform: translate(-50%, -50%) scale(0);
          border-radius: 50%;
          opacity: 0;
          mix-blend-mode: multiply;
          transition: transform calc(.6s / ${speed}) cubic-bezier(.2,.7,.3,1),
                      opacity calc(.4s / ${speed}) ease;
        }
        .splash-root[data-phase="2"] .splash-burst {
          transform: translate(-50%, -50%) scale(1);
          opacity: 0.35;
        }

        .splash-logo {
          position: absolute;
          left: 50%; top: 50%;
          transform: translate(-50%, -50%);
          z-index: 5;
          text-align: center;
          opacity: 0;
          transition: opacity calc(.3s / ${speed}) ease;
        }
        .splash-root[data-phase="2"] .splash-logo,
        .splash-root[data-phase="3"] .splash-logo { opacity: 1; }
        .logo-row {
          display: flex; gap: 6px; align-items: baseline; justify-content: center;
        }
        .logo-letter {
          font-family: var(--f-display);
          font-size: clamp(80px, 18vw, 280px);
          line-height: 0.82;
          color: var(--bone);
          background: var(--ink);
          padding: 0 18px;
          transform: translateY(20px) rotate(-3deg);
          opacity: 0;
          transition: transform calc(.4s / ${speed}) cubic-bezier(.2,1.2,.3,1),
                      opacity calc(.2s / ${speed}) ease;
        }
        .splash-root[data-phase="2"] .logo-letter,
        .splash-root[data-phase="3"] .logo-letter {
          transform: translateY(0) rotate(-3deg);
          opacity: 1;
        }
        .logo-letter.l-1 { background: var(--ink); color: var(--bone); transform-origin: bottom left; }
        .logo-letter.l-2 { background: var(--crimson); color: var(--bone); transition-delay: calc(.05s / ${speed}); transform: rotate(2deg); }
        .splash-root[data-phase="2"] .logo-letter.l-2 { transform: rotate(2deg) translateY(0); }
        .logo-letter.l-3 { background: var(--canary); color: var(--ink); transition-delay: calc(.1s / ${speed}); transform: rotate(-4deg); }
        .splash-root[data-phase="2"] .logo-letter.l-3 { transform: rotate(-4deg) translateY(0); }
        .logo-letter.l-4 { background: var(--ink); color: var(--crimson); padding: 0 10px; transition-delay: calc(.15s / ${speed}); }
        .logo-sub {
          margin-top: 12px;
          color: var(--bone);
          font-size: 14px;
          letter-spacing: 0.3em;
        }

        .splash-stamp {
          position: absolute;
          font-family: var(--f-impact);
          font-size: 14px;
          letter-spacing: 0.1em;
          border: 3px solid currentColor;
          padding: 6px 14px;
          color: var(--bone);
          opacity: 0;
          z-index: 6;
          transition: opacity calc(.2s / ${speed}) ease,
                      transform calc(.3s / ${speed}) cubic-bezier(.2,1.5,.3,1);
        }
        .splash-root[data-phase="2"] .splash-stamp,
        .splash-root[data-phase="3"] .splash-stamp { opacity: 1; }
        .splash-stamp.s-1 { top: 12%; left: 8%; transform: rotate(-8deg) translateY(20px); color: var(--canary); }
        .splash-root[data-phase="2"] .splash-stamp.s-1 { transform: rotate(-8deg) translateY(0); }
        .splash-stamp.s-2 { bottom: 14%; right: 10%; transform: rotate(6deg) translateY(20px); color: var(--crimson); }
        .splash-root[data-phase="2"] .splash-stamp.s-2 { transform: rotate(6deg) translateY(0); }
        .splash-stamp.s-3 { top: 18%; right: 12%; transform: rotate(-4deg) translateY(20px); color: var(--bone); transition-delay: calc(.1s / ${speed}); }
        .splash-root[data-phase="2"] .splash-stamp.s-3 { transform: rotate(-4deg) translateY(0); }

        .splash-skip {
          position: absolute;
          bottom: 24px; right: 24px;
          color: var(--bone);
          font-size: 12px;
          letter-spacing: 0.2em;
          z-index: 10;
          background: rgba(0,0,0,.3);
          padding: 8px 14px;
          border: 1px solid rgba(255,255,255,.2);
        }
        .splash-skip:hover { background: var(--crimson); }
      `}</style>
    </div>
  );
}

window.Splash = Splash;
