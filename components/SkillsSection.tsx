"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Code2,
  Briefcase,
  Layers,
  Server,
  Database,
  Cpu,
  Smartphone,
  Palette,
  Terminal,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Award,
  ChevronRight,
  Shield,
  FileText,
  Star,
} from "lucide-react";
import Card3D from "./Card3D";
import ScrollReveal from "./ScrollReveal";

interface SkillItem {
  name: string;
  category: string;
  iconName?: string;
  logoUrl?: string;
}

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  tag: string;
  badge?: string;
  points: string[];
}

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<"skills" | "experience">("skills");
  const [activeCategory, setActiveCategory] = useState<string>("Frontend");

  const skillCategories = [
    { id: "Frontend", label: "Frontend", icon: Layers, count: 9 },
    { id: "Backend", label: "Backend", icon: Server, count: 5 },
    { id: "Database", label: "Database", icon: Database, count: 4 },
    { id: "AI/ML", label: "AI / ML", icon: Cpu, count: 2 },
    { id: "Mobile", label: "Mobile", icon: Smartphone, count: 2 },
    { id: "Design", label: "Design", icon: Palette, count: 2 },
    { id: "Other", label: "Tools & Languages", icon: Terminal, count: 9 },
  ];

  const allSkills: Record<string, SkillItem[]> = {
    Frontend: [
      { name: "React", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "TypeScript", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "JavaScript", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "HTML", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Tailwind CSS", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Bootstrap", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
      { name: "React Native", category: "FRONTEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    ],
    Backend: [
      { name: "Node.js", category: "BACKEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express", category: "BACKEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "Django", category: "BACKEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
      { name: "PHP", category: "BACKEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
      { name: "Firebase", category: "BACKEND", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    ],
    Database: [
      { name: "MongoDB", category: "DATABASE", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", category: "DATABASE", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", category: "DATABASE", logoUrl: "/images/mysql.svg" },
      { name: "Firestore", category: "DATABASE", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    ],
    "AI/ML": [
      { name: "PyTorch", category: "AI/ML", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", category: "AI/ML", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
    ],
    Mobile: [
      { name: "React Native", category: "MOBILE", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Flutter", category: "MOBILE", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    ],
    Design: [
      { name: "Photoshop", category: "DESIGN", logoUrl: "/images/photoshop.webp" },
      { name: "Canva", category: "DESIGN", logoUrl: "/images/canva.webp" },
    ],
    Other: [
      { name: "Python", category: "LANGUAGE", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "Java", category: "LANGUAGE", logoUrl: "/images/java.png" },
      { name: "C", category: "LANGUAGE", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
      { name: "Android Studio", category: "IDE & TOOLS", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg" },
      { name: "Git", category: "VERSION CONTROL", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", category: "DEVELOPER TOOLS", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "VS Code", category: "EDITOR", logoUrl: "/images/vscode.png" },
      { name: "Postman", category: "API TESTING", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "Figma", category: "UI/UX DESIGN", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    ],
  };

  const experiences: ExperienceItem[] = [
    {
      role: "Social Media Manager & Developer",
      company: "Merit Education Consultancy",
      period: "Jun 2026 - Oct 2026",
      tag: "Web Development & Digital Marketing",
      badge: "Web, CRM & Meta Ads",
      points: [
        "Developed a responsive website to enhance the consultancy's digital presence and accessibility of educational services.",
        "Built a Customer Relationship Management (CRM) system to streamline student inquiry management and lead tracking.",
        "Designed social media content and promotional materials while maintaining consistent brand identity.",
        "Managed Meta advertising campaigns to support lead generation, audience engagement and student outreach.",
      ],
    },
    {
      role: "Freelance Graphic Designer",
      company: "Fiverr",
      period: "May 2023 - Present",
      tag: "Design & Marketing",
      badge: "4.8★ Client Rating",
      points: [
        "Delivered 20+ branding assets, social media graphics, marketing banners, and digital illustrations for international clients.",
        "Maintained a 4.8★ rating with high on-time delivery rates and strong customer retention.",
        "Applied creative typography, brand identity guidelines, and visual hierarchy principles in all deliverables.",
      ],
    },
    {
      role: "Active Member",
      company: "Cyber Security Hub (CSH) – Uva Wellassa University",
      period: "Apr 2024 - Present",
      tag: "Cybersecurity & Community",
      badge: "Google.org Supported",
      points: [
        "Participated in university-wide cybersecurity awareness initiatives, technical workshops, and defensive drills.",
        "Collaborated on practical cybersecurity topics: vulnerability assessment, secure API practices, and threat awareness.",
        "Supported student community technical sessions and cyber defense competitions.",
      ],
    },
    {
      role: "Editor in Chief",
      company: "UGSSA-Nintavur (Undergraduates' Social Service Association)",
      period: "2024 - Present",
      tag: "Editorial & Leadership",
      badge: "Executive Role",
      points: [
        "Leading the editorial board and overseeing the creative publication process for university student outreach materials.",
        "Managing content strategy, review cycles, and official public association releases.",
        "Directing junior editors and designers in delivering high-quality annual publications and social impact reports.",
      ],
    },
    {
      role: "Editor",
      company: "FOSS Community UWU",
      period: "Jul 2024 - Present",
      tag: "Open Source & Tech",
      badge: "Open Source",
      points: [
        "Designing visual promotional collateral, banners, and technical guides for open-source software initiatives.",
        "Assisting in documentation and publication reviews for university-wide FOSS workshops and hackathons.",
        "Advocating for modern open-source toolchains, Linux adoption, and developer collaboration on campus.",
      ],
    },
  ];

  const currentSkills = allSkills[activeCategory] || allSkills.Frontend;

  return (
    <section id="skills" className="py-24 sm:py-28 bg-[#F6F8FC] relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#065F46]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#1E3A8A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#065F46]">
              <Sparkles className="w-3.5 h-3.5" />
              EXPERTISE &amp; BACKGROUND
            </span>
            <h2 className="mt-3 font-display text-5xl sm:text-6xl uppercase tracking-tight text-[#09152B]">
              Skills &amp; Experience
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525252] leading-relaxed">
              Technical expertise, developer toolchains, and hands-on leadership &amp; academic experience.
            </p>

            {/* Mode Switcher Pill */}
            <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-xs">
              <button
                type="button"
                onClick={() => setActiveTab("skills")}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeTab === "skills"
                    ? "bg-[#09152B] text-white shadow-sm"
                    : "text-[#6B6B6B] hover:text-[#09152B]"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Skills</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("experience")}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeTab === "experience"
                    ? "bg-[#09152B] text-white shadow-sm"
                    : "text-[#6B6B6B] hover:text-[#09152B]"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Experience</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Tab 1: Interactive Categorized Skills */}
        {activeTab === "skills" && (
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            {/* Left Category Selector */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              {skillCategories.map((cat) => {
                const IconComponent = cat.icon;
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`group relative flex items-center justify-between gap-2.5 lg:gap-3 px-3.5 py-2.5 lg:px-5 lg:py-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer whitespace-nowrap lg:whitespace-normal shrink-0 lg:shrink select-none ${
                      isSelected
                        ? "bg-[#09152B] text-white border-[#09152B] shadow-[0_8px_25px_rgba(20,20,20,0.18)] scale-[1.01]"
                        : "bg-white/95 text-[#4A4A4A] border-[#E2E8F0] hover:border-[#065F46]/40 hover:bg-white hover:translate-x-1 shadow-xs"
                    }`}
                  >
                    {/* Active Accent Bar on left */}
                    {isSelected && (
                      <span className="hidden lg:block absolute left-0 top-3 bottom-3 w-1.5 rounded-r-full bg-[#065F46]" />
                    )}

                    <div className="flex items-center gap-2.5 lg:gap-3.5">
                      <div
                        className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isSelected
                            ? "bg-white/15 text-white shadow-xs"
                            : "bg-[#F6F8FC] text-[#065F46] group-hover:bg-[#065F46]/10 group-hover:scale-105"
                        }`}
                      >
                        <IconComponent className="w-4 h-4 lg:w-5 lg:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm lg:text-[15px] font-bold tracking-tight">{cat.label}</p>
                        <p
                          className={`text-[10px] uppercase tracking-wider font-semibold mt-0.5 ${
                            isSelected ? "text-white/70" : "text-[#8A8A8A]"
                          }`}
                        >
                          {cat.count} Technologies
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-300 hidden sm:block ${
                        isSelected
                          ? "text-[#10B981] translate-x-1"
                          : "text-[#C4C4C4] group-hover:text-[#09152B] group-hover:translate-x-1"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Skills Grid with 3D Tilt Cards */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-4.5">
                {currentSkills.map((skill, idx) => (
                  <ScrollReveal key={`${skill.name}-${idx}`} delay={idx * 30} direction="up">
                    <Card3D maxTilt={7} className="h-full">
                      <div className="h-full group relative rounded-2xl sm:rounded-3xl bg-white border border-[#E2E8F0] p-5 sm:p-5.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_16px_36px_rgba(6,95,70,0.12)] hover:border-[#065F46]/50 hover:-translate-y-1.5 transition-all duration-300 flex items-center gap-4 overflow-hidden cursor-default">
                        {/* Subtle Corner Ambient Glow on hover */}
                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#065F46]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        {/* Logo Box */}
                        <div className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#F6F8FC] border border-[#E2E8F0] flex items-center justify-center p-3 shrink-0 group-hover:scale-110 group-hover:border-[#065F46]/30 group-hover:bg-white transition-all duration-300 shadow-xs">
                          {skill.logoUrl ? (
                            <Image
                              src={skill.logoUrl}
                              alt={skill.name}
                              width={36}
                              height={36}
                              className="object-contain max-h-8 max-w-8 transition-transform duration-300"
                              unoptimized={skill.logoUrl.startsWith("http")}
                            />
                          ) : (
                            <Code2 className="w-6 h-6 text-[#065F46]" />
                          )}
                        </div>

                        {/* Text info */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A8A8A] truncate">
                              {skill.category}
                            </span>
                          </div>
                          <h4 className="text-[15px] sm:text-base font-bold text-[#09152B] group-hover:text-[#065F46] transition-colors truncate tracking-tight">
                            {skill.name}
                          </h4>
                        </div>
                      </div>
                    </Card3D>
                  </ScrollReveal>
                ))}
              </div>

              {/* Sub-note */}
              <div className="mt-8 p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <span className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#525252]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Production-proven toolchains and modern development workflows.</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#065F46]/10 text-[#065F46] border border-[#065F46]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#065F46] animate-pulse" />
                  Active Stack
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Hands-on Experience & Leadership */}
        {activeTab === "experience" && (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
            {experiences.map((exp, idx) => (
              <ScrollReveal key={exp.company} delay={idx * 80} direction="up" className="h-full">
                <Card3D maxTilt={6} className="h-full">
                  <div className="h-full rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                    <div>
                      {/* Top Header */}
                      <div className="flex items-start justify-between gap-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#065F46] bg-[#065F46]/10 px-3 py-1 rounded-full">
                          {exp.tag}
                        </span>
                        <span className="text-xs font-semibold text-[#8A8A8A]">{exp.period}</span>
                      </div>

                      {/* Role & Company */}
                      <h3 className="mt-4 text-xl font-bold text-[#09152B] leading-snug">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#525252]">{exp.company}</p>

                      {/* Points */}
                      <ul className="mt-5 space-y-2.5">
                        {exp.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#065F46] shrink-0 mt-2" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Badge */}
                    {exp.badge && (
                      <div className="mt-6 pt-4 border-t border-[#F0ECE7] flex items-center justify-between text-xs font-medium text-[#8A8A8A]">
                        <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Verified Contribution</span>
                        </span>
                        <span className="font-bold text-[#09152B] text-[11px] bg-[#F6F8FC] border border-[#E2E8F0] px-2.5 py-0.5 rounded-md">
                          {exp.badge}
                        </span>
                      </div>
                    )}
                  </div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
