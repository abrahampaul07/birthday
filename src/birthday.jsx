import React, { useState, useEffect, useRef, useCallback } from "react";

// ── Personalize here ────────────────────────────────────────────────
const NAME = "Aanya";
const PASSCODE = "0101"; // 4 digits — e.g. their birth month/day, MMDD
const HINT = "hint: their birthday, MMDD";
const MESSAGE =
  "Another trip around the sun for someone who makes every year brighter. Hope today is filled with cake, chaos, and everyone you love.";
// ─────────────────────────────────────────────────────────────────────

const KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "back"];

export default function BirthdayLockReveal() {
  const [entered, setEntered] = useState([]);
  const [shake, setShake] = useState(false);
  const [stage, setStage] = useState("lock"); // lock -> unlocking -> reveal
  const [confetti, setConfetti] = useState([]);
  const timeoutRef = useRef(null);

  const submitDigit = useCallback(
    (d) => {
      if (stage !== "lock") return;
      setEntered((prev) => {
        if (prev.length >= 4) return prev;
        const next = [...prev, d];
        if (next.length === 4) {
          const code = next.join("");
          clearTimeout(timeoutRef.current);
          if (code === PASSCODE) {
            timeoutRef.current = setTimeout(() => setStage("unlocking"), 300);
          } else {
            timeoutRef.current = setTimeout(() => {
              setShake(true);
              setTimeout(() => {
                setShake(false);
                setEntered([]);
              }, 480);
            }, 150);
          }
        }
        return next;
      });
    },
    [stage]
  );

  const backspace = useCallback(() => {
    if (stage !== "lock") return;
    setEntered((prev) => prev.slice(0, -1));
  }, [stage]);

  // physical keyboard support
  useEffect(() => {
    const onKey = (e) => {
      if (e.key >= "0" && e.key <= "9") submitDigit(Number(e.key));
      else if (e.key === "Backspace") backspace();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [submitDigit, backspace]);

  useEffect(() => {
    if (stage === "unlocking") {
      const t = setTimeout(() => setStage("reveal"), 1450);
      return () => clearTimeout(t);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === "reveal" && confetti.length === 0) {
      const colors = ["#F4C95D", "#FF6B8B", "#7DDBD3", "#B79CFF", "#FAF6ED"];
      setConfetti(
        Array.from({ length: 46 }).map((_, i) => ({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 5 + Math.random() * 5,
          size: 6 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          spin: Math.random() * 360,
        }))
      );
    }
  }, [stage, confetti.length]);

  const replay = () => {
    setStage("lock");
    setEntered([]);
    setConfetti([]);
  };

  const title = "Happy Birthday";

  return (
    <div className={`bd-wrap ${stage}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;900&family=Space+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');

        .bd-wrap {
          position: relative;
          width: 100%;
          min-height: 560px;
          height: 100%;
          overflow: hidden;
          background: radial-gradient(ellipse at 50% 20%, #171233 0%, #0A0E27 55%, #060714 100%);
          font-family: 'Space Grotesk', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
        }

        .stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .star {
          position: absolute;
          width: 2px;
          height: 2px;
          background: #FAF6ED;
          border-radius: 50%;
          opacity: 0.25;
          animation: twinkle 3.5s ease-in-out infinite;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.75; }
        }

        /* ---------- LOCK SCREEN ---------- */
        .lock-screen {
          position: relative;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 22px;
          padding: 40px 28px;
          transition: opacity 0.5s ease, transform 0.6s ease;
        }
        .unlocking .lock-screen, .reveal .lock-screen {
          opacity: 0;
          transform: scale(1.06);
          pointer-events: none;
        }

        .lock-svg { width: 74px; height: 74px; filter: drop-shadow(0 0 18px rgba(244,201,93,0.35)); }
        .lock-shackle {
          transform-origin: 75px 45px;
          transition: transform 0.55s cubic-bezier(.34,1.56,.64,1), opacity 0.4s ease;
        }
        .lock-body {
          transition: transform 0.5s ease 0.15s, opacity 0.5s ease 0.15s;
          transform-origin: 50px 65px;
        }
        .unlocking .lock-shackle { transform: rotate(-42deg) translate(-4px, -3px); }
        .unlocking .lock-body { transform: scale(0.85); opacity: 0; }

        .eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #B79CFF;
          opacity: 0.85;
        }
        .lock-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          color: #FAF6ED;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .dots-row {
          display: flex;
          gap: 16px;
          margin: 4px 0 6px;
        }
        .dots-row.shake { animation: shakeX 0.48s ease; }
        @keyframes shakeX {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-10px); }
          40% { transform: translateX(9px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(4px); }
        }
        .dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1.5px solid rgba(250,246,237,0.35);
          transition: all 0.25s ease;
        }
        .dot.filled {
          background: #F4C95D;
          border-color: #F4C95D;
          box-shadow: 0 0 12px rgba(244,201,93,0.7);
          animation: pop 0.28s ease;
        }
        .dots-row.shake .dot.filled { background: #FF6B8B; border-color: #FF6B8B; box-shadow: 0 0 12px rgba(255,107,139,0.7); }
        @keyframes pop {
          0% { transform: scale(0.4); }
          60% { transform: scale(1.25); }
          100% { transform: scale(1); }
        }

        .hint {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: rgba(250,246,237,0.35);
          margin-top: -8px;
        }

        .keypad {
          display: grid;
          grid-template-columns: repeat(3, 58px);
          gap: 14px;
          margin-top: 8px;
        }
        .key {
          width: 58px;
          height: 58px;
          border-radius: 50%;
          border: 1px solid rgba(250,246,237,0.14);
          background: rgba(255,255,255,0.03);
          color: #FAF6ED;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 19px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .key:hover { background: rgba(244,201,93,0.12); border-color: rgba(244,201,93,0.4); transform: translateY(-1px); }
        .key:active { transform: scale(0.92); }
        .key.empty { visibility: hidden; cursor: default; }
        .key.back { font-size: 16px; color: #FF6B8B; }

        /* ---------- IRIS TRANSITION ---------- */
        .iris {
          position: absolute;
          inset: 0;
          z-index: 5;
          background: radial-gradient(circle at 50% 46%, #FFE9B0 0%, #F4C95D 35%, #7B5FE0 75%, transparent 100%);
          clip-path: circle(0% at 50% 46%);
          pointer-events: none;
        }
        .unlocking .iris {
          animation: irisOpen 1.15s cubic-bezier(.65,0,.35,1) forwards;
        }
        .reveal .iris {
          clip-path: circle(150% at 50% 46%);
          opacity: 0;
          transition: opacity 0.6s ease 0.15s;
        }
        @keyframes irisOpen {
          0% { clip-path: circle(0% at 50% 46%); }
          100% { clip-path: circle(150% at 50% 46%); }
        }

        /* ---------- REVEAL SCREEN ---------- */
        .reveal-screen {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 32px;
          opacity: 0;
        }
        .reveal .reveal-screen { opacity: 1; }

        .glow-a, .glow-b {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
        }
        .glow-a { width: 320px; height: 320px; background: rgba(244,201,93,0.28); top: -60px; left: -60px; animation: glowPulse 6s ease-in-out infinite; }
        .glow-b { width: 280px; height: 280px; background: rgba(183,156,255,0.28); bottom: -60px; right: -60px; animation: glowPulse 7s ease-in-out infinite 1.2s; }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.15); }
        }

        .reveal-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #7DDBD3;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.3s forwards;
        }

        .title-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 10px;
        }
        .title-row .letter {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(30px, 6.5vw, 54px);
          color: #FAF6ED;
          opacity: 0;
          transform: translateY(24px);
          display: inline-block;
          animation: fadeUp 0.6s cubic-bezier(.2,.8,.2,1) forwards;
          text-shadow: 0 0 28px rgba(244,201,93,0.25);
        }

        .name {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-weight: 700;
          font-size: clamp(26px, 5vw, 40px);
          background: linear-gradient(90deg, #F4C95D, #FF9E7D, #F4C95D);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-top: 4px;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.05s forwards;
        }

        .message {
          max-width: 420px;
          margin-top: 18px;
          font-size: 15px;
          line-height: 1.6;
          color: rgba(250,246,237,0.75);
          opacity: 0;
          animation: fadeUp 0.7s ease 1.3s forwards;
        }

        .signoff {
          margin-top: 22px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          color: rgba(244,201,93,0.7);
          opacity: 0;
          animation: fadeUp 0.7s ease 1.55s forwards;
        }

        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .replay {
          margin-top: 26px;
          background: transparent;
          border: 1px solid rgba(250,246,237,0.2);
          color: rgba(250,246,237,0.6);
          font-family: 'Space Grotesk', sans-serif;
          font-size: 12px;
          padding: 8px 16px;
          border-radius: 999px;
          cursor: pointer;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.75s forwards;
          transition: all 0.2s ease;
        }
        .replay:hover { border-color: rgba(244,201,93,0.5); color: #F4C95D; }

        .confetti-piece {
          position: absolute;
          top: -10%;
          border-radius: 2px;
          animation-name: confettiFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          z-index: 1;
        }
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
          100% { transform: translateY(620px) rotate(540deg); opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .star, .glow-a, .glow-b, .confetti-piece { animation: none !important; }
          .title-row .letter, .name, .message, .signoff, .replay { animation-duration: 0.01s !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      <div className="stars">
        {Array.from({ length: 28 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3.5}s`,
            }}
          />
        ))}
      </div>

      <div className="lock-screen">
        <div className="eyebrow">A little secret</div>
        <svg className="lock-svg" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="lockGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F4C95D" />
              <stop offset="100%" stopColor="#FF9E7D" />
            </linearGradient>
          </defs>
          <path
            className="lock-shackle"
            d="M35 45 V32 a15 15 0 0 1 30 0 V45"
            fill="none"
            stroke="url(#lockGrad)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect className="lock-body" x="25" y="45" width="50" height="38" rx="9" fill="url(#lockGrad)" />
          <rect x="47" y="61" width="6" height="12" rx="3" fill="#0A0E27" />
        </svg>

        <div className="lock-title">Enter the passcode</div>

        <div className={`dots-row ${shake ? "shake" : ""}`}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`dot ${entered.length > i ? "filled" : ""}`} />
          ))}
        </div>

        {HINT && <div className="hint">{HINT}</div>}

        <div className="keypad">
          {KEYS.map((k, i) =>
            k === "" ? (
              <div key={i} className="key empty" />
            ) : k === "back" ? (
              <button key={i} className="key back" onClick={backspace} aria-label="Backspace">
                ⌫
              </button>
            ) : (
              <button key={i} className="key" onClick={() => submitDigit(k)} aria-label={`${k}`}>
                {k}
              </button>
            )
          )}
        </div>
      </div>

      <div className="iris" />

      <div className="reveal-screen">
        <div className="glow-a" />
        <div className="glow-b" />

        {confetti.map((c) => (
          <div
            key={c.id}
            className="confetti-piece"
            style={{
              left: `${c.left}%`,
              width: c.size,
              height: c.size * 0.5,
              background: c.color,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
              transform: `rotate(${c.spin}deg)`,
            }}
          />
        ))}

        <div className="reveal-eyebrow">Unlocked, just for you</div>
        <div className="title-row">
          {title.split("").map((ch, i) => (
            <span
              key={i}
              className="letter"
              style={{ animationDelay: `${0.5 + i * 0.035}s`, marginRight: ch === " " ? "0.28em" : "0.01em" }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </div>
        <div className="name">{NAME}</div>
        <p className="message">{MESSAGE}</p>
        <div className="signoff">✦ made with love, just for you ✦</div>
        <button className="replay" onClick={replay}>
          watch again
        </button>
      </div>
    </div>
  );
}
