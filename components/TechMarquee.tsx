"use client";

import React from "react";
import Image from "next/image";

interface TechItem {
  name: string;
  logo: string;
  category: string;
}

const technologies: TechItem[] = [
  { name: "React 19", logo: "https://cdn.simpleicons.org/react/61DAFB", category: "Frontend" },
  { name: "Next.js 16", logo: "https://cdn.simpleicons.org/nextdotjs/141414", category: "Framework" },
  { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript/3178C6", category: "Language" },
  { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/339933", category: "Backend" },
  { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1", category: "Database" },
  { name: "Prisma", logo: "https://cdn.simpleicons.org/prisma/2D3748", category: "ORM" },
  { name: "Google Gemini", logo: "https://cdn.simpleicons.org/googlegemini/8E75B2", category: "AI/ML" },
  { name: "React Native", logo: "https://cdn.simpleicons.org/react/61DAFB", category: "Mobile" },
  { name: "Python / Django", logo: "https://cdn.simpleicons.org/django/092E20", category: "Backend" },
  { name: "Tailwind CSS", logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4", category: "Styling" },
  { name: "Expo", logo: "https://cdn.simpleicons.org/expo/141414", category: "Mobile" },
  { name: "Figma", logo: "https://cdn.simpleicons.org/figma/F24E1E", category: "Design" },
];

export default function TechMarquee() {
  return (
    <div className="w-full bg-white py-8 sm:py-10 overflow-hidden border-b border-[#E2E8F0] select-none">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 mb-4 sm:mb-5">
        <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#64748B]">
          Engineered With Leading Technologies &amp; Industry Standards
        </p>
      </div>

      <div
        className="flex w-max items-center gap-5 sm:gap-6 animate-marquee-reverse hover:[animation-play-state:paused]"
        style={{ animationDuration: "40s" }}
      >
        {/* First repetition */}
        {technologies.map((tech, idx) => (
          <div
            key={`tech-1-${idx}`}
            className="flex items-center gap-3.5 sm:gap-4 rounded-2xl sm:rounded-3xl bg-[#F6F8FC] border border-[#E2E8F0] px-6 py-3.5 sm:px-7 sm:py-4 shadow-xs transition-all duration-300 hover:border-[#065F46] hover:bg-white hover:-translate-y-1 hover:shadow-md cursor-pointer"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center">
              <img
                src={tech.logo}
                alt={tech.name}
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-[#09152B] whitespace-nowrap tracking-tight">{tech.name}</p>
              <p className="text-[10px] sm:text-[11px] font-bold text-[#64748B] uppercase tracking-wider mt-0.5">{tech.category}</p>
            </div>
          </div>
        ))}

        {/* Duplicate repetition */}
        {technologies.map((tech, idx) => (
          <div
            key={`tech-2-${idx}`}
            className="flex items-center gap-3.5 sm:gap-4 rounded-2xl sm:rounded-3xl bg-[#F6F8FC] border border-[#E2E8F0] px-6 py-3.5 sm:px-7 sm:py-4 shadow-xs transition-all duration-300 hover:border-[#065F46] hover:bg-white hover:-translate-y-1 hover:shadow-md cursor-pointer"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center">
              <img
                src={tech.logo}
                alt={tech.name}
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-[#09152B] whitespace-nowrap tracking-tight">{tech.name}</p>
              <p className="text-[10px] sm:text-[11px] font-bold text-[#64748B] uppercase tracking-wider mt-0.5">{tech.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
