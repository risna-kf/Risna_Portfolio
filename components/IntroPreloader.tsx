"use client";

import React, { useEffect, useState } from "react";

export default function IntroPreloader() {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Smooth progress counter from 0 to 100% over ~2.4 seconds
    const startTime = Date.now();
    const duration = 2400; // 2.4s

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(timer);
        // Start smooth exit transition
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            setIsFinished(true);
          }, 700);
        }, 200);
      }
    }, 25);

    return () => clearInterval(timer);
  }, []);

  const handleSkip = () => {
    setProgress(100);
    setIsExiting(true);
    setTimeout(() => {
      setIsFinished(true);
    }, 500);
  };

  if (isFinished) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome Intro"
      className={`fixed inset-0 z-[9999] bg-[#071124] flex flex-col items-center justify-center select-none overflow-hidden transition-all duration-700 ease-out ${
        isExiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Ambient Pulsing Radial Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#1D4ED8]/25 via-[#1E3A8A]/20 to-transparent blur-[120px] animate-pulse" />
      </div>

      {/* Subtle Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Skip Button Top Right */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-10">
        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white/70 hover:text-white text-[11px] font-bold tracking-[0.16em] uppercase transition-all backdrop-blur-md cursor-pointer"
        >
          <span>Skip</span>
          <span>➔</span>
        </button>
      </div>

      {/* Center Cinematic Brand Block */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Animated Neon Infinity Symbol */}
        <div className="relative w-44 sm:w-52 h-24 sm:h-28 flex items-center justify-center mb-8">
          <svg
            viewBox="0 0 300 150"
            className="w-full h-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Neon Gradient matching Fathima Risna's Ink Navy & Dark Green accent theme */}
              <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="35%" stopColor="#065F46" />
                <stop offset="70%" stopColor="#059669" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>

              {/* Intense Glow Filter */}
              <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base loop path in subtle muted charcoal */}
            <path
              d="M 150 75 C 100 25, 20 25, 20 75 C 20 125, 100 125, 150 75 C 200 25, 280 25, 280 75 C 280 125, 200 125, 150 75 Z"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Glowing neon tracer loop with CSS animation */}
            <path
              d="M 150 75 C 100 25, 20 25, 20 75 C 20 125, 100 125, 150 75 C 200 25, 280 25, 280 75 C 280 125, 200 125, 150 75 Z"
              stroke="url(#neonGradient)"
              strokeWidth="7"
              strokeLinecap="round"
              filter="url(#neonGlow)"
              className="animate-infinity-dash"
            />
          </svg>

          {/* Central Pulsing Sapphire Dot */}
          <div className="absolute w-2.5 h-2.5 rounded-full bg-[#3B82F6] shadow-[0_0_12px_#3B82F6] animate-ping" />
        </div>

        {/* Brand Name with Tracked Modern Letters */}
        <h1 className="font-display text-2xl sm:text-4xl text-white uppercase font-extrabold tracking-[0.32em] drop-shadow-md">
          F A T H I M A &nbsp; R I S N A
        </h1>

        {/* Theme Subtitle */}
        <p className="mt-3 text-[10px] sm:text-xs font-bold tracking-[0.26em] text-[#10B981] uppercase">
          Software Engineer &amp; Full Stack Developer
        </p>

        {/* Dynamic Status & Progress Display */}
        <div className="mt-8 flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase">
              INITIALIZING PORTFOLIO
            </span>
          </div>
          <span className="text-white/20">|</span>
          <span className="text-xs font-mono font-bold text-[#10B981] tabular-nums">
            {progress}%
          </span>
        </div>
      </div>

      {/* Pinned Bottom Glowing Neon Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#10B981] transition-all duration-75 ease-out"
          style={{
            width: `${progress}%`,
            boxShadow: "0 0 18px rgba(37, 99, 235, 0.9), 0 0 35px rgba(96, 165, 250, 0.5)",
          }}
        />
      </div>

      <style jsx global>{`
        @keyframes infinityDash {
          0% {
            stroke-dasharray: 120 450;
            stroke-dashoffset: 0;
          }
          50% {
            stroke-dasharray: 180 390;
          }
          100% {
            stroke-dasharray: 120 450;
            stroke-dashoffset: -570;
          }
        }
        .animate-infinity-dash {
          animation: infinityDash 2.4s linear infinite;
        }
      `}</style>
    </div>
  );
}
