"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, Trophy, Brain, Cloud, ShieldCheck, ExternalLink, X, CheckCircle, Sparkles, Cpu, ChevronLeft, ChevronRight } from "lucide-react";
import Card3D from "./Card3D";
import ScrollReveal from "./ScrollReveal";

interface CertificateStage {
  label: string;
  title: string;
  date: string;
  image: string;
  credentialCode: string;
  description: string;
}

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  icon: "Trophy" | "Brain" | "Cloud" | "ShieldCheck" | "Sparkles" | "Cpu";
  image: string;
  description: string;
  credentialCode?: string;
  stages?: CertificateStage[];
}

const certificates: Certificate[] = [
  {
    id: "cyber-2025",
    title: "First Runner-Up – Cybersecurity Competition 2025",
    issuer: "Cybersecurity Hub, UWU (Supported by Google.org)",
    date: "2025",
    badge: "2025",
    icon: "Trophy",
    image: "/images/cybersecurity-award-2025.jpg",
    description:
      "Awarded First Runner-Up in the university-wide cybersecurity competition supported by Google.org, demonstrating practical proficiency in vulnerability assessment, threat mitigation, and secure systems architecture.",
  },
  {
    id: "sliit-aiml-engineer",
    title: "AI/ML Engineer - Stage 3",
    issuer: "SLIIT (Centre for Open and Distance Education, Faculty of Computing)",
    date: "Dec 2026",
    badge: "Dec 2026",
    icon: "Brain",
    image: "/images/cert-sliit-aiml-stage3.jpg",
    credentialCode: "zh8bcsnsri",
    description:
      "Certificate of Completion for AI/ML Engineer - Stage 3 conducted by the Centre for Open and Distance Education, Faculty of Computing, SLIIT.",
    stages: [
      {
        label: "Stage 3",
        title: "AI/ML Engineer - Stage 3",
        date: "Dec 2026",
        image: "/images/cert-sliit-aiml-stage3.jpg",
        credentialCode: "zh8bcsnsri",
        description:
          "Certificate of Completion for AI/ML Engineer - Stage 3 conducted by the Centre for Open and Distance Education, Faculty of Computing, SLIIT.",
      },
      {
        label: "Stage 2",
        title: "AI/ML Engineer - Stage 2",
        date: "Dec 2026",
        image: "/images/cert-sliit-aiml-stage2.jpg",
        credentialCode: "n3mrop9ipt",
        description:
          "Certificate of Completion for AI/ML Engineer - Stage 2 conducted by the Centre for Open and Distance Education, Faculty of Computing, SLIIT.",
      },
      {
        label: "Stage 1",
        title: "AI/ML Engineer - Stage 1",
        date: "Nov 2026",
        image: "/images/cert-sliit-aiml-stage1.jpg",
        credentialCode: "hlqtq90dqh",
        description:
          "Certificate of Completion for AI/ML Engineer - Stage 1 conducted by the Centre for Open and Distance Education, Faculty of Computing, SLIIT.",
      },
    ],
  },
  {
    id: "ai-fundamentals",
    title: "AI Fundamentals",
    issuer: "LEARN (Supported by Google.org & AVPN)",
    date: "2025",
    badge: "2025",
    icon: "Brain",
    image: "/images/cert-ai-fundamentals.jpg",
    description:
      "Comprehensive certification covering modern Artificial Intelligence fundamentals, machine learning models, neural workflows, and ethical generative AI applications.",
  },
  {
    id: "azure-cloud",
    title: "Cloud Computing – Microsoft Azure",
    issuer: "SysCare IT Solutions",
    date: "Feb 2025",
    badge: "Feb 2025",
    icon: "Cloud",
    image: "/images/cert-cloud-computing.jpg",
    description:
      "Specialized training in Microsoft Azure cloud infrastructure, virtual network architecture, cloud storage provisioning, and secure DevOps deployment pipelines.",
  },
  {
    id: "ethical-hacking",
    title: "Cybersecurity & Ethical Hacking Essentials",
    issuer: "SysCare IT Solutions",
    date: "Feb 2025",
    badge: "Feb 2025",
    icon: "ShieldCheck",
    image: "/images/cert-cybersecurity-webinar.jpg",
    description:
      "Core training in ethical hacking methodologies, penetration testing principles, network traffic analysis, and full-stack web vulnerability countermeasures.",
  },
  {
    id: "genai-studio",
    title: "Introduction to Generative AI Studio",
    issuer: "Google Cloud & Simplilearn SkillUp",
    date: "Nov 2026",
    badge: "Nov 2026",
    icon: "Sparkles",
    image: "/images/cert-genai-studio.jpg",
    credentialCode: "11083051",
    description:
      "Declaration of Completion for Google Cloud's Generative AI Studio on Simplilearn. Validates practical expertise in generative AI prototyping, foundation models, prompt engineering, and enterprise AI workflows.",
  },
  {
    id: "ml-python",
    title: "Machine Learning Using Python",
    issuer: "Simplilearn SkillUp",
    date: "Nov 2026",
    badge: "Nov 2026",
    icon: "Cpu",
    image: "/images/cert-ml-python.jpg",
    credentialCode: "11078946",
    description:
      "Certified completion of Machine Learning Using Python covering supervised and unsupervised learning algorithms, regression, classification, pipelines, and model evaluation metrics.",
  },
  {
    id: "intro-cloud",
    title: "Introduction to Cloud Computing",
    issuer: "Simplilearn SkillUp",
    date: "Nov 2026",
    badge: "Nov 2026",
    icon: "Cloud",
    image: "/images/cert-intro-cloud.jpg",
    credentialCode: "11087148",
    description:
      "Foundational certification covering global cloud architecture principles, virtualization, IaaS/PaaS/SaaS deployment models, and cloud infrastructure security.",
  },
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeStageIdx, setActiveStageIdx] = useState<Record<string, number>>({});

  const getStageIndex = (cert: Certificate) => activeStageIdx[cert.id] ?? 0;

  const stepStage = (
    e: React.MouseEvent,
    cert: Certificate,
    delta: number
  ) => {
    e.stopPropagation();
    const total = cert.stages?.length ?? 0;
    if (total <= 1) return;
    setActiveStageIdx((prev) => {
      const current = prev[cert.id] ?? 0;
      const next = (current + delta + total) % total;
      return { ...prev, [cert.id]: next };
    });
  };

  const getIcon = (type: Certificate["icon"]) => {
    switch (type) {
      case "Trophy":
        return <Trophy className="w-5 h-5 text-[#065F46]" />;
      case "Brain":
        return <Brain className="w-5 h-5 text-[#065F46]" />;
      case "Cloud":
        return <Cloud className="w-5 h-5 text-[#065F46]" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-[#065F46]" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#065F46]" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-[#065F46]" />;
    }
  };

  return (
    <section id="certifications" className="py-24 sm:py-28 bg-[#F6F8FC] relative overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header Matching Screenshot Content */}
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#065F46]">
              <Sparkles className="w-3.5 h-3.5" />
              VALIDATION
            </span>
            <h2 className="mt-3 font-display text-5xl sm:text-6xl uppercase tracking-tight text-[#09152B]">
              Certifications &amp; Awards
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525252] leading-relaxed">
              Honors, technical specializations, and verified achievements.
            </p>
          </div>
        </ScrollReveal>

        {/* Certificate Cards Grid with 3D Tilt */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {certificates.map((cert, idx) => {
            const stageIdx = getStageIndex(cert);
            const activeStage = cert.stages?.[stageIdx];
            const displayTitle = activeStage ? activeStage.title : cert.title;
            const displayBadge = activeStage ? activeStage.date : cert.badge;
            const displayImage = activeStage ? activeStage.image : cert.image;
            const hasStages = (cert.stages?.length ?? 0) > 1;

            return (
            <ScrollReveal key={cert.id} delay={idx * 80} direction="up" className="h-full">
              <Card3D maxTilt={7} className="h-full">
                <div
                  onClick={() => setSelectedCert(cert)}
                  className="h-full group rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    {/* Top Row: Icon + Date Badge */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#F6F8FC] border border-[#E2E8F0] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        {getIcon(cert.icon)}
                      </div>
                      <span className="text-[11px] font-bold text-[#8A8A8A] bg-[#F6F8FC] border border-[#E2E8F0] px-3 py-1 rounded-full uppercase tracking-wider">
                        {displayBadge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-5 text-base sm:text-lg font-bold text-[#09152B] group-hover:text-[#065F46] transition-colors leading-snug">
                      {displayTitle}
                    </h3>

                    {/* Issuer */}
                    <p className="mt-2 text-xs text-[#6B6B6B] font-medium leading-relaxed">
                      {cert.issuer}
                    </p>

                    {/* Thumbnail Preview */}
                    <div className="mt-5 relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 border border-[#E2E8F0]">
                      <Image
                        src={displayImage}
                        alt={displayTitle}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#09152B] px-3 py-1 text-[11px] font-bold shadow-md">
                          <ExternalLink className="w-3 h-3 text-[#065F46]" />
                          <span>Expand</span>
                        </span>
                      </div>
                      {hasStages && cert.stages && (
                        <>
                          <button
                            type="button"
                            onClick={(e) => stepStage(e, cert, -1)}
                            aria-label="Previous stage certificate"
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#09152B]/80 hover:bg-[#065F46] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => stepStage(e, cert, 1)}
                            aria-label="Next stage certificate"
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#09152B]/80 hover:bg-[#065F46] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                          <span className="absolute bottom-2 right-2 z-10 rounded-full bg-[#09152B]/85 text-white px-2.5 py-0.5 text-[10px] font-bold tracking-wider">
                            {stageIdx + 1} / {cert.stages.length}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Bottom Action: "View Certificate" exactly as in screenshot */}
                  <div className="mt-5 pt-4 border-t border-[#F0ECE7] flex items-center justify-between text-xs font-bold text-[#09152B] group-hover:text-[#065F46] transition-colors">
                    <span className="inline-flex items-center gap-1.5">
                      <span>View Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                      <CheckCircle className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  </div>
                </div>
              </Card3D>
            </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Certificate Enlarged Lightbox Modal */}
      {selectedCert && (() => {
        const modalStageIdx = getStageIndex(selectedCert);
        const modalStage = selectedCert.stages?.[modalStageIdx];
        const modalTitle = modalStage ? modalStage.title : selectedCert.title;
        const modalDate = modalStage ? modalStage.date : selectedCert.date;
        const modalImage = modalStage ? modalStage.image : selectedCert.image;
        const modalCode = modalStage
          ? modalStage.credentialCode
          : selectedCert.credentialCode;
        const modalDescription = modalStage
          ? modalStage.description
          : selectedCert.description;
        const hasStages = (selectedCert.stages?.length ?? 0) > 1;

        return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl p-4 sm:p-8 text-[#09152B] animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate modal"
              className="absolute top-3 right-3 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/5 hover:bg-[#09152B] hover:text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Certificate High-Res Image View */}
            <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden bg-slate-100 border border-[#E6E1DB] shadow-inner">
              <Image
                src={modalImage}
                alt={modalTitle}
                fill
                className="object-contain object-center"
              />
              {hasStages && selectedCert.stages && (
                <>
                  <button
                    type="button"
                    onClick={(e) => stepStage(e, selectedCert, -1)}
                    aria-label="Previous stage certificate"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#09152B]/85 hover:bg-[#065F46] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => stepStage(e, selectedCert, 1)}
                    aria-label="Next stage certificate"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#09152B]/85 hover:bg-[#065F46] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {hasStages && selectedCert.stages && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {selectedCert.stages.map((stage, sIdx) => (
                  <button
                    key={stage.credentialCode}
                    type="button"
                    onClick={() =>
                      setActiveStageIdx((prev) => ({
                        ...prev,
                        [selectedCert.id]: sIdx,
                      }))
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      modalStageIdx === sIdx
                        ? "bg-[#065F46] text-white shadow-xs"
                        : "bg-[#F6F8FC] text-[#09152B] border border-[#E2E8F0] hover:border-[#065F46]"
                    }`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            )}

            {/* Details */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#065F46]/10 text-[#065F46] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
                  Verified Credential · {modalDate}
                </span>
                <div className="flex items-center gap-3">
                  {modalCode && (
                    <span className="text-xs font-semibold text-[#8A8A8A] bg-[#F6F8FC] border border-[#E2E8F0] px-2.5 py-0.5 rounded-md">
                      Code: {modalCode}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Authenticity Confirmed
                  </span>
                </div>
              </div>

              <h3 className="mt-3 text-2xl font-bold text-[#09152B]">
                {modalTitle}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#065F46]">
                {selectedCert.issuer}
              </p>

              <p className="mt-4 text-sm text-[#525252] leading-relaxed">
                {modalDescription}
              </p>

              <div className="mt-6 pt-4 border-t border-[#F0ECE7] flex items-center justify-between">
                <span className="text-xs text-[#8A8A8A]">
                  Fathima Risna · Computer Science &amp; Technology Portfolio
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-full bg-[#09152B] hover:bg-[#065F46] text-white px-5 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Close Viewer
                </button>
              </div>
            </div>
          </div>
        </div>
        );
      })()}
    </section>
  );
}
