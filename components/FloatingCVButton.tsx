"use client";

import React, { useState, useEffect } from "react";
import { FileDown } from "lucide-react";

export default function FloatingCVButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal button starting from the 2nd section (after hero is scrolled past)
      const threshold = typeof window !== "undefined" ? Math.max(450, window.innerHeight * 0.65) : 500;
      setVisible(window.scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      aria-label="Download Curriculum Vitae"
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-7 lg:right-8 z-40 transition-all duration-500 ease-out ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <a
        href="/Fathima_Risna_CV.pdf"
        download="Fathima_Risna_CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download CV"
        title="Download Fathima Risna's CV"
        className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-gradient-to-r from-[#09152B] to-[#1E3A8A] hover:from-[#065F46] hover:to-[#047857] text-white text-[11px] sm:text-[13px] font-bold tracking-[0.12em] sm:tracking-[0.14em] uppercase shadow-[0_8px_25px_rgba(9,21,43,0.45)] hover:shadow-[0_12px_32px_rgba(6,95,70,0.6)] border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer select-none"
      >
        <FileDown className="w-4 h-4 text-white shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
        <span>DOWNLOAD CV</span>
      </a>
    </aside>
  );
}
