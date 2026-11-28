"use client";

import React, { useState } from "react";
import { Terminal, Copy, Check } from "lucide-react";

export default function LiveTerminal() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"profile" | "stack" | "award">("profile");

  const profileCode = `// risna.config.ts
export const developer = {
  name: "Fathima Risna",
  role: "Software Engineer & Full-Stack Developer",
  education: {
    degree: "B.Sc. (Hons) Computer Science & Tech",
    university: "Uva Wellassa University of Sri Lanka",
    status: "Undergraduate (2023 - Present)"
  },
  mission: "Building scalable web & AI applications",
  focus: ["Next.js 16", "React 19", "Node.js", "AI/ML", "Cyber Defense"]
};`;

  const stackCode = `// architecture.config.ts
export const productionStack = {
  frontend: ["React 19", "Next.js App Router", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express", "Django REST", "Python"],
  database: ["PostgreSQL", "Prisma ORM", "Neon DB", "MongoDB"],
  ai_systems: ["Google Gemini API", "PyTorch", "Conversational AI"],
  mobile: ["React Native", "Expo Router", "NativeWind"]
};`;

  const awardCode = `// honors.json
{
  "competition": "Cybersecurity Competition 2025",
  "result": "First Runner-Up",
  "sponsor": "Google.org & Cyber Security Hub UWU",
  "certifications": [
    "AI Fundamentals (Google.org & AVPN)",
    "Cloud Computing (Microsoft Azure)",
    "Cybersecurity & Ethical Hacking Essentials"
  ],
  "verified": true
}`;

  const currentCode =
    activeTab === "profile"
      ? profileCode
      : activeTab === "stack"
      ? stackCode
      : awardCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderHighlightedLine = (line: string) => {
    if (line.trim().startsWith("//")) {
      return <span className="text-white/40 italic">{line}</span>;
    }
    // Tokenize safely without corrupting HTML attributes
    const tokens = line.split(/(\bexport const\b|\bconst\b|".*?"|\btrue\b|\bfalse\b)/g);
    return tokens.map((tok, i) => {
      if (tok === "export const" || tok === "const") {
        return (
          <span key={i} className="text-[#10B981] font-bold">
            {tok}
          </span>
        );
      }
      if (tok.startsWith('"') && tok.endsWith('"')) {
        return (
          <span key={i} className="text-amber-300">
            {tok}
          </span>
        );
      }
      if (tok === "true" || tok === "false") {
        return (
          <span key={i} className="text-emerald-400 font-bold">
            {tok}
          </span>
        );
      }
      return <span key={i}>{tok}</span>;
    });
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden bg-[#09152B] border border-white/10 shadow-2xl backdrop-blur-xl text-left select-text">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#10203F] border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]"></div>
          <span className="ml-1.5 text-[10px] font-mono text-white/60 flex items-center gap-1">
            <Terminal className="w-3 h-3 text-[#10B981]" />
            risna@uwu: ~
          </span>
        </div>

        {/* Tab Switcher & Copy */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center rounded-lg bg-[#071124] p-0.5 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab("profile")}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                activeTab === "profile"
                  ? "bg-[#065F46] text-white font-bold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              risna.ts
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("stack")}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                activeTab === "stack"
                  ? "bg-[#065F46] text-white font-bold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              stack.ts
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("award")}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                activeTab === "award"
                  ? "bg-[#065F46] text-white font-bold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              awards.json
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="p-1 rounded text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Copy code"
            aria-label="Copy code to clipboard"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Terminal Code Body with Line Numbers */}
      <div className="p-3.5 font-mono text-[11px] leading-relaxed overflow-x-auto text-blue-200 max-h-[210px] scrollbar-thin">
        <pre className="text-white/90">
          <code>
            {currentCode.split("\n").map((line, i) => (
              <div key={i} className="flex">
                <span className="w-5 shrink-0 text-white/25 select-none text-right pr-2">
                  {i + 1}
                </span>
                <span className="flex-1 whitespace-pre">{renderHighlightedLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Terminal Bottom Status Bar */}
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#071124] border-t border-white/10 text-[9px] font-mono text-white/50">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>TypeScript 5.8 · Ready</span>
        </span>
        <span className="text-[#10B981]">UTF-8 · LF</span>
      </div>
    </div>
  );
}
