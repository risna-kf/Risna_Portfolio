"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  FileDown,
  Linkedin,
  Github,
  Mail,
  Trophy,
  Code2,
  Sparkles,
  Globe,
  Smartphone,
  Layers,
  GraduationCap,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import Card3D from "./Card3D";
import ScrollReveal from "./ScrollReveal";
import CounterNumber from "./CounterNumber";

export default function About() {
  const [activeTab, setActiveTab] = useState<"pillars" | "education">("pillars");

  const coreTechnologies = [
    "React.js",
    "Next.js",
    "React Native",
    "Node.js",
    "Spring Boot",
    "Django",
    "PHP",
    "MySQL",
    "MongoDB",
    "Python",
    "Java",
    "Tailwind CSS",
  ];

  const pillars = [
    {
      title: "Web Development",
      desc: "Creating responsive, modern, and high-performance web applications with Next.js, React, and modular architectures.",
      icon: Globe,
    },
    {
      title: "Mobile App Development",
      desc: "Building cross-platform mobile solutions with React Native, Expo Router, and intuitive user interfaces.",
      icon: Smartphone,
    },
    {
      title: "Full-Stack Architecture",
      desc: "Connecting frontend interfaces with robust APIs, relational databases, and secure cloud workflows.",
      icon: Layers,
    },
  ];

  const academicStory = [
    {
      degree: "Bachelor of Science (Honours) in Computer Science and Technology",
      institution: "Uva Wellassa University of Sri Lanka",
      period: "2023 - Present",
      faculty: "Department of Computer Science and Informatics · Faculty of Applied Sciences",
      desc: "Specializing in Full-Stack Software Engineering, Data Structures, AI Applications, and Secure Systems with a consistent track record of academic excellence.",
    },
    {
      degree: "Diploma in Information Technology",
      institution: "CCS Campus, Kalmunai",
      period: "2023",
      faculty: "School of Computing & Information Systems",
      desc: "Hands-on coursework in computer programming fundamentals, database architecture, network administration, and modern software design.",
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-28 bg-white overflow-hidden relative">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#065F46]">
                <Sparkles className="w-3.5 h-3.5" />
                ABOUT ME
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl uppercase tracking-tight text-[#09152B] leading-[1.02]">
                Engineering Tomorrow&apos;s <span className="text-[#065F46]">Digital Experience.</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F8FC] border border-[#E2E8F0] px-4 py-1.5 text-xs font-bold text-[#09152B]">
                Full-Stack Developer (Web &amp; Mobile)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#065F46]/10 text-[#065F46] px-4 py-1.5 text-xs font-bold">
                B.Sc (Hons) CST
              </span>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: 3D Photo Montage & 3 Engineering Pillars */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Primary Portrait Card with 3D Tilt */}
            <ScrollReveal direction="left" delay={0}>
              <Card3D maxTilt={7}>
                <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-xl bg-[#F6F8FC] border border-[#E2E8F0]">
                  <Image
                    src="/images/fathima-risna.jpg"
                    alt="Kaldeen Fathima Risna"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                    <p className="text-xs font-bold tracking-widest uppercase text-[#10B981]">
                      Kaldeen Fathima Risna
                    </p>
                    <p className="text-sm font-medium text-white/90">
                      Uva Wellassa University of Sri Lanka
                    </p>
                  </div>
                </div>
              </Card3D>
            </ScrollReveal>

            {/* 3 Pillars Bento Stack */}
            <div className="space-y-5 sm:space-y-6">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <ScrollReveal key={pillar.title} delay={idx * 70} direction="left">
                    <Card3D maxTilt={5}>
                      <div className="p-5 sm:p-7 lg:p-8 rounded-3xl bg-[#F6F8FC] border border-[#E2E8F0] hover:border-[#065F46]/40 hover:bg-white transition-all flex items-start gap-4 sm:gap-6 shadow-xs hover:shadow-lg">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#065F46] shrink-0 shadow-xs">
                          <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-lg sm:text-2xl font-bold text-[#09152B] leading-snug tracking-tight">{pillar.title}</h4>
                          <p className="text-sm sm:text-[17px] text-[#525252] leading-relaxed mt-1.5 sm:mt-2">{pillar.desc}</p>
                        </div>
                      </div>
                    </Card3D>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Right Column: Bio Narrative, Core Tech, and Academic Story */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <ScrollReveal direction="right" delay={100}>
              {/* Highlight Subhead */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#F6F8FC] border border-[#E2E8F0] shadow-xs">
                <h3 className="text-xl sm:text-2xl font-bold text-[#09152B] leading-snug">
                  Passionate about building scalable Web &amp; Mobile digital solutions
                </h3>

                {/* Exact Bio Text from Screenshots */}
                <p className="mt-4 text-sm sm:text-base text-[#525252] leading-relaxed font-normal">
                  I&apos;m <strong className="text-[#09152B] font-semibold">Kaldeen Fathima Risna</strong>, a Computer Science &amp; Technology undergraduate at <strong className="text-[#09152B] font-semibold">Uva Wellassa University of Sri Lanka</strong>, passionate about engineering scalable, user-centric software solutions across <span className="text-[#065F46] font-medium">Full-Stack Web, Mobile, and AI-powered systems</span>.
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#525252] leading-relaxed font-normal">
                  I build end-to-end applications from responsive frontend interfaces to robust backend APIs and cross-platform mobile apps using <strong className="text-[#09152B] font-semibold">React, Next.js, Node.js, Spring Boot, Django, React Native, and modern databases</strong>. With a strong background in UI/UX design, I prioritize clean architecture, performance, and intuitive user experiences — and I am currently <span className="text-[#065F46] font-semibold underline decoration-[#065F46]/30 underline-offset-4">open to Software Engineering Internship opportunities</span>.
                </p>

                {/* Core Technologies Chips */}
                <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8A8A8A] mb-3">
                    Core Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {coreTechnologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-semibold text-[#09152B] hover:border-[#065F46] hover:text-[#065F46] transition-colors shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Animated Metrics Grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-[#F6F8FC] border border-[#E2E8F0] text-center">
                  <p className="font-display text-3xl sm:text-4xl text-[#09152B]">
                    <CounterNumber value={6} suffix="+" />
                  </p>
                  <p className="mt-1 text-[10px] sm:text-xs font-bold text-[#8A8A8A] uppercase tracking-wider">
                    Full Projects
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F6F8FC] border border-[#E2E8F0] text-center">
                  <p className="font-display text-3xl sm:text-4xl text-[#065F46]">
                    <CounterNumber value={98} suffix="%" />
                  </p>
                  <p className="mt-1 text-[10px] sm:text-xs font-bold text-[#8A8A8A] uppercase tracking-wider">
                    Code Quality
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F6F8FC] border border-[#E2E8F0] text-center">
                  <p className="font-display text-3xl sm:text-4xl text-[#09152B]">
                    1st
                  </p>
                  <p className="mt-1 text-[10px] sm:text-xs font-bold text-[#8A8A8A] uppercase tracking-wider">
                    Runner-Up &apos;25
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F6F8FC] border border-[#E2E8F0] text-center">
                  <p className="font-display text-3xl sm:text-4xl text-[#065F46]">
                    <CounterNumber value={20} suffix="+" />
                  </p>
                  <p className="mt-1 text-[10px] sm:text-xs font-bold text-[#8A8A8A] uppercase tracking-wider">
                    Client Orders
                  </p>
                </div>
              </div>

              {/* Academic Story Section */}
              <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-[#F6F8FC] border border-[#E2E8F0]">
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap className="w-5 h-5 text-[#065F46]" />
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#065F46]">
                    Academic Story
                  </span>
                </div>

                <div className="space-y-4">
                  {academicStory.map((edu, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#065F46]/40 transition-colors shadow-xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4 className="text-sm sm:text-base font-bold text-[#09152B]">
                          {edu.degree}
                        </h4>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8A8A8A]">
                          <Calendar className="w-3 h-3" />
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#065F46] mt-1">
                        {edu.institution}
                      </p>
                      <p className="text-[11px] text-[#8A8A8A] mt-0.5 font-medium">
                        {edu.faculty}
                      </p>
                      <p className="text-xs text-[#6B6B6B] leading-relaxed mt-2">
                        {edu.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs & Social Links */}
              <div className="mt-8 pt-6 border-t border-[#F0ECE7] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/Fathima_Risna_CV.pdf"
                    download="Fathima_Risna_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#09152B] hover:bg-[#065F46] text-white px-6 py-3.5 text-xs font-bold tracking-[0.1em] uppercase transition-all hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Download CV</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/fathima-risna-1040b7263/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F6F8FC] hover:bg-white text-[#09152B] px-5 py-3.5 text-xs font-bold tracking-[0.1em] uppercase transition-all hover:shadow-md hover:-translate-y-0.5"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#0077B5]" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/risna-kf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#09152B] text-white hover:bg-[#065F46] flex items-center justify-center transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer"
                  >
                    <Github className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                  <a
                    href="mailto:risnakf14@gmail.com"
                    aria-label="Email risnakf14@gmail.com"
                    className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#09152B] text-white hover:bg-[#065F46] flex items-center justify-center transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer"
                  >
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
