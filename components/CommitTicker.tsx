"use client";

import React from "react";
import { GitCommit, GitBranch, Terminal } from "lucide-react";

const commits = [
  { repo: "acgs-platform", msg: "integrated student admission RBAC & audit logging", tag: "v1.4", time: "recently" },
  { repo: "mkb-smart", msg: "fuzzy ingredient matching with Google Gemini API", tag: "ai-v2", time: "recently" },
  { repo: "serendip-waves", msg: "optimized cruise booking state & mongo pipeline", tag: "v1.1", time: "recently" },
  { repo: "garagecore", msg: "multi-vehicle workflow & PDF invoice generator", tag: "saas-beta", time: "recently" },
  { repo: "playchrono", msg: "real-time sports ground slot reservation & nativewind", tag: "mobile-v1", time: "recently" },
  { repo: "uwu-cyber", msg: "1st Runner-Up · Cybersecurity 2025 award benchmarked", tag: "honor", time: "2025" },
];

export default function CommitTicker() {
  return (
    <div className="w-full bg-[#09152B] py-3 overflow-hidden border-y border-white/10 select-none text-white">
      <div className="flex w-max items-center gap-8 animate-marquee" style={{ animationDuration: "30s" }}>
        {/* First repetition */}
        {commits.map((c, i) => (
          <div key={`commit-1-${i}`} className="flex items-center gap-2.5 font-mono text-[11px] shrink-0">
            <span className="flex items-center gap-1 text-[#10B981] font-bold">
              <GitCommit className="w-3.5 h-3.5" />
              {c.repo}:
            </span>
            <span className="text-white/85">{c.msg}</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-white/75">{c.tag}</span>
            <span className="text-white/30">·</span>
          </div>
        ))}

        {/* Second repetition */}
        {commits.map((c, i) => (
          <div key={`commit-2-${i}`} className="flex items-center gap-2.5 font-mono text-[11px] shrink-0">
            <span className="flex items-center gap-1 text-[#10B981] font-bold">
              <GitCommit className="w-3.5 h-3.5" />
              {c.repo}:
            </span>
            <span className="text-white/85">{c.msg}</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-white/75">{c.tag}</span>
            <span className="text-white/30">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
