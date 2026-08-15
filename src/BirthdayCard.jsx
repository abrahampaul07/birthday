import { useEffect, useMemo, useRef, useState } from "react";
import img1 from "./assets/compressed-img1.jpg";
import img2 from "./assets/compressed-img2.jpg";
import img3 from "./assets/compressed-img3.jpg";
import img4 from "./assets/compressed-img4.jpg";
import img5 from "./assets/compressed-img5.jpg";
import img6 from "./assets/compressed-img6.jpg";
import img7 from "./assets/compressed-img7.jpg";
import img8 from "./assets/compressed-img8.jpg";
import img9 from "./assets/compressed-img9.jpg";
import img10 from "./assets/compressed-img10.jpg";
import img11 from "./assets/compressed-img11.jpg";
import {
  PartyPopper,
  Sparkles,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Heart,
  Gift,
  Music2,
  Star,
  Crown,
} from "lucide-react";

const COLORS = [
  "#ff4f9a",
  "#9d6cff",
  "#00e5c3",
  "#ffd166",
  "#55c7ff",
  "#ff6b6b",
  "#ffffff",
];

const BALLOON_COLORS = [
  "#ff4f9a",
  "#9d6cff",
  "#00e5c3",
  "#ffd166",
  "#55c7ff",
  "#ff6b6b",
];

const WORD = "Happy Birthday!";

const PHOTOS = [
  {
    src: img1,
    // caption: "Beautiful memories ✨",
  },
  {
    src: img2,
    // caption: "Keep shining 💖",
  },
  {
    src: img3,
    // caption: "Lovely",
  },
  {
    src: img4,
    // caption: "Smile always 🥳",
  },
  {
    src: img5,
    // caption: "Best days ahead 🌟",
  },
  {
    src: img6,
    // caption: "Best days ahead 🌟",
  },
  {
    src: img7,
    // caption: "Best days ahead 🌟",
  },
  {
    src: img8,
    // caption: "Best days ahead 🌟",
  },
  {
    src: img9,
    // caption: "Best days ahead 🌟",
  },
  {
    src: img10,
    // caption: "Best days ahead 🌟",
  },
  {
    src: img11,
    // caption: "Best days ahead 🌟",
  },
];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/* =========================
   CONFETTI
========================= */

function ConfettiPiece({ seed }) {
  const cfg = useMemo(() => {
    const streamer = Math.random() > 0.72;

    return {
      left: rand(0, 100),
      delay: rand(0, 0.45),
      duration: rand(2.2, 4.5),
      size: streamer ? rand(15, 30) : rand(6, 13),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      rotate: rand(0, 360),
      drift: rand(-180, 180),
      streamer,
    };
  }, [seed]);

  return (
    <span
      style={{
        position: "absolute",
        top: "-5%",
        left: `${cfg.left}%`,
        width: cfg.streamer ? 4 : cfg.size,
        height: cfg.streamer ? cfg.size : cfg.size * 0.65,
        background: cfg.color,
        borderRadius: 5,
        opacity: 0,
        boxShadow: `0 0 8px ${cfg.color}`,
        animation: `confettiFall ${cfg.duration}s cubic-bezier(.25,.46,.45,.94) ${cfg.delay}s forwards`,
        "--drift": `${cfg.drift}px`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    />
  );
}

/* =========================
   SPARKLE
========================= */

function Sparkle({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(3, 97),
      top: rand(4, 88),
      delay: rand(0, 2),
      duration: rand(1.2, 2.8),
      size: rand(8, 22),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      style={{
        position: "absolute",
        left: `${cfg.left}%`,
        top: `${cfg.top}%`,
        color: cfg.color,
        opacity: 0,
        animation: `sparkle ${cfg.duration}s ease-in-out ${cfg.delay}s infinite`,
        pointerEvents: "none",
        filter: `drop-shadow(0 0 12px ${cfg.color})`,
        zIndex: 8,
      }}
    >
      <Sparkles size={cfg.size} />
    </span>
  );
}

/* =========================
   FLOATING STAR
========================= */

function FloatingStar({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(2, 98),
      top: rand(2, 95),
      size: rand(8, 22),
      delay: rand(0, 3),
      duration: rand(2, 5),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      style={{
        position: "absolute",
        left: `${cfg.left}%`,
        top: `${cfg.top}%`,
        color: cfg.color,
        opacity: 0,
        animation: `starFloat ${cfg.duration}s ease-in-out ${cfg.delay}s infinite`,
        pointerEvents: "none",
        filter: `drop-shadow(0 0 10px ${cfg.color})`,
        zIndex: 2,
      }}
    >
      <Star size={cfg.size} fill="currentColor" />
    </span>
  );
}

/* =========================
   HEART
========================= */

function HeartParticle({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(5, 95),
      delay: rand(0, 1.4),
      duration: rand(2.5, 4.2),
      size: rand(13, 25),
      drift: rand(-130, 130),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      style={{
        position: "absolute",
        bottom: "-30px",
        left: `${cfg.left}%`,
        color: cfg.color,
        opacity: 0,
        animation: `heartFloat ${cfg.duration}s ease-out ${cfg.delay}s forwards`,
        "--drift": `${cfg.drift}px`,
        pointerEvents: "none",
        filter: `drop-shadow(0 0 10px ${cfg.color})`,
        zIndex: 15,
      }}
    >
      <Heart size={cfg.size} fill="currentColor" />
    </span>
  );
}

/* =========================
   MAGIC DUST
========================= */

function MagicParticle({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(5, 95),
      bottom: rand(5, 30),
      size: rand(3, 8),
      delay: rand(0, 2),
      duration: rand(2.5, 5),
      drift: rand(-100, 100),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      style={{
        position: "absolute",
        left: `${cfg.left}%`,
        bottom: `${cfg.bottom}%`,
        width: cfg.size,
        height: cfg.size,
        borderRadius: "50%",
        background: cfg.color,
        boxShadow: `0 0 15px ${cfg.color}`,
        opacity: 0,
        "--drift": `${cfg.drift}px`,
        animation: `magicDust ${cfg.duration}s ease-out ${cfg.delay}s infinite`,
        pointerEvents: "none",
        zIndex: 3,
      }}
    />
  );
}

/* =========================
   BALLOON
========================= */

function Balloon({ seed, celebration }) {
  const cfg = useMemo(
    () => ({
      left: rand(1, 94),
      size: rand(42, 82),
      duration: rand(12, 21),
      delay: rand(-18, 0),
      color: BALLOON_COLORS[Math.floor(rand(0, BALLOON_COLORS.length))],
      sway: rand(18, 38),
    }),
    [seed]
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: -180,
        left: `${cfg.left}%`,
        width: cfg.size,
        height: cfg.size * 1.3,
        zIndex: 4,
        animation: celebration
          ? `balloonCelebrate 2s ease-out forwards`
          : `balloonFloat ${cfg.duration}s linear ${cfg.delay}s infinite`,
        "--sway": `${cfg.sway}px`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50% 50% 50% 50% / 58% 58% 42% 42%",
          background: `
            radial-gradient(
              circle at 28% 22%,
              rgba(255,255,255,.8),
              transparent 18%
            ),
            radial-gradient(
              circle at 70% 75%,
              rgba(0,0,0,.18),
              transparent 40%
            ),
            ${cfg.color}
          `,
          boxShadow: `
            inset -12px -15px 22px rgba(0,0,0,.2),
            inset 8px 8px 14px rgba(255,255,255,.3),
            0 15px 35px rgba(0,0,0,.22),
            0 0 20px ${cfg.color}
          `,
          animation: "balloonPulse 3s ease-in-out infinite",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -55,
          width: 1,
          height: 55,
          background:
            "linear-gradient(to bottom, rgba(255,255,255,.5), transparent)",
        }}
      />
    </div>
  );
}

/* =========================
   FIREWORK
========================= */

function Firework({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(10, 90),
      top: rand(8, 55),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      delay: rand(0, 0.8),
    }),
    [seed]
  );

  return (
    <div
      style={{
        position: "absolute",
        left: `${cfg.left}%`,
        top: `${cfg.top}%`,
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: cfg.color,
        boxShadow: `0 0 25px ${cfg.color}`,
        animation: `firework 1.4s ease-out ${cfg.delay}s forwards`,
        zIndex: 25,
        pointerEvents: "none",
      }}
    >
      {Array.from({ length: 16 }).map((_, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 3,
            height: 75,
            transformOrigin: "50% 0",
            transform: `rotate(${i * 22.5}deg)`,
            background: `linear-gradient(${cfg.color}, transparent)`,
            borderRadius: 99,
          }}
        />
      ))}
    </div>
  );
}

/* =========================
   MAIN COMPONENT
========================= */

export default function BirthdayCard() {
  const [popped, setPopped] = useState(false);
  const [round, setRound] = useState(0);
  const [flash, setFlash] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [showFireworks, setShowFireworks] = useState(false);

  const flashTimeout = useRef(null);

  /* AUTOPLAY */

  useEffect(() => {
    if (!popped || !autoPlay) return;

    const timer = setInterval(() => {
      setCarouselIndex(
        (current) => (current + 1) % PHOTOS.length
      );
    }, 3200);

    return () => clearInterval(timer);
  }, [popped, autoPlay]);

  /* CLEANUP */

  useEffect(() => {
    return () => {
      clearTimeout(flashTimeout.current);
    };
  }, []);

  /* CAROUSEL */

  function moveCarousel(direction) {
    setCarouselIndex(
      (current) =>
        (current + direction + PHOTOS.length) %
        PHOTOS.length
    );
  }

  /* CELEBRATION */

  function celebrate() {
    setPopped(false);
    setShowFireworks(false);

    clearTimeout(flashTimeout.current);

    requestAnimationFrame(() => {
      setRound((r) => r + 1);

      setTimeout(() => {
        setCarouselIndex(0);
        setPopped(true);
        setFlash(true);
        setShowFireworks(true);

        flashTimeout.current = setTimeout(() => {
          setFlash(false);
        }, 650);

        setTimeout(() => {
          setShowFireworks(false);
        }, 2500);
      }, 100);
    });
  }

  /* 3D MOUSE EFFECT */

  function handleTilt(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (py - 0.5) * -6,
      y: (px - 0.5) * 6,
    });
  }

  return (
    <div className="birthday-root">

      <style>{`

        * {
          box-sizing: border-box;
        }

        /* ==========================
           BACKGROUND
        ========================== */

        @keyframes bgShift {
          0%,100% {
            background-position: 0% 50%;
          }

          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes aurora {
          0%,100% {
            transform: translate(-10%, -5%) scale(1);
          }

          50% {
            transform: translate(10%, 5%) scale(1.15);
          }
        }

        /* ==========================
           CONFETTI
        ========================== */

        @keyframes confettiFall {
          0% {
            opacity: 1;
            transform:
              translateY(0)
              translateX(0)
              rotate(0);
          }

          100% {
            opacity: 0;
            transform:
              translateY(800px)
              translateX(var(--drift))
              rotate(1080deg);
          }
        }

        /* ==========================
           BALLOONS
        ========================== */

        @keyframes balloonFloat {
          0% {
            transform:
              translateY(0)
              translateX(0)
              rotate(-3deg);
          }

          25% {
            transform:
              translateY(-160px)
              translateX(var(--sway))
              rotate(4deg);
          }

          50% {
            transform:
              translateY(-330px)
              translateX(calc(var(--sway) * -1))
              rotate(-4deg);
          }

          75% {
            transform:
              translateY(-510px)
              translateX(var(--sway))
              rotate(3deg);
          }

          100% {
            transform:
              translateY(-780px)
              translateX(0)
              rotate(-3deg);
          }
        }

        @keyframes balloonPulse {
          0%,100% {
            transform: scale(1);
          }

          50% {
            transform: scale(1.04);
          }
        }

        @keyframes balloonCelebrate {
          0% {
            transform: translateY(0) scale(1);
          }

          35% {
            transform: translateY(-150px) scale(1.15);
          }

          100% {
            transform: translateY(-900px) scale(.25);
            opacity: 0;
          }
        }

        /* ==========================
           SPARKLES
        ========================== */

        @keyframes sparkle {
          0%,100% {
            opacity: 0;
            transform: scale(.2) rotate(0);
          }

          45% {
            opacity: 1;
            transform: scale(1.35) rotate(25deg);
          }

          75% {
            opacity: .3;
            transform: scale(.7) rotate(50deg);
          }
        }

        @keyframes starFloat {
          0%,100% {
            opacity: 0;
            transform:
              translateY(15px)
              scale(.4)
              rotate(0);
          }

          50% {
            opacity: 1;
            transform:
              translateY(-15px)
              scale(1.1)
              rotate(180deg);
          }
        }

        /* ==========================
           MAGIC DUST
        ========================== */

        @keyframes magicDust {
          0% {
            opacity: 0;
            transform:
              translateY(0)
              translateX(0)
              scale(.2);
          }

          20% {
            opacity: 1;
          }

          100% {
            opacity: 0;
            transform:
              translateY(-300px)
              translateX(var(--drift))
              scale(1.5);
          }
        }

        /* ==========================
           HEARTS
        ========================== */

        @keyframes heartFloat {
          0% {
            opacity: 0;
            transform:
              translateY(0)
              translateX(0)
              scale(.4)
              rotate(-15deg);
          }

          15% {
            opacity: 1;
          }

          100% {
            opacity: 0;
            transform:
              translateY(-520px)
              translateX(var(--drift))
              scale(1.2)
              rotate(20deg);
          }
        }

        /* ==========================
           INTRO
        ========================== */

        @keyframes revealUp {
          from {
            opacity: 0;
            transform:
              translateY(40px)
              scale(.9);
          }

          to {
            opacity: 1;
            transform:
              translateY(0)
              scale(1);
          }
        }

        /* ==========================
           LETTER BY LETTER
        ========================== */

        @keyframes birthdayLetterPop {

          0% {
            opacity: 0;

            transform:
              translateY(90px)
              scale(.1)
              rotateX(90deg)
              rotateZ(-25deg);

            filter: blur(14px);
          }

          40% {
            opacity: 1;

            transform:
              translateY(-25px)
              scale(1.25)
              rotateX(-15deg)
              rotateZ(8deg);

            filter: blur(0);
          }

          65% {
            transform:
              translateY(8px)
              scale(.92)
              rotateZ(-3deg);
          }

          82% {
            transform:
              translateY(-4px)
              scale(1.04);
          }

          100% {
            opacity: 1;

            transform:
              translateY(0)
              scale(1)
              rotateX(0)
              rotateZ(0);

            filter: blur(0);
          }
        }

        @keyframes letterGlow {

          0% {
            text-shadow:
              0 0 0 transparent;
          }

          45% {
            text-shadow:
              0 0 15px #fff,
              0 0 30px #ff4f9a,
              0 0 55px #9d6cff;
          }

          100% {
            text-shadow:
              0 0 8px rgba(255,255,255,.3);
          }
        }

        @keyframes titleShine {

          0% {
            background-position: 0% 50%;
          }

          100% {
            background-position: 300% 50%;
          }
        }

        /* ==========================
           GLOW
        ========================== */

        @keyframes glowPulse {

          0%,100% {
            filter:
              drop-shadow(
                0 0 8px
                rgba(255,209,102,.3)
              );
          }

          50% {
            filter:
              drop-shadow(
                0 0 35px
                rgba(255,209,102,1)
              )
              drop-shadow(
                0 0 70px
                rgba(255,79,154,.5)
              );
          }
        }

        /* ==========================
           RINGS
        ========================== */

        @keyframes ringPulse {

          0% {
            transform: scale(.8);
            opacity: .8;
          }

          100% {
            transform: scale(1.7);
            opacity: 0;
          }
        }

        /* ==========================
           FIREWORK
        ========================== */

        @keyframes firework {

          0% {
            opacity: 1;
            transform: scale(.1);
          }

          45% {
            opacity: 1;
            transform: scale(1);
          }

          100% {
            opacity: 0;
            transform: scale(3);
          }
        }

        /* ==========================
           ROOT
        ========================== */

        .birthday-root {

          position: relative;

          min-height: 760px;

          width: 100%;

          overflow: hidden;

          border-radius: 32px;

          padding:
            70px
            22px
            55px;

          display: flex;

          justify-content: center;

          align-items: center;

          text-align: center;

          font-family:
            Nunito,
            Inter,
            system-ui,
            sans-serif;

          background:

            radial-gradient(
              circle at 15% 15%,
              rgba(255,79,154,.25),
              transparent 25%
            ),

            radial-gradient(
              circle at 85% 20%,
              rgba(0,229,195,.2),
              transparent 25%
            ),

            radial-gradient(
              circle at 50% 100%,
              rgba(157,108,255,.25),
              transparent 35%
            ),

            linear-gradient(
              135deg,
              #160b32,
              #090414,
              #251044,
              #0d0524
            );

          background-size: 180% 180%;

          animation:
            bgShift 16s ease infinite;

          isolation: isolate;
        }

        .birthday-root::before {

          content: "";

          position: absolute;

          width: 700px;
          height: 700px;

          left: 50%;
          top: 50%;

          transform:
            translate(-50%,-50%);

          background:
            conic-gradient(
              from 0deg,
              rgba(255,79,154,.2),
              rgba(157,108,255,.2),
              rgba(0,229,195,.15),
              rgba(255,209,102,.2),
              rgba(255,79,154,.2)
            );

          filter: blur(90px);

          border-radius: 50%;

          animation:
            aurora 12s ease-in-out infinite;

          opacity: .7;

          pointer-events: none;
        }

        .birthday-root::after {

          content: "";

          position: absolute;

          inset: 0;

          background:
            radial-gradient(
              circle at center,
              transparent 20%,
              rgba(0,0,0,.4) 100%
            );

          pointer-events: none;
        }

        /* ==========================
           CONTENT
        ========================== */

        .bday-content {

          position: relative;

          z-index: 30;

          width:
            min(100%, 1000px);

          display: flex;

          flex-direction: column;

          align-items: center;

          gap: 18px;
        }

        /* ==========================
           BADGE
        ========================== */

        .bday-badge {

          display: inline-flex;

          align-items: center;

          gap: 8px;

          padding:
            9px 17px;

          color: #fff0b8;

          border:
            1px solid
            rgba(255,255,255,.2);

          border-radius: 999px;

          background:
            rgba(255,255,255,.08);

          backdrop-filter:
            blur(16px);

          box-shadow:
            0 15px 40px
            rgba(0,0,0,.25);

          font-size: 12px;

          font-weight: 900;

          letter-spacing: .1em;

          text-transform: uppercase;

          animation:
            revealUp .8s ease both;
        }

        /* ==========================
           ORB
        ========================== */

        .bday-main-orb {

          position: relative;

          width: 130px;
          height: 130px;

          display: grid;

          place-items: center;

          border-radius: 50%;

          background:
            radial-gradient(
              circle at 30% 20%,
              rgba(255,255,255,.4),
              rgba(255,255,255,.08) 45%,
              rgba(255,255,255,.02)
            );

          border:
            1px solid
            rgba(255,255,255,.3);

          box-shadow:
            0 0 0 1px
            rgba(255,209,102,.18),

            0 25px 80px
            rgba(0,0,0,.4),

            inset 0 0 35px
            rgba(255,255,255,.08);

          animation:
            revealUp .9s .1s both;

          z-index: 5;
        }

        .bday-main-orb::before,
        .bday-main-orb::after {

          content: "";

          position: absolute;

          inset: -12px;

          border:
            2px solid
            rgba(255,209,102,.3);

          border-radius: 50%;

          animation:
            ringPulse 2.4s ease-out infinite;
        }

        .bday-main-orb::after {
          animation-delay: 1.2s;
        }

        /* ==========================
           TITLE
        ========================== */

        .bday-title {

          margin: 0;

          max-width: 950px;

          font-size:
            clamp(
              44px,
              9vw,
              92px
            );

          line-height: .96;

          font-weight: 950;

          letter-spacing: -.055em;

          background:
            linear-gradient(
              90deg,
              #ffd166,
              #ff4f9a,
              #b58cff,
              #00e5c3,
              #55c7ff,
              #ffd166
            );

          background-size:
            300% 300%;

          -webkit-background-clip:
            text;

          background-clip:
            text;

          color: transparent;

          animation:
            titleShine 4s linear infinite,
            glowPulse 2.5s ease-in-out infinite;
        }

        /* IMPORTANT:
           This is what makes every letter
           appear separately.
        */

        .birthday-letter-title {

          display: flex;

          justify-content: center;

          align-items: center;

          flex-wrap: wrap;

          gap: .02em;

          perspective:
            1200px;
        }

        .birthday-letter {

          display: inline-block;

          opacity: 0;

          background:
            linear-gradient(
              120deg,
              #ffd166,
              #ff4f9a,
              #9d6cff,
              #6ee7d6,
              #55c7ff,
              #ffd166
            );

          background-size:
            300% 300%;

          -webkit-background-clip:
            text;

          background-clip:
            text;

          -webkit-text-fill-color:
            transparent;

          animation:
            birthdayLetterPop
              .75s
              cubic-bezier(.34,1.56,.64,1)
              forwards,

            letterGlow
              1.2s
              ease-out
              forwards,

            titleShine
              4s
              linear
              infinite;
        }

        /* ==========================
           COPY
        ========================== */

        .bday-copy {

          margin: 0;

          max-width: 680px;

          color: #f2eaff;

          font-size:
            clamp(
              14px,
              2.2vw,
              19px
            );

          line-height: 1.7;

          text-shadow:
            0 2px 15px
            rgba(0,0,0,.35);

          animation:
            revealUp .8s .35s ease both;
        }

        /* ==========================
           BUTTONS
        ========================== */

        .bday-actions {

          display: flex;

          gap: 12px;

          flex-wrap: wrap;

          justify-content: center;

          animation:
            revealUp .8s .5s ease both;
        }

        .bday-btn {

          position: relative;

          overflow: hidden;

          border: 0;

          border-radius: 999px;

          padding:
            14px 24px;

          cursor: pointer;

          display: inline-flex;

          align-items: center;

          gap: 9px;

          font-weight: 900;

          transition:
            transform .3s ease,
            box-shadow .3s ease;
        }

        .bday-btn:hover {

          transform:
            translateY(-5px)
            scale(1.04);
        }

        .bday-btn:active {

          transform:
            scale(.94);
        }

        .bday-primary {

          color: #25112f;

          background:
            linear-gradient(
              100deg,
              #ffd166,
              #ff8fb3,
              #9d8cff,
              #6ee7d6
            );

          background-size:
            250% auto;

          box-shadow:
            0 15px 45px
            rgba(255,79,154,.35);

          animation:
            titleShine 4s linear infinite;
        }

        .bday-secondary {

          color: white;

          background:
            rgba(255,255,255,.09);

          border:
            1px solid
            rgba(255,255,255,.2);

          backdrop-filter:
            blur(14px);
        }

        /* ==========================
           CAROUSEL
        ========================== */

        .birthday-carousel {

          width:
            min(96vw, 900px);

          perspective:
            1600px;

          margin-top: 8px;

          animation:
            revealUp .9s .8s ease both;
        }

        .birthday-carousel-stage {

          position: relative;

          height:
            clamp(
              310px,
              43vw,
              430px
            );

          transform-style:
            preserve-3d;
        }

        .birthday-carousel-card {

          position: absolute;

          left: 50%;
          top: 50%;

          width:
            clamp(
              155px,
              24vw,
              245px
            );

          height:
            clamp(
              230px,
              35vw,
              365px
            );

          border-radius: 28px;

          overflow: hidden;

          border:
            2px solid
            rgba(255,255,255,.25);

          background:
            rgba(255,255,255,.08);

          box-shadow:
            0 35px 80px
            rgba(0,0,0,.45);

          transform-style:
            preserve-3d;

          transition:
            transform .85s
            cubic-bezier(.22,1,.36,1),

            opacity .65s ease,

            filter .65s ease;

          cursor: pointer;

          user-select: none;
        }

        .birthday-carousel-card::after {

          content: "";

          position: absolute;

          inset: 0;

          background:
            linear-gradient(
              to top,
              rgba(5,2,15,.9),
              transparent 60%
            );

          pointer-events: none;
        }

        .birthday-carousel-card img {

          width: 100%;
          height: 100%;

          object-fit: cover;

          display: block;

          transition:
            transform .8s ease;
        }

        .birthday-carousel-card:hover img {

          transform:
            scale(1.1);
        }

        .birthday-carousel-caption {

          position: absolute;

          z-index: 4;

          left: 16px;
          right: 16px;
          bottom: 17px;

          color: white;

          font-size: 14px;

          font-weight: 900;

          text-shadow:
            0 3px 15px
            rgba(0,0,0,.8);
        }

        /* ==========================
           CONTROLS
        ========================== */

        .birthday-carousel-controls {

          display: flex;

          justify-content: center;

          align-items: center;

          gap: 15px;

          margin-top: 8px;
        }

        .birthday-carousel-btn {

          width: 46px;
          height: 46px;

          border-radius: 50%;

          display: grid;

          place-items: center;

          color: white;

          background:
            rgba(255,255,255,.09);

          border:
            1px solid
            rgba(255,255,255,.25);

          cursor: pointer;

          transition:
            transform .25s ease,
            background .25s ease;
        }

        .birthday-carousel-btn:hover {

          transform:
            scale(1.15);

          background:
            rgba(255,255,255,.18);
        }

        .birthday-carousel-dots {

          display: flex;

          gap: 7px;

          align-items: center;
        }

        .birthday-carousel-dot {

          width: 8px;
          height: 8px;

          border: 0;

          border-radius: 999px;

          padding: 0;

          background:
            rgba(255,255,255,.3);

          cursor: pointer;

          transition:
            .35s ease;
        }

        .birthday-carousel-dot.active {

          width: 30px;

          background:
            linear-gradient(
              90deg,
              #ffd166,
              #ff4f9a
            );

          box-shadow:
            0 0 20px
            rgba(255,79,154,.8);
        }

        .bday-hint {

          color:
            rgba(255,255,255,.55);

          font-size: 11px;

          margin-top: 2px;
        }

        /* ==========================
           MOBILE
        ========================== */

        @media (max-width: 560px) {

          .birthday-root {

            min-height: 720px;

            padding:
              50px 10px
              40px;

            border-radius: 22px;
          }

          .bday-main-orb {

            width: 105px;
            height: 105px;
          }

          .bday-title {

            font-size:
              clamp(
                39px,
                13vw,
                60px
              );
          }

          .birthday-letter-title {

            line-height: 1.05;
          }

          .bday-copy {

            font-size: 14px;

            padding:
              0 10px;
          }

          .birthday-carousel-stage {

            height: 290px;
          }

          .birthday-carousel-card {

            width: 155px;
            height: 235px;
          }

          .birthday-carousel-btn {

            width: 40px;
            height: 40px;
          }

          .bday-btn {

            padding:
              12px 18px;

            font-size: 13px;
          }
        }

        /* ==========================
           REDUCED MOTION
        ========================== */

        @media (prefers-reduced-motion: reduce) {

          *,
          *::before,
          *::after {

            animation-duration:
              .01ms !important;

            animation-iteration-count:
              1 !important;

            transition-duration:
              .01ms !important;
          }
        }

      `}</style>

      {/* FLOATING STARS */}

      {Array.from({ length: 28 }).map((_, i) => (
        <FloatingStar
          key={`star-${i}`}
          seed={i}
        />
      ))}

      {/* MAGIC PARTICLES */}

      {Array.from({ length: 25 }).map((_, i) => (
        <MagicParticle
          key={`dust-${i}`}
          seed={i}
        />
      ))}

      {/* BALLOONS */}

      {Array.from({ length: 16 }).map((_, i) => (
        <Balloon
          key={`balloon-${i}`}
          seed={i}
          celebration={showFireworks}
        />
      ))}

      {/* CONFETTI */}

      {popped &&
        Array.from({ length: 170 }).map((_, i) => (
          <ConfettiPiece
            key={`confetti-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* SPARKLES */}

      {popped &&
        Array.from({ length: 30 }).map((_, i) => (
          <Sparkle
            key={`sparkle-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* HEARTS */}

      {popped &&
        Array.from({ length: 24 }).map((_, i) => (
          <HeartParticle
            key={`heart-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* FIREWORKS */}

      {showFireworks &&
        Array.from({ length: 12 }).map((_, i) => (
          <Firework
            key={`firework-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* FLASH */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 50,
          background:
            "radial-gradient(circle at 50% 40%, rgba(255,255,255,.95), rgba(255,209,102,.35) 25%, transparent 70%)",
          opacity: flash ? 1 : 0,
          transition: flash
            ? "opacity .04s"
            : "opacity .8s",
          pointerEvents: "none",
        }}
      />

      {/* MAIN CONTENT */}

      <main
        className="bday-content"
        onMouseMove={handleTilt}
        onMouseLeave={() =>
          setTilt({
            x: 0,
            y: 0,
          })
        }
        style={{
          transform: `
            perspective(1200px)
            rotateX(${tilt.x}deg)
            rotateY(${tilt.y}deg)
          `,
          transition:
            "transform .35s ease",
        }}
      >

        {/* BADGE */}

        <div className="bday-badge">

          <Crown size={14} />

          A LITTLE BIRTHDAY MAGIC

          <Sparkles size={14} />

        </div>

        {/* ORB */}

        <div className="bday-main-orb">

          {popped ? (
            <Gift
              size={55}
              color="#ffd166"
              strokeWidth={1.7}
              style={{
                filter:
                  "drop-shadow(0 0 20px #ffd166)",

                animation:
                  "glowPulse 1.5s infinite",
              }}
            />
          ) : (
            <div
              style={{
                fontSize: 55,
                animation:
                  "glowPulse 2s ease-in-out infinite",
              }}
            >
              🎂
            </div>
          )}

        </div>

        {/* BEFORE CELEBRATION */}

        {!popped ? (

          <>
            <h2 className="bday-title">
              Ready for a surprise?
            </h2>

            <p className="bday-copy">

              Something magical is waiting for you...

              <br />

              Press the button and let
              the celebration begin. ✨

            </p>
          </>

        ) : (

          <>
            {/* ==========================
                LETTER BY LETTER TITLE
            ========================== */}

            <h1
              className="
                bday-title
                birthday-letter-title
              "
              aria-label="Happy Birthday!"
            >

              {WORD.split("").map(
                (ch, i) => (

                  <span
                    key={`${round}-${i}`}
                    className="birthday-letter"
                    style={{
                      animationDelay:
                        `${i * 0.12}s`,
                    }}
                  >
                    {ch === " "
                      ? "\u00A0"
                      : ch}
                  </span>

                )
              )}

            </h1>

            {/* MESSAGE */}

            <p
              className="bday-copy"
              style={{
                opacity: 0,

                animation:
                  `revealUp .8s ease ${
                    .9 +
                    WORD.length * .12
                  }s forwards`,
              }}
            >

              Another year of you,
              and the world is a little
              brighter because you're in it. 💖

              <br />

              May your day be filled with
              laughter, love, surprises
              and unforgettable memories. ✨

            </p>

            {/* CAROUSEL */}

            <div className="birthday-carousel">

              <div className="birthday-carousel-stage">

                {PHOTOS.map(
                  (photo, index) => {

                    let offset =
                      (index -
                        carouselIndex +
                        PHOTOS.length) %
                      PHOTOS.length;

                    if (
                      offset >
                      PHOTOS.length / 2
                    ) {
                      offset -=
                        PHOTOS.length;
                    }

                    const abs =
                      Math.abs(offset);

                    const visible =
                      abs <= 2;

                    const x =
                      offset * 195;

                    const rotateY =
                      offset * -34;

                    const z =
                      abs === 0
                        ? 130
                        : abs === 1
                        ? 20
                        : -20;

                    const scale =
                      abs === 0
                        ? 1.05
                        : abs === 1
                        ? .82
                        : .67;

                    return (
                      <div
                        key={photo.src}
                        className="birthday-carousel-card"
                        role="button"
                        tabIndex={0}
                        onClick={() =>
                          setCarouselIndex(index)
                        }
                        onKeyDown={(e) => {

                          if (
                            e.key === "Enter" ||
                            e.key === " "
                          ) {
                            setCarouselIndex(index);
                          }

                        }}
                        style={{

                          transform: `
                            translate(-50%,-50%)
                            translateX(${x}px)
                            translateZ(${z}px)
                            rotateY(${rotateY}deg)
                            scale(${scale})
                          `,

                          zIndex:
                            30 - abs,

                          opacity:
                            visible
                              ? abs === 0
                                ? 1
                                : .58
                              : 0,

                          filter:
                            abs === 0
                              ? "none"
                              : "brightness(.55) saturate(.75)",

                          pointerEvents:
                            visible
                              ? "auto"
                              : "none",

                          boxShadow:
                            abs === 0
                              ? `
                                0 40px 100px
                                rgba(0,0,0,.55),

                                0 0 45px
                                rgba(255,79,154,.4),

                                0 0 80px
                                rgba(157,108,255,.2)
                              `
                              : undefined,
                        }}
                      >

                        <img
                          src={photo.src}
                          alt={photo.caption}
                        />

                        <div className="birthday-carousel-caption">
                          {photo.caption}
                        </div>

                      </div>
                    );
                  }
                )}

              </div>

              {/* CONTROLS */}

              <div className="birthday-carousel-controls">

                <button
                  className="birthday-carousel-btn"
                  onClick={() =>
                    moveCarousel(-1)
                  }
                  aria-label="Previous memory"
                >
                  <ChevronLeft size={19} />
                </button>

                <div className="birthday-carousel-dots">

                  {PHOTOS.map(
                    (photo, index) => (

                      <button
                        key={photo.src}
                        className={
                          `birthday-carousel-dot ${
                            index === carouselIndex
                              ? "active"
                              : ""
                          }`
                        }
                        onClick={() =>
                          setCarouselIndex(index)
                        }
                        aria-label={`Go to memory ${index + 1}`}
                      />

                    )
                  )}

                </div>

                <button
                  className="birthday-carousel-btn"
                  onClick={() =>
                    moveCarousel(1)
                  }
                  aria-label="Next memory"
                >
                  <ChevronRight size={19} />
                </button>

              </div>

              <div className="bday-hint">

                {autoPlay
                  ? "Memories are playing automatically ✨"
                  : "Memory slideshow paused"}

              </div>

            </div>
          </>
        )}

        {/* BUTTONS */}

        <div className="bday-actions">

          {!popped ? (

            <button
              className="bday-btn bday-primary"
              onClick={celebrate}
            >
              <PartyPopper size={19} />

              Make a Wish ✨
            </button>

          ) : (

            <>

              <button
                className="bday-btn bday-primary"
                onClick={celebrate}
              >
                <RotateCcw size={17} />

                Celebrate Again
              </button>

              <button
                className="bday-btn bday-secondary"
                onClick={() =>
                  setAutoPlay(
                    (v) => !v
                  )
                }
              >
                <Music2 size={17} />

                {autoPlay
                  ? "Pause Memories"
                  : "Play Memories"}

              </button>

            </>

          )}

        </div>

        {/* FINAL MESSAGE */}

        {popped && (

          <p
            style={{
              margin: 0,

              color: "#ffe9a8",

              fontWeight: 850,

              fontSize: 14,

              opacity: 0,

              animation:
                "revealUp .8s ease 2s forwards",

              textShadow:
                "0 0 20px rgba(255,209,102,.45)",
            }}
          >
            ✨ Wishing you a lifetime
            of beautiful moments ✨
          </p>

        )}

      </main>
    </div>
  );
}