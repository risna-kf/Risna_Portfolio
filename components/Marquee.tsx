"use client";

import React from "react";
import { Sparkles } from "lucide-react";

interface MarqueeProps {
  items?: string[];
  direction?: "left" | "right";
  speed?: number;
  className?: string;
  theme?: "dark" | "light" | "navy";
}

export default function Marquee({
  items = [
    "FULL-STACK ARCHITECTURE",
    "NEXT.JS 16 & REACT 19",
    "AI-DRIVEN APPLICATIONS",
    "ROBUST BACKEND & PRISMA",
    "MOBILE APP ENGINEERING",
    "CYBERSECURITY ESSENTIALS",
    "ENTERPRISE ADMISSIONS PLATFORMS",
    "HIGH-PERFORMANCE UI/UX",
  ],
  direction = "left",
  speed = 28,
  className = "",
  theme = "dark",
}: MarqueeProps) {
  const bgStyles = {
    dark: "bg-[#060E20] text-white border-y border-white/10",
    light: "bg-[#F6F8FC] text-[#09152B] border-y border-[#E2E8F0]",
    navy: "bg-gradient-to-r from-[#060E20] via-[#1E3A8A] to-[#060E20] text-white border-y border-[#3B82F6]/25 shadow-lg",
  };

  const sparkleColor =
    theme === "navy"
      ? "text-[#10B981]"
      : theme === "dark"
        ? "text-[#10B981]"
        : "text-[#065F46]";

  return (
    <div
      className={`relative w-full overflow-hidden py-4 select-none ${bgStyles[theme]} ${className}`}
    >
      <div
        className={`flex w-max items-center gap-8 ${direction === "left" ? "animate-marquee" : "animate-marquee-reverse"
          }`}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {/* First repetition */}
        {items.map((item, idx) => (
          <div key={`item-1-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-xl sm:text-2xl uppercase tracking-[0.1em] drop-shadow-xs">
              {item}
            </span>
            <Sparkles className={`w-4 h-4 ${sparkleColor} shrink-0 animate-pulse`} />
          </div>
        ))}

        {/* Second duplicate for seamless loop */}
        {items.map((item, idx) => (
          <div key={`item-2-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-xl sm:text-2xl uppercase tracking-[0.1em] drop-shadow-xs">
              {item}
            </span>
            <Sparkles className={`w-4 h-4 ${sparkleColor} shrink-0 animate-pulse`} />
          </div>
        ))}
      </div>
    </div>
  );
}
