"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Home, Briefcase, Award, User, Wrench, ArrowUp, Send, Code2 } from "lucide-react";

export default function FloatingDock() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <aside aria-label="Quick Actions" className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#09152B]/95 text-white backdrop-blur-xl border border-[#1D4ED8]/30 shadow-[0_12px_40px_rgba(7,17,36,0.45)] animate-fadeIn">
      {/* Home */}
      <Link
        href="#"
        className="w-8 h-8 rounded-full hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-all hover:scale-110 relative group"
        aria-label="Home"
      >
        <Home className="w-3.5 h-3.5" />
        <span className="absolute -top-8 px-2 py-0.5 rounded bg-[#071124] text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Home
        </span>
      </Link>

      {/* Work */}
      <Link
        href="#work"
        className="w-8 h-8 rounded-full hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-all hover:scale-110 relative group"
        aria-label="Work"
      >
        <Briefcase className="w-3.5 h-3.5" />
        <span className="absolute -top-8 px-2 py-0.5 rounded bg-[#071124] text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Projects
        </span>
      </Link>

      {/* Skills */}
      <Link
        href="#skills"
        className="w-8 h-8 rounded-full hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-all hover:scale-110 relative group"
        aria-label="Skills"
      >
        <Code2 className="w-3.5 h-3.5 text-[#10B981]" />
        <span className="absolute -top-8 px-2 py-0.5 rounded bg-[#071124] text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Skills
        </span>
      </Link>

      {/* Honors / Certifications */}
      <Link
        href="#certifications"
        className="w-8 h-8 rounded-full hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-all hover:scale-110 relative group"
        aria-label="Certifications"
      >
        <Award className="w-3.5 h-3.5 text-[#10B981]" />
        <span className="absolute -top-8 px-2 py-0.5 rounded bg-[#071124] text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Certificates
        </span>
      </Link>

      {/* About */}
      <Link
        href="#about"
        className="w-8 h-8 rounded-full hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-all hover:scale-110 relative group"
        aria-label="About"
      >
        <User className="w-3.5 h-3.5" />
        <span className="absolute -top-8 px-2 py-0.5 rounded bg-[#071124] text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          About
        </span>
      </Link>

      {/* Services */}
      <Link
        href="#services"
        className="w-8 h-8 rounded-full hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-all hover:scale-110 relative group"
        aria-label="Services"
      >
        <Wrench className="w-3.5 h-3.5" />
        <span className="absolute -top-8 px-2 py-0.5 rounded bg-[#071124] text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Services
        </span>
      </Link>

      <div className="w-[1px] h-4 bg-white/20 mx-0.5" />

      {/* WhatsApp / Contact Direct */}
      <Link
        href="#contact"
        className="px-2.5 h-8 rounded-full bg-[#065F46] hover:bg-[#047857] text-white flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-all hover:scale-105 shadow-sm"
      >
        <Send className="w-3 h-3" />
        <span>Inquire</span>
      </Link>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="w-8 h-8 rounded-full hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-all hover:scale-110 relative group cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span className="absolute -top-8 px-2 py-0.5 rounded bg-[#071124] text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            Top
          </span>
        </button>
      )}
    </aside>
  );
}
