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
  { src: img1 },
  { src: img2 },
  { src: img3 },
  { src: img4 },
  { src: img5 },
  { src: img6 },
  { src: img7 },
  { src: img8 },
  { src: img9 },
  { src: img10 },
  { src: img11 },
];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/* =====================================================
   CONFETTI
===================================================== */

function ConfettiPiece({ seed }) {
  const cfg = useMemo(() => {
    const streamer = Math.random() > 0.82;

    return {
      left: rand(2, 98),
      delay: rand(0, 0.35),
      duration: rand(2.5, 4),
      size: streamer ? rand(12, 22) : rand(5, 10),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      drift: rand(-100, 100),
      streamer,
    };
  }, [seed]);

  return (
    <span
      className="optimized-confetti"
      style={{
        left: `${cfg.left}%`,
        width: cfg.streamer ? 3 : cfg.size,
        height: cfg.streamer ? cfg.size : cfg.size * 0.6,
        background: cfg.color,
        animationDuration: `${cfg.duration}s`,
        animationDelay: `${cfg.delay}s`,
        "--drift": `${cfg.drift}px`,
        boxShadow: `0 0 5px ${cfg.color}`,
      }}
    />
  );
}

/* =====================================================
   SPARKLE
===================================================== */

function Sparkle({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(5, 95),
      top: rand(8, 90),
      delay: rand(0, 1.5),
      duration: rand(1.8, 3),
      size: rand(8, 18),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      className="optimized-sparkle"
      style={{
        left: `${cfg.left}%`,
        top: `${cfg.top}%`,
        color: cfg.color,
        animationDuration: `${cfg.duration}s`,
        animationDelay: `${cfg.delay}s`,
      }}
    >
      <Sparkles size={cfg.size} />
    </span>
  );
}

/* =====================================================
   STAR
===================================================== */

function FloatingStar({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(3, 97),
      top: rand(3, 95),
      size: rand(8, 18),
      delay: rand(0, 3),
      duration: rand(3, 5),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      className="optimized-star"
      style={{
        left: `${cfg.left}%`,
        top: `${cfg.top}%`,
        color: cfg.color,
        animationDuration: `${cfg.duration}s`,
        animationDelay: `${cfg.delay}s`,
      }}
    >
      <Star size={cfg.size} fill="currentColor" />
    </span>
  );
}

/* =====================================================
   HEART
===================================================== */

function HeartParticle({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(5, 95),
      delay: rand(0, 1),
      duration: rand(2.8, 4),
      size: rand(12, 21),
      drift: rand(-90, 90),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      className="optimized-heart"
      style={{
        left: `${cfg.left}%`,
        color: cfg.color,
        animationDuration: `${cfg.duration}s`,
        animationDelay: `${cfg.delay}s`,
        "--drift": `${cfg.drift}px`,
      }}
    >
      <Heart size={cfg.size} fill="currentColor" />
    </span>
  );
}

/* =====================================================
   MAGIC PARTICLE
===================================================== */

function MagicParticle({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(5, 95),
      bottom: rand(5, 35),
      size: rand(3, 6),
      delay: rand(0, 2),
      duration: rand(3, 5),
      drift: rand(-70, 70),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
    }),
    [seed]
  );

  return (
    <span
      className="optimized-dust"
      style={{
        left: `${cfg.left}%`,
        bottom: `${cfg.bottom}%`,
        width: cfg.size,
        height: cfg.size,
        background: cfg.color,
        animationDuration: `${cfg.duration}s`,
        animationDelay: `${cfg.delay}s`,
        "--drift": `${cfg.drift}px`,
      }}
    />
  );
}

/* =====================================================
   BALLOON
===================================================== */

function Balloon({ seed, celebration }) {
  const cfg = useMemo(
    () => ({
      left: rand(2, 94),
      size: rand(42, 70),
      duration: rand(14, 22),
      delay: rand(-18, 0),
      color: BALLOON_COLORS[
        Math.floor(rand(0, BALLOON_COLORS.length))
      ],
      sway: rand(15, 30),
    }),
    [seed]
  );

  return (
    <div
      className="optimized-balloon"
      style={{
        left: `${cfg.left}%`,
        width: cfg.size,
        height: cfg.size * 1.28,
        animation: celebration
          ? "balloonCelebration 2.4s ease-out forwards"
          : `balloonFloat ${cfg.duration}s linear ${cfg.delay}s infinite`,
        "--sway": `${cfg.sway}px`,
      }}
    >
      <div
        className="balloon-body"
        style={{
          background: `
            radial-gradient(
              circle at 28% 22%,
              rgba(255,255,255,.75),
              transparent 18%
            ),
            ${cfg.color}
          `,
          boxShadow: `
            inset -10px -12px 18px rgba(0,0,0,.18),
            inset 7px 7px 12px rgba(255,255,255,.25),
            0 10px 25px rgba(0,0,0,.18)
          `,
        }}
      />

      <div className="balloon-string" />
    </div>
  );
}

/* =====================================================
   FIREWORK
===================================================== */

function Firework({ seed }) {
  const cfg = useMemo(
    () => ({
      left: rand(12, 88),
      top: rand(8, 55),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      delay: rand(0, 0.7),
    }),
    [seed]
  );

  return (
    <div
      className="optimized-firework"
      style={{
        left: `${cfg.left}%`,
        top: `${cfg.top}%`,
        background: cfg.color,
        boxShadow: `0 0 20px ${cfg.color}`,
        animationDelay: `${cfg.delay}s`,
      }}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={{
            transform: `rotate(${i * 30}deg)`,
            background: `linear-gradient(${cfg.color}, transparent)`,
          }}
        />
      ))}
    </div>
  );
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function BirthdayCard() {
  const [popped, setPopped] = useState(false);
  const [round, setRound] = useState(0);
  const [flash, setFlash] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [showFireworks, setShowFireworks] = useState(false);

  const flashTimeout = useRef(null);
  const fireworksTimeout = useRef(null);

  /* =====================================================
     AUTOPLAY
  ===================================================== */

  useEffect(() => {
    if (!popped || !autoPlay) return;

    const timer = setInterval(() => {
      setCarouselIndex(
        (current) => (current + 1) % PHOTOS.length
      );
    }, 4200);

    return () => clearInterval(timer);
  }, [popped, autoPlay]);

  /* =====================================================
     CLEANUP
  ===================================================== */

  useEffect(() => {
    return () => {
      clearTimeout(flashTimeout.current);
      clearTimeout(fireworksTimeout.current);
    };
  }, []);

  /* =====================================================
     CAROUSEL
  ===================================================== */

  function moveCarousel(direction) {
    setCarouselIndex(
      (current) =>
        (current + direction + PHOTOS.length) %
        PHOTOS.length
    );
  }

  /* =====================================================
     CELEBRATION
  ===================================================== */

  function celebrate() {
    clearTimeout(flashTimeout.current);
    clearTimeout(fireworksTimeout.current);

    setPopped(false);
    setShowFireworks(false);
    setFlash(false);

    requestAnimationFrame(() => {
      setRound((r) => r + 1);

      setTimeout(() => {
        setCarouselIndex(0);
        setPopped(true);
        setFlash(true);
        setShowFireworks(true);

        flashTimeout.current = setTimeout(() => {
          setFlash(false);
        }, 350);

        fireworksTimeout.current = setTimeout(() => {
          setShowFireworks(false);
        }, 2200);
      }, 80);
    });
  }

  /* =====================================================
     DESKTOP 3D TILT
  ===================================================== */

  function handleTilt(e) {
    if (window.innerWidth < 768) return;

    const rect =
      e.currentTarget.getBoundingClientRect();

    const px =
      (e.clientX - rect.left) / rect.width;

    const py =
      (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (py - 0.5) * -4,
      y: (px - 0.5) * 4,
    });
  }

  function resetTilt() {
    setTilt({
      x: 0,
      y: 0,
    });
  }

  return (
    <div className="birthday-root">

      {/* =================================================
          CSS
      ================================================= */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        html {
          -webkit-tap-highlight-color: transparent;
        }

        /* =================================================
           BACKGROUND
        ================================================= */

        @keyframes backgroundMove {
          0%,100% {
            background-position: 0% 50%;
          }

          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes auroraMove {
          0%,100% {
            transform: translate(-50%,-50%) scale(1);
          }

          50% {
            transform: translate(-45%,-52%) scale(1.1);
          }
        }

        /* =================================================
           CONFETTI
        ================================================= */

        @keyframes confettiFall {

          0% {
            opacity: 0;
            transform:
              translate3d(0,0,0)
              rotate(0);
          }

          10% {
            opacity: 1;
          }

          100% {
            opacity: 0;
            transform:
              translate3d(
                var(--drift),
                720px,
                0
              )
              rotate(720deg);
          }
        }

        /* =================================================
           BALLOONS
        ================================================= */

        @keyframes balloonFloat {

          0% {
            transform:
              translate3d(0,0,0)
              rotate(-3deg);
          }

          25% {
            transform:
              translate3d(
                var(--sway),
                -160px,
                0
              )
              rotate(4deg);
          }

          50% {
            transform:
              translate3d(
                calc(var(--sway) * -1),
                -330px,
                0
              )
              rotate(-4deg);
          }

          75% {
            transform:
              translate3d(
                var(--sway),
                -520px,
                0
              )
              rotate(3deg);
          }

          100% {
            transform:
              translate3d(
                0,
                -800px,
                0
              )
              rotate(-3deg);
          }
        }

        @keyframes balloonCelebration {

          0% {
            transform:
              translate3d(0,0,0)
              scale(1);
            opacity: 1;
          }

          35% {
            transform:
              translate3d(
                0,
                -180px,
                0
              )
              scale(1.12);
          }

          100% {
            transform:
              translate3d(
                0,
                -850px,
                0
              )
              scale(.3);
            opacity: 0;
          }
        }

        @keyframes balloonPulse {

          0%,100% {
            transform: scale(1);
          }

          50% {
            transform: scale(1.025);
          }
        }

        /* =================================================
           SPARKLES
        ================================================= */

        @keyframes sparkle {

          0%,100% {
            opacity: 0;
            transform:
              scale(.3)
              rotate(0);
          }

          50% {
            opacity: 1;
            transform:
              scale(1.1)
              rotate(90deg);
          }
        }

        /* =================================================
           STARS
        ================================================= */

        @keyframes starFloat {

          0%,100% {
            opacity: 0;
            transform:
              translate3d(0,10px,0)
              scale(.5);
          }

          50% {
            opacity: .9;
            transform:
              translate3d(0,-10px,0)
              scale(1);
          }
        }

        /* =================================================
           DUST
        ================================================= */

        @keyframes magicDust {

          0% {
            opacity: 0;
            transform:
              translate3d(0,0,0)
              scale(.3);
          }

          20% {
            opacity: .9;
          }

          100% {
            opacity: 0;
            transform:
              translate3d(
                var(--drift),
                -260px,
                0
              )
              scale(1.2);
          }
        }

        /* =================================================
           HEART
        ================================================= */

        @keyframes heartFloat {

          0% {
            opacity: 0;
            transform:
              translate3d(0,0,0)
              scale(.5);
          }

          15% {
            opacity: 1;
          }

          100% {
            opacity: 0;
            transform:
              translate3d(
                var(--drift),
                -500px,
                0
              )
              scale(1.1);
          }
        }

        /* =================================================
           REVEAL
        ================================================= */

        @keyframes revealUp {

          from {
            opacity: 0;
            transform:
              translate3d(0,30px,0)
              scale(.96);
          }

          to {
            opacity: 1;
            transform:
              translate3d(0,0,0)
              scale(1);
          }
        }

        /* =================================================
           BIRTHDAY LETTER
        ================================================= */

        @keyframes birthdayLetter {

          0% {
            opacity: 0;
            transform:
              translate3d(0,70px,0)
              scale(.2)
              rotateZ(-18deg);
          }

          45% {
            opacity: 1;
            transform:
              translate3d(0,-18px,0)
              scale(1.15)
              rotateZ(5deg);
          }

          70% {
            transform:
              translate3d(0,5px,0)
              scale(.96);
          }

          100% {
            opacity: 1;
            transform:
              translate3d(0,0,0)
              scale(1)
              rotateZ(0);
          }
        }

        /* =================================================
           TITLE SHINE
        ================================================= */

        @keyframes titleShine {

          0% {
            background-position: 0% 50%;
          }

          100% {
            background-position: 300% 50%;
          }
        }

        /* =================================================
           GLOW
        ================================================= */

        @keyframes glow {

          0%,100% {
            filter:
              drop-shadow(
                0 0 8px
                rgba(255,209,102,.35)
              );
          }

          50% {
            filter:
              drop-shadow(
                0 0 22px
                rgba(255,209,102,.9)
              );
          }
        }

        /* =================================================
           RINGS
        ================================================= */

        @keyframes ring {

          0% {
            transform: scale(.85);
            opacity: .8;
          }

          100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }

        /* =================================================
           FIREWORK
        ================================================= */

        @keyframes firework {

          0% {
            opacity: 0;
            transform: scale(.1);
          }

          20% {
            opacity: 1;
          }

          100% {
            opacity: 0;
            transform: scale(2.5);
          }
        }

        /* =================================================
           ROOT
        ================================================= */

        .birthday-root {

          position: relative;

          width: 100%;
          min-height: 760px;

          overflow: hidden;

          border-radius: 30px;

          padding:
            60px 18px 45px;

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
              rgba(255,79,154,.22),
              transparent 26%
            ),

            radial-gradient(
              circle at 85% 20%,
              rgba(0,229,195,.16),
              transparent 25%
            ),

            radial-gradient(
              circle at 50% 100%,
              rgba(157,108,255,.2),
              transparent 38%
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
            backgroundMove 18s ease infinite;

          isolation: isolate;

          contain: layout paint;
        }

        .birthday-root::before {

          content: "";

          position: absolute;

          width: 550px;
          height: 550px;

          left: 50%;
          top: 50%;

          transform:
            translate(-50%,-50%);

          background:
            conic-gradient(
              from 0deg,
              rgba(255,79,154,.18),
              rgba(157,108,255,.15),
              rgba(0,229,195,.12),
              rgba(255,209,102,.15),
              rgba(255,79,154,.18)
            );

          filter: blur(70px);

          border-radius: 50%;

          animation:
            auroraMove 14s ease-in-out infinite;

          opacity: .65;

          pointer-events: none;
        }

        .birthday-root::after {

          content: "";

          position: absolute;

          inset: 0;

          background:
            radial-gradient(
              circle at center,
              transparent 25%,
              rgba(0,0,0,.42)
            );

          pointer-events: none;
        }

        /* =================================================
           PARTICLES
        ================================================= */

        .optimized-confetti {

          position: absolute;

          top: -20px;

          border-radius: 3px;

          opacity: 0;

          pointer-events: none;

          z-index: 20;

          will-change:
            transform,
            opacity;

          animation:
            confettiFall
            linear
            forwards;
        }

        .optimized-sparkle {

          position: absolute;

          opacity: 0;

          pointer-events: none;

          z-index: 8;

          animation:
            sparkle
            ease-in-out
            infinite;

          will-change:
            transform,
            opacity;
        }

        .optimized-star {

          position: absolute;

          opacity: 0;

          pointer-events: none;

          z-index: 2;

          animation:
            starFloat
            ease-in-out
            infinite;

          will-change:
            transform,
            opacity;
        }

        .optimized-heart {

          position: absolute;

          bottom: -25px;

          opacity: 0;

          pointer-events: none;

          z-index: 15;

          animation:
            heartFloat
            ease-out
            forwards;

          will-change:
            transform,
            opacity;
        }

        .optimized-dust {

          position: absolute;

          border-radius: 50%;

          opacity: 0;

          pointer-events: none;

          z-index: 3;

          box-shadow:
            0 0 8px currentColor;

          animation:
            magicDust
            ease-out
            infinite;

          will-change:
            transform,
            opacity;
        }

        /* =================================================
           BALLOON
        ================================================= */

        .optimized-balloon {

          position: absolute;

          bottom: -170px;

          z-index: 4;

          pointer-events: none;

          will-change: transform;

        }

        .balloon-body {

          width: 100%;
          height: 100%;

          border-radius:
            50% 50% 50% 50% /
            58% 58% 42% 42%;

          animation:
            balloonPulse 3.5s ease-in-out infinite;
        }

        .balloon-string {

          position: absolute;

          left: 50%;

          bottom: -45px;

          width: 1px;
          height: 45px;

          background:
            rgba(255,255,255,.4);
        }

        /* =================================================
           FIREWORK
        ================================================= */

        .optimized-firework {

          position: absolute;

          width: 7px;
          height: 7px;

          border-radius: 50%;

          z-index: 25;

          animation:
            firework
            1.4s
            ease-out
            forwards;

          pointer-events: none;

          will-change:
            transform,
            opacity;
        }

        .optimized-firework span {

          position: absolute;

          left: 50%;
          top: 50%;

          width: 2px;
          height: 65px;

          transform-origin:
            50% 0;

          border-radius: 50%;
        }

        /* =================================================
           CONTENT
        ================================================= */

        .bday-content {

          position: relative;

          z-index: 30;

          width:
            min(100%, 980px);

          display: flex;

          flex-direction: column;

          align-items: center;

          gap: 17px;

          transform-style:
            preserve-3d;

          will-change: transform;
        }

        /* =================================================
           BADGE
        ================================================= */

        .bday-badge {

          display: inline-flex;

          align-items: center;

          gap: 7px;

          padding:
            8px 14px;

          color: #fff0b8;

          border:
            1px solid
            rgba(255,255,255,.18);

          border-radius: 999px;

          background:
            rgba(255,255,255,.07);

          backdrop-filter:
            blur(10px);

          font-size: 10px;

          font-weight: 900;

          letter-spacing: .08em;

          animation:
            revealUp
            .7s
            ease both;
        }

        /* =================================================
           ORB
        ================================================= */

        .bday-main-orb {

          position: relative;

          width: 120px;
          height: 120px;

          display: grid;

          place-items: center;

          border-radius: 50%;

          background:
            radial-gradient(
              circle at 30% 20%,
              rgba(255,255,255,.4),
              rgba(255,255,255,.07) 45%,
              rgba(255,255,255,.02)
            );

          border:
            1px solid
            rgba(255,255,255,.25);

          box-shadow:
            0 20px 60px
            rgba(0,0,0,.4),

            inset 0 0 30px
            rgba(255,255,255,.08);

          animation:
            revealUp
            .8s
            .1s
            both;

          z-index: 5;
        }

        .bday-main-orb::before,
        .bday-main-orb::after {

          content: "";

          position: absolute;

          inset: -9px;

          border:
            2px solid
            rgba(255,209,102,.28);

          border-radius: 50%;

          animation:
            ring
            2.8s
            ease-out
            infinite;
        }

        .bday-main-orb::after {

          animation-delay:
            1.4s;
        }

        /* =================================================
           TITLE
        ================================================= */

        .bday-title {

          margin: 0;

          max-width: 950px;

          font-size:
            clamp(
              38px,
              8vw,
              88px
            );

          line-height: .98;

          font-weight: 950;

          letter-spacing:
            -.045em;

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
            titleShine
            5s
            linear
            infinite;
        }

        /* =================================================
           LETTER TITLE
        ================================================= */

        .birthday-letter-title {

          display: flex;

          justify-content: center;

          align-items: center;

          flex-wrap: wrap;

          gap: .015em;

          perspective:
            800px;

          padding:
            0 5px;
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
            birthdayLetter
            .7s
            cubic-bezier(.34,1.56,.64,1)
            forwards,

            titleShine
            5s
            linear
            infinite;

          will-change:
            transform,
            opacity;
        }

        /* =================================================
           COPY
        ================================================= */

        .bday-copy {

          margin: 0;

          max-width: 650px;

          color: #f2eaff;

          font-size:
            clamp(
              14px,
              2vw,
              18px
            );

          line-height: 1.65;

          padding:
            0 10px;

          text-shadow:
            0 2px 12px
            rgba(0,0,0,.35);

          animation:
            revealUp
            .8s
            .35s
            ease both;
        }

        /* =================================================
           BUTTONS
        ================================================= */

        .bday-actions {

          display: flex;

          gap: 10px;

          flex-wrap: wrap;

          justify-content: center;

          animation:
            revealUp
            .8s
            .5s
            ease both;

          width: 100%;
        }

        .bday-btn {

          position: relative;

          overflow: hidden;

          border: 0;

          border-radius: 999px;

          min-height: 48px;

          padding:
            13px 21px;

          cursor: pointer;

          display: inline-flex;

          align-items: center;

          justify-content: center;

          gap: 8px;

          font-weight: 900;

          touch-action: manipulation;

          transition:
            transform .2s ease,
            box-shadow .2s ease;
        }

        .bday-btn:hover {

          transform:
            translateY(-3px)
            scale(1.02);
        }

        .bday-btn:active {

          transform:
            scale(.95);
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
            0 10px 30px
            rgba(255,79,154,.3);

          animation:
            titleShine
            5s
            linear
            infinite;
        }

        .bday-secondary {

          color: white;

          background:
            rgba(255,255,255,.08);

          border:
            1px solid
            rgba(255,255,255,.2);

          backdrop-filter:
            blur(10px);
        }

        /* =================================================
           CAROUSEL
        ================================================= */

        .birthday-carousel {

          width:
            min(96vw, 900px);

          perspective:
            1200px;

          margin-top: 5px;

          animation:
            revealUp
            .8s
            .8s
            ease both;
        }

        .birthday-carousel-stage {

          position: relative;

          height:
            clamp(
              280px,
              43vw,
              410px
            );

          transform-style:
            preserve-3d;

          overflow: visible;
        }

        .birthday-carousel-card {

          position: absolute;

          left: 50%;
          top: 50%;

          width:
            clamp(
              145px,
              22vw,
              235px
            );

          height:
            clamp(
              215px,
              33vw,
              350px
            );

          border-radius: 24px;

          overflow: hidden;

          border:
            2px solid
            rgba(255,255,255,.22);

          background:
            rgba(255,255,255,.06);

          box-shadow:
            0 25px 60px
            rgba(0,0,0,.42);

          transform-style:
            preserve-3d;

          transition:
            transform .65s
            cubic-bezier(.22,1,.36,1),

            opacity .45s ease,

            filter .45s ease;

          cursor: pointer;

          user-select: none;

          will-change:
            transform,
            opacity;
        }

        .birthday-carousel-card img {

          width: 100%;
          height: 100%;

          object-fit: cover;

          display: block;

          transition:
            transform .6s ease;
        }

        .birthday-carousel-card:hover img {

          transform:
            scale(1.06);
        }

        .birthday-carousel-card::after {

          content: "";

          position: absolute;

          inset: 0;

          background:
            linear-gradient(
              to top,
              rgba(5,2,15,.55),
              transparent 55%
            );

          pointer-events: none;
        }

        /* =================================================
           CONTROLS
        ================================================= */

        .birthday-carousel-controls {

          display: flex;

          justify-content: center;

          align-items: center;

          gap: 13px;

          margin-top: 5px;
        }

        .birthday-carousel-btn {

          width: 44px;
          height: 44px;

          border-radius: 50%;

          display: grid;

          place-items: center;

          color: white;

          background:
            rgba(255,255,255,.08);

          border:
            1px solid
            rgba(255,255,255,.22);

          cursor: pointer;

          touch-action: manipulation;

          transition:
            transform .2s ease,
            background .2s ease;
        }

        .birthday-carousel-btn:active {

          transform:
            scale(.9);
        }

        .birthday-carousel-dots {

          display: flex;

          gap: 5px;

          align-items: center;

          max-width: 180px;

          overflow: hidden;
        }

        .birthday-carousel-dot {

          width: 6px;
          height: 6px;

          flex-shrink: 0;

          border: 0;

          border-radius: 999px;

          padding: 0;

          background:
            rgba(255,255,255,.3);

          cursor: pointer;

          transition:
            .25s ease;
        }

        .birthday-carousel-dot.active {

          width: 25px;

          background:
            linear-gradient(
              90deg,
              #ffd166,
              #ff4f9a
            );

          box-shadow:
            0 0 12px
            rgba(255,79,154,.7);
        }

        .bday-hint {

          color:
            rgba(255,255,255,.5);

          font-size: 10px;

          margin-top: 3px;
        }

        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 600px) {

          .birthday-root {

            min-height: 100svh;

            padding:
              28px 8px
              30px;

            border-radius: 18px;

            background-size:
              240% 240%;

            animation-duration:
              22s;
          }

          .birthday-root::before {

            width: 350px;
            height: 350px;

            filter:
              blur(45px);

            opacity:
              .45;

            animation-duration:
              18s;
          }

          .birthday-root::after {

            background:
              radial-gradient(
                circle at center,
                transparent 30%,
                rgba(0,0,0,.35)
              );
          }

          .bday-content {

            gap: 13px;

            width: 100%;

            transform:
              none !important;
          }

          .bday-badge {

            font-size: 8px;

            padding:
              7px 11px;

            letter-spacing:
              .06em;
          }

          .bday-main-orb {

            width: 92px;
            height: 92px;
          }

          .bday-main-orb svg {

            width: 42px;
            height: 42px;
          }

          .bday-title {

            font-size:
              clamp(
                35px,
                12.5vw,
                57px
              );

            line-height:
              .98;

            max-width:
              95vw;
          }

          .birthday-letter-title {

            max-width:
              100%;

            padding:
              0 4px;

            line-height:
              1.02;
          }

          .bday-copy {

            font-size:
              13px;

            line-height:
              1.55;

            max-width:
              350px;

            padding:
              0 14px;
          }

          .bday-actions {

            gap: 8px;

            padding:
              0 8px;
          }

          .bday-btn {

            min-height:
              46px;

            padding:
              11px 16px;

            font-size:
              12px;
          }

          .birthday-carousel {

            width:
              100%;

            margin-top:
              2px;
          }

          .birthday-carousel-stage {

            height:
              275px;

            width:
              100vw;

            margin-left:
              calc(50% - 50vw);
          }

          .birthday-carousel-card {

            width:
              145px;

            height:
              215px;

            border-radius:
              20px;
          }

          .birthday-carousel-controls {

            gap:
              9px;
          }

          .birthday-carousel-btn {

            width:
              40px;

            height:
              40px;
          }

          .birthday-carousel-dots {

            max-width:
              145px;
          }

          .bday-hint {

            font-size:
              9px;
          }

          .optimized-star:nth-child(n+16),
          .optimized-dust:nth-child(n+16) {

            display:
              none;
          }
        }

        /* =================================================
           VERY SMALL PHONES
        ================================================= */

        @media (max-width: 380px) {

          .birthday-root {

            padding:
              22px 5px
              25px;
          }

          .bday-main-orb {

            width:
              82px;

            height:
              82px;
          }

          .bday-title {

            font-size:
              34px;
          }

          .bday-copy {

            font-size:
              12px;
          }

          .birthday-carousel-stage {

            height:
              250px;
          }

          .birthday-carousel-card {

            width:
              132px;

            height:
              198px;
          }

          .bday-btn {

            font-size:
              11px;

            padding:
              10px 13px;
          }
        }

        /* =================================================
           LANDSCAPE MOBILE
        ================================================= */

        @media (max-height: 600px) and (max-width: 900px) {

          .birthday-root {

            min-height:
              680px;

            padding:
              25px 10px;
          }

          .bday-main-orb {

            width:
              75px;

            height:
              75px;
          }

          .birthday-carousel-stage {

            height:
              220px;
          }

          .birthday-carousel-card {

            width:
              120px;

            height:
              180px;
          }
        }

        /* =================================================
           REDUCED MOTION
        ================================================= */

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

        /* =================================================
           TOUCH DEVICES
        ================================================= */

        @media (hover: none) {

          .birthday-carousel-card:hover img {

            transform:
              none;
          }

          .bday-btn:hover {

            transform:
              none;
          }
        }

      `}</style>

      {/* =================================================
          BACKGROUND STARS
      ================================================= */}

      {Array.from({ length: 18 }).map((_, i) => (
        <FloatingStar
          key={`star-${i}`}
          seed={i}
        />
      ))}

      {/* =================================================
          MAGIC DUST
      ================================================= */}

      {Array.from({ length: 12 }).map((_, i) => (
        <MagicParticle
          key={`dust-${i}`}
          seed={i}
        />
      ))}

      {/* =================================================
          BALLOONS
      ================================================= */}

      {Array.from({ length: 10 }).map((_, i) => (
        <Balloon
          key={`balloon-${i}`}
          seed={i}
          celebration={showFireworks}
        />
      ))}

      {/* =================================================
          CONFETTI
      ================================================= */}

      {popped &&
        Array.from({
          length:
            typeof window !== "undefined" &&
            window.innerWidth <= 600
              ? 65
              : 100,
        }).map((_, i) => (
          <ConfettiPiece
            key={`confetti-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* =================================================
          SPARKLES
      ================================================= */}

      {popped &&
        Array.from({ length: 16 }).map((_, i) => (
          <Sparkle
            key={`sparkle-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* =================================================
          HEARTS
      ================================================= */}

      {popped &&
        Array.from({ length: 12 }).map((_, i) => (
          <HeartParticle
            key={`heart-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* =================================================
          FIREWORKS
      ================================================= */}

      {showFireworks &&
        Array.from({ length: 7 }).map((_, i) => (
          <Firework
            key={`firework-${round}-${i}`}
            seed={`${round}-${i}`}
          />
        ))}

      {/* =================================================
          FLASH
      ================================================= */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 50,
          background:
            "radial-gradient(circle at 50% 40%, rgba(255,255,255,.8), rgba(255,209,102,.25) 25%, transparent 70%)",
          opacity: flash ? 1 : 0,
          transition:
            "opacity .35s ease",
          pointerEvents: "none",
        }}
      />

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main
        className="bday-content"
        onMouseMove={handleTilt}
        onMouseLeave={resetTilt}
        style={{
          transform: `
            perspective(1000px)
            rotateX(${tilt.x}deg)
            rotateY(${tilt.y}deg)
          `,
          transition:
            "transform .35s ease",
        }}
      >

        {/* BADGE */}

        <div className="bday-badge">

          <Crown size={13} />

          A LITTLE BIRTHDAY MAGIC

          <Sparkles size={13} />

        </div>

        {/* ORB */}

        <div className="bday-main-orb">

          {popped ? (
            <Gift
              size={50}
              color="#ffd166"
              strokeWidth={1.7}
              style={{
                animation:
                  "glow 1.7s ease-in-out infinite",
              }}
            />
          ) : (
            <div
              style={{
                fontSize: 48,
                animation:
                  "glow 2s ease-in-out infinite",
              }}
            >
              🎂
            </div>
          )}

        </div>

        {/* =================================================
            BEFORE CELEBRATION
        ================================================= */}

        {!popped ? (

          <>
            <h2 className="bday-title">
              Ready for a surprise?
            </h2>

            <p className="bday-copy">

              Something magical is waiting
              for you...

              <br />

              Press the button and let
              the celebration begin. ✨

            </p>
          </>

        ) : (

          <>
            {/* =================================================
                HAPPY BIRTHDAY
            ================================================= */}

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
                        `${i * 0.1}s`,
                    }}
                  >
                    {ch === " "
                      ? "\u00A0"
                      : ch}
                  </span>

                )
              )}

            </h1>

            {/* =================================================
                MESSAGE
            ================================================= */}

            <p
              className="bday-copy"
              style={{
                opacity: 0,

                animation:
                  `revealUp .8s ease ${
                    .8 +
                    WORD.length * .1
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

            {/* =================================================
                CAROUSEL
            ================================================= */}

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

                    /*
                     * Smaller horizontal movement
                     * on mobile.
                     */

                    const mobile =
                      typeof window !==
                        "undefined" &&
                      window.innerWidth <= 600;

                    const spacing =
                      mobile ? 155 : 190;

                    const x =
                      offset * spacing;

                    const rotateY =
                      offset *
                      (mobile ? -28 : -32);

                    const z =
                      abs === 0
                        ? 110
                        : abs === 1
                        ? 15
                        : -15;

                    const scale =
                      abs === 0
                        ? 1.04
                        : abs === 1
                        ? .82
                        : .65;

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
                            e.key ===
                              "Enter" ||
                            e.key === " "
                          ) {
                            setCarouselIndex(
                              index
                            );
                          }

                        }}
                        style={{

                          transform: `
                            translate(-50%,-50%)
                            translate3d(
                              ${x}px,
                              0,
                              ${z}px
                            )
                            rotateY(
                              ${rotateY}deg
                            )
                            scale(
                              ${scale}
                            )
                          `,

                          zIndex:
                            30 - abs,

                          opacity:
                            visible
                              ? abs === 0
                                ? 1
                                : .55
                              : 0,

                          filter:
                            abs === 0
                              ? "none"
                              : "brightness(.6)",

                          pointerEvents:
                            visible
                              ? "auto"
                              : "none",

                          boxShadow:
                            abs === 0
                              ? `
                                0 30px 70px
                                rgba(0,0,0,.5),

                                0 0 35px
                                rgba(255,79,154,.35)
                              `
                              : undefined,
                        }}
                      >

                        <img
                          src={photo.src}
                          alt={`Birthday memory ${
                            index + 1
                          }`}
                          loading={
                            index ===
                            carouselIndex
                              ? "eager"
                              : "lazy"
                          }
                          decoding="async"
                        />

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
                  <ChevronLeft size={18} />
                </button>

                <div className="birthday-carousel-dots">

                  {PHOTOS.map(
                    (photo, index) => (

                      <button
                        key={photo.src}
                        className={
                          `birthday-carousel-dot ${
                            index ===
                            carouselIndex
                              ? "active"
                              : ""
                          }`
                        }
                        onClick={() =>
                          setCarouselIndex(
                            index
                          )
                        }
                        aria-label={
                          `Go to memory ${
                            index + 1
                          }`
                        }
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
                  <ChevronRight size={18} />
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

        {/* =================================================
            BUTTONS
        ================================================= */}

        <div className="bday-actions">

          {!popped ? (

            <button
              className="bday-btn bday-primary"
              onClick={celebrate}
            >
              <PartyPopper size={18} />

              Make a Wish ✨
            </button>

          ) : (

            <>

              <button
                className="bday-btn bday-primary"
                onClick={celebrate}
              >
                <RotateCcw size={16} />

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
                <Music2 size={16} />

                {autoPlay
                  ? "Pause Memories"
                  : "Play Memories"}

              </button>

            </>

          )}

        </div>

        {/* =================================================
            FINAL MESSAGE
        ================================================= */}

        {popped && (

          <p
            style={{
              margin: 0,

              color: "#ffe9a8",

              fontWeight: 850,

              fontSize: 13,

              opacity: 0,

              animation:
                "revealUp .8s ease 1.8s forwards",

              textShadow:
                "0 0 15px rgba(255,209,102,.4)",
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