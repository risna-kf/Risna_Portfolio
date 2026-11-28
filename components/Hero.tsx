"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Sparkles, Code, Quote, FileDown, Mail, Github, Linkedin } from "lucide-react";
import Navbar from "./Navbar";
import ThreeScene from "./ThreeScene";
import Card3D from "./Card3D";
import LiveTerminal from "./LiveTerminal";
import LiveClock from "./LiveClock";

export default function Hero() {
  const words = ["DESIGN", "DEVELOP", "LAUNCH"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [rightPanelMode, setRightPanelMode] = useState<"terminal" | "review">("terminal");

  // Mouse Parallax coordinates for 3D depth
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Cycle headline words
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isPaused, words.length]);

  // Rotating roles for status badge
  const roles = [
    "Open to Software Development & Full Stack Roles",
    "Open to Software Engineering Internship Opportunities",
    "Full-Stack Web Engineering (React 19, Next.js, Node.js)",
    "AI-Powered Solutions & Cross-Platform Mobile Apps",
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3500);
    return () => clearInterval(roleInterval);
  }, [roles.length]);

  const currentWord = words[currentWordIndex];

  return (
    <section className="relative w-full min-h-[100svh] lg:min-h-[760px] lg:h-[100svh] lg:max-h-[920px] bg-white overflow-hidden flex flex-col">
      {/* Desktop Split Background */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <div className="absolute inset-y-0 left-0 w-1/2 hero-navy-gradient"></div>
        <div className="absolute inset-y-0 right-0 w-1/2 bg-white"></div>
      </div>

      {/* Interactive 3D Three.js Ambient Scene */}
      <ThreeScene />

      {/* Center Editorial Portrait Cutout - RAISED & ENLARGED */}
      <div className="hidden lg:flex absolute inset-0 items-end justify-center pointer-events-none z-10">
        <div
          className="relative w-[min(38vw,500px)] h-[88%] max-h-[720px] xl:w-[520px] xl:h-[89%] xl:max-h-[740px] transition-transform duration-200 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * 10}px, ${mousePos.y * 6}px, 0) rotateY(${mousePos.x * 2}deg) rotateX(${-mousePos.y * 2}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div className="relative w-full h-full pointer-events-auto">
            <Image
              src="/images/fathima-risna-portrait.png"
              alt="Fathima Risna portrait"
              fill
              priority
              sizes="(max-width: 1280px) 38vw, 520px"
              className="object-contain object-bottom select-none drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-20 mx-auto max-w-[1440px] w-full h-full px-4 sm:px-8 lg:px-12 py-4 sm:py-5 lg:py-6 flex flex-col justify-between flex-1">
        {/* Header / Navbar */}
        <Navbar />

        {/* Mobile & Tablet Portrait Card */}
        <div className="lg:hidden mt-5 relative w-full max-w-[540px] mx-auto aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-[#1E3A8A] to-[#060E20]">
          <Image
            src="/images/fathima-risna-portrait.png"
            alt="Fathima Risna portrait"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-contain object-bottom"
          />
        </div>

        {/* Middle Hero Content: 12-Column Grid with Center Space Left Free for Portrait */}
        <div className="my-auto py-5 lg:py-0 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Left Column: Columns 1-5 (Sharp-Edged Rectangular Hero Container - NOT CURVED EDGES) */}
          <div className="min-w-0 lg:col-span-5 xl:col-span-5 w-full max-w-full sm:max-w-[540px] lg:max-w-[440px] xl:max-w-[480px] mx-auto lg:mx-0 rounded-none hero-mobile-navy border border-white/20 shadow-[0_20px_50px_rgba(7,17,36,0.3)] p-5 sm:p-7 lg:p-7 xl:p-8 text-white z-20 lg:-translate-x-4 xl:-translate-x-6 h-auto flex flex-col justify-between">
            {/* Top Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-black/25 backdrop-blur-xs border border-white/20 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-white mb-4 shadow-xs self-start">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse shrink-0"></span>
              <span className="truncate">{roles[currentRoleIndex]}</span>
            </div>

            <div className="flex items-center gap-2">
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-white/90">
                Hello, I&apos;m
              </p>
              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                aria-label={isPaused ? "Resume headline rotation" : "Pause headline rotation"}
                className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/15 hover:bg-white/30 text-white transition-colors cursor-pointer"
                title={isPaused ? "Play animation" : "Pause animation"}
              >
                {isPaused ? (
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                ) : (
                  <Pause className="w-2.5 h-2.5 fill-current" />
                )}
              </button>
            </div>

            {/* Display Name */}
            <h1 className="mt-2 font-display text-[clamp(2.6rem,4.4vw,4.3rem)] leading-[0.92] tracking-tight uppercase drop-shadow-sm select-none">
              <span className="block">Fathima</span>
              <span className="block">Risna</span>
            </h1>

            {/* Sub-headline */}
            <p className="mt-2.5 text-sm sm:text-base xl:text-lg font-bold text-white tracking-tight">
              Software Engineer &amp; Full Stack Developer
            </p>

            {/* Bio Description */}
            <p className="mt-3 text-xs sm:text-[13px] xl:text-sm text-white/90 leading-relaxed font-normal">
              Passionate about building reliable web applications and crafting intuitive digital experiences through modern full-stack architectures and disciplined engineering methodologies.
            </p>

            {/* 3 CTAs */}
            <div className="mt-5 sm:mt-6 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#09152B] hover:bg-[#09152B] hover:text-white px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-all shadow-sm hover:shadow-lg hover:-translate-y-0.5"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="/Fathima_Risna_CV.pdf"
                  download="Fathima_Risna_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white px-4.5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </a>
              </div>
              <div className="flex items-center">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-all hover:-translate-y-0.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact Me</span>
                </Link>
              </div>
            </div>

            {/* Connect Row */}
            <div className="mt-5 pt-4 border-t border-white/20 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="text-white/80 font-bold tracking-wider text-[11px] uppercase shrink-0">
                Connect:
              </span>
              <a
                href="https://github.com/risna-kf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 hover:bg-white hover:text-[#09152B] text-white transition-all font-medium text-[11px] border border-white/15"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/fathima-risna-1040b7263/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 hover:bg-white hover:text-[#09152B] text-white transition-all font-medium text-[11px] border border-white/15"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#10B981]" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:risnakf14@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 hover:bg-white hover:text-[#09152B] text-white transition-all font-medium text-[11px] border border-white/15"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Natural grid alignment */}
          <div className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9 flex flex-col justify-between items-center lg:items-end h-full z-20">
            {/* Common Right Boundary Container for Pixel-Perfect Right-Edge Alignment */}
            <div className="w-full max-w-full sm:max-w-[540px] lg:max-w-[340px] xl:max-w-[360px] mx-auto lg:ml-auto lg:mr-0 flex flex-col justify-between items-center lg:items-end h-full">
              {/* 1. Top Right Live Clock & Full-Stack Badge */}
              <div className="flex items-center justify-between sm:justify-end flex-wrap gap-2 w-full mt-1 xl:mt-2">
                <LiveClock />
                <div className="inline-flex items-center gap-1 rounded-full bg-[#F6F8FC] border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold text-[#09152B] shadow-xs shrink-0">
                  <Sparkles className="w-3 h-3 text-[#065F46]" />
                  <span>Full-Stack Web &amp; AI</span>
                </div>
              </div>

              {/* 2 & 3. Interactive Right Switcher & Terminal Container */}
              <div className="mt-4 lg:mt-auto pt-2 lg:pt-4 flex flex-col gap-2.5 w-full relative">
                {/* 2. Header Switcher Buttons & Client Avatar Group: Right-aligned */}
                <div className="flex items-center justify-between sm:justify-end flex-wrap gap-2 w-full">
                  {/* Switcher Toggle */}
                  <div className="flex items-center rounded-full bg-[#F6F8FC] border border-[#E2E8F0] p-0.5 shadow-xs">
                    <button
                      type="button"
                      onClick={() => setRightPanelMode("terminal")}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        rightPanelMode === "terminal"
                          ? "bg-[#09152B] text-white shadow-xs"
                          : "text-[#64748B] hover:text-[#09152B]"
                      }`}
                    >
                      <Code className="w-3 h-3" />
                      <span>Live Terminal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRightPanelMode("review")}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        rightPanelMode === "review"
                          ? "bg-[#09152B] text-white shadow-xs"
                          : "text-[#64748B] hover:text-[#09152B]"
                      }`}
                    >
                      <Quote className="w-3 h-3" />
                      <span>Client Review</span>
                    </button>
                  </div>

                  {/* Avatar Stack */}
                  <div className="flex items-center -space-x-1 shrink-0">
                    <div className="w-5 h-5 rounded-full bg-[#09152B] text-white text-[7px] font-bold flex items-center justify-center ring-2 ring-white shadow-xs">
                      AC
                    </div>
                    <div className="w-5 h-5 rounded-full bg-[#1E3A8A] text-white text-[7px] font-bold flex items-center justify-center ring-2 ring-white shadow-xs">
                      MR
                    </div>
                    <div className="w-5 h-5 rounded-full bg-[#065F46] text-white text-[7px] font-bold flex items-center justify-center ring-2 ring-white shadow-xs">
                      UW
                    </div>
                    <div className="w-5 h-5 rounded-full bg-[#09152B] text-white text-[7px] font-bold flex items-center justify-center ring-2 ring-white shadow-xs">
                      +4
                    </div>
                  </div>
                </div>

                {/* 3. Terminal Code Window Container / Review Card */}
                <div className="w-full">
                  {rightPanelMode === "terminal" ? (
                    <div className="animate-fadeIn w-full">
                      <LiveTerminal />
                    </div>
                  ) : (
                    <div className="animate-fadeIn w-full">
                      <Card3D maxTilt={8}>
                        <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] p-4 shadow-xl text-[#09152B]">
                          <p className="text-[11px] text-[#475569] leading-relaxed italic">
                            &ldquo;The ACGS admissions and academic management platform streamlined our student inquiry workflows and administrative access control with exceptional precision.&rdquo;
                          </p>
                          <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between">
                            <div>
                              <p className="text-[11px] font-bold text-[#09152B]">Australian College of Grad Studies</p>
                              <p className="text-[9px] text-[#64748B]">Higher Education Platform (ACGS)</p>
                            </div>
                            <span className="text-[9px] font-semibold text-[#065F46] uppercase tracking-wider">
                              Client Review
                            </span>
                          </div>
                        </div>
                      </Card3D>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
