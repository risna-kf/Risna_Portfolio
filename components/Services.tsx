"use client";

import React from "react";
import { CheckCircle2, Star } from "lucide-react";
import Card3D from "./Card3D";
import ScrollReveal from "./ScrollReveal";

export default function Services() {
  const capabilities = [
    {
      num: "01",
      title: "Product & UI/UX Design",
      desc: "Clean, conversion-focused interfaces and user journeys crafted from wireframes to pixel-accurate prototypes.",
      bullets: [
        "User Flows & Wireframes",
        "High-Fidelity UI & Design Systems",
        "Interactive Motion & Prototypes",
      ],
    },
    {
      num: "02",
      title: "Next.js & Full-Stack Engineering",
      desc: "Fast, robust web applications built with modern React 19, TypeScript, App Router, and scalable backend APIs.",
      bullets: [
        "Next.js App Router & Vite",
        "Node.js & Express / Django APIs",
        "PostgreSQL, Prisma & Neon DB",
      ],
    },
    {
      num: "03",
      title: "Mobile App Development",
      desc: "Cross-platform iOS & Android mobile applications engineered with React Native, Expo, and real-time cloud data.",
      bullets: [
        "React Native & Expo Ecosystem",
        "NativeWind & Fluid Mobile UX",
        "Firebase & Offline Data Sync",
      ],
    },
    {
      num: "04",
      title: "AI Systems & Cloud Security",
      desc: "Intelligent agentic workflows, conversational LLMs, role-based access control, and robust cloud deployments.",
      bullets: [
        "Google Gemini & AI Integration",
        "Role-Based Access Control (RBAC)",
        "Azure Cloud & Secure Architectures",
      ],
    },
  ];

  const reviews = [
    {
      quote:
        "The ACGS admissions and academic management platform exceeded our expectations. The student inquiry workflows and role-based administrative control made institutional operations seamless and highly efficient.",
      author: "Academic Affairs Director",
      role: "Australian College of Graduate Studies (ACGS)",
      initials: "AC",
    },
    {
      quote:
        "Integrating Google Gemini AI with grocery inventory and recipe planning was a game changer for our customers. The mobile and web experiences are fast, intuitive, and expertly delivered.",
      author: "Product Lead",
      role: "MKB-Smart & MKB Store",
      initials: "MK",
    },
    {
      quote:
        "Completely transformed our online service management. Appointment bookings increased noticeably, and the mobile speed, clean backend APIs, and UI are top tier.",
      author: "Tech Lead & Collaborator",
      role: "UWU Tech Hub & Community Peer",
      initials: "TL",
    },
  ];

  return (
    <section id="services" className="py-24 sm:py-28 bg-[#09152B] text-white overflow-hidden relative">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header with ScrollReveal */}
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#10B981]">
                Capabilities
              </span>
              <h2 className="mt-3 font-display text-5xl sm:text-6xl uppercase tracking-tight">
                What I Deliver
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-white/70 leading-relaxed font-normal">
              Focused, end-to-end execution—from visual direction and interactive prototyping to production Next.js deployment.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Bento Capability Cards with 3D Tilt & ScrollReveal */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap, idx) => (
            <ScrollReveal key={cap.num} delay={idx * 80} direction="up" className="h-full">
              <Card3D maxTilt={8} className="h-full">
                <div className="h-full group rounded-3xl bg-[#10203F] border border-white/10 hover:border-[#10B981] p-7 flex flex-col justify-between transition-colors duration-300 shadow-xl">
                  <div>
                    <div className="font-display text-4xl text-[#10B981] group-hover:scale-110 transition-transform origin-left">
                      {cap.num}
                    </div>
                    <h3 className="mt-4 text-xl font-bold tracking-tight text-white group-hover:text-[#10B981] transition-colors">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70 font-normal">
                      {cap.desc}
                    </p>
                  </div>

                  <ul className="mt-7 pt-5 border-t border-white/10 space-y-2.5">
                    {cap.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs font-medium text-white/85">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card3D>
            </ScrollReveal>
          ))}
        </div>

        {/* Client Feedback / Google Reviews Subsection with 3D Tilt & ScrollReveal */}
        <div className="mt-16 pt-14 border-t border-white/10">
          <ScrollReveal direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#10B981]">
                  Client Feedback
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl uppercase tracking-tight">
                  Google Reviews
                </h3>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75">
                <div className="flex items-center gap-0.5 text-[#10B981]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="ml-1">5.0 Star Verified Client Reviews</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Reviews Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev, i) => (
              <ScrollReveal key={i} delay={i * 90} direction="up" className="h-full">
                <Card3D maxTilt={6} className="h-full">
                  <blockquote className="h-full rounded-3xl bg-[#10203F] border border-white/10 p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-white/20 transition-all shadow-xl">
                    <p className="text-sm sm:text-base leading-relaxed text-white/85 italic">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                    <footer className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#065F46] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm">
                          {rev.initials}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{rev.author}</div>
                          <div className="text-xs text-white/60">{rev.role}</div>
                        </div>
                      </div>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/75 shrink-0">
                        Google Review
                      </span>
                    </footer>
                  </blockquote>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
