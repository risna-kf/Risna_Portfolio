"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, ArrowUpRight, ExternalLink, Github, Eye } from "lucide-react";
import Card3D from "./Card3D";
import ScrollReveal from "./ScrollReveal";
import ProjectModal, { ProjectData } from "./ProjectModal";

const projects: ProjectData[] = [
  {
    id: "acgs-platform",
    title: "ACGS Platform",
    domain: "acgs.edu.lk",
    category: "Full-Stack Higher Education & Admissions Platform",
    year: "2026",
    description:
      "A comprehensive higher education and admissions management platform designed and developed for the Australian College of Graduate Studies (ACGS). Streamlines digital student inquiries, application tracking, role-based access control (RBAC), transactional notifications, and exportable PDF/CSV reporting.",
    tech: ["React 19", "Vite", "Node.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma", "Neon DB"],
    image: "/images/acgs-platform-ui.jpg",
    images: [
      { src: "/images/acgs-platform-ui.jpg", caption: "Admissions & Courses Platform" },
      { src: "/images/acgs-admin-portal.jpg", caption: "Supreme Command Super Admin Portal" },
    ],
    link: "#",
    linkLabel: "Admissions Portal",
    tag: "Full-Stack Web",
  },
  {
    id: "serendip-waves",
    title: "Serendip Waves",
    domain: "serendipwaves.com",
    category: "Full-Stack Web Application & Cruise Booking",
    year: "2025",
    description:
      "A modern, high-performance web platform featuring responsive client interfaces, modular RESTful backend services, and scalable database integration.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "REST API"],
    image: "/images/serendip-waves.jpg",
    link: "https://lnkd.in/p/gMcm79QP",
    linkLabel: "Live Demo",
    github: "https://lnkd.in/gbPF4eq5",
    tag: "Full-Stack Web",
  },
  {
    id: "mkb-smart",
    title: "MKB-Smart",
    domain: "mkbsmart.app",
    category: "AI-Powered E-Commerce & Mobile Platform",
    year: "2025",
    description:
      "A smart supermarket platform connecting AI-driven meal planning with grocery shopping. Features voice shopping, conversational recipe generation, fuzzy ingredient-to-inventory matching, Stripe checkout, and role-based management dashboards.",
    tech: ["React Native", "Expo", "React", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Google Gemini", "Stripe"],
    image: "/images/mkb-smart.jpg",
    link: "https://lnkd.in/gpZVC3Dp",
    linkLabel: "Full Project Demo",
    aiDemoLink: "https://lnkd.in/g6PBiPRb",
    tag: "Mobile & AI",
  },
  {
    id: "garagecore",
    title: "GarageCore",
    domain: "garagecore.cloud",
    category: "Full-Stack Workshop & Billing SaaS",
    year: "2025",
    description:
      "An end-to-end garage management SaaS system digitizing workshop operations. Features multi-vehicle tracking, service workflow tracking (Pending → In Progress → Completed), smart invoicing, inventory monitoring, and revenue analytics dashboards.",
    tech: ["React", "Django", "Python", "MySQL", "Tailwind CSS", "Django REST Framework", "Chart.js"],
    image: "/images/garagecore.jpg",
    link: "https://lnkd.in/p/gKc_z-Qa",
    linkLabel: "Live Demo",
    github: "https://lnkd.in/gCUFJ_D4",
    tag: "Full-Stack Web",
  },
  {
    id: "playchrono",
    title: "PlayChrono",
    domain: "playchrono.app",
    category: "Mobile App Development",
    year: "2024",
    description:
      "A smart sports ground scheduling mobile application simplifying facility bookings for students, captains, and administrators. Features real-time calendar availability, slot booking, conflict prevention, and role-based permissions.",
    tech: ["React Native", "Expo", "NativeWind", "Expo Router", "Firebase", "Firestore"],
    image: "/images/playchrono.jpg",
    link: "https://lnkd.in/p/gxxeWanh",
    linkLabel: "Live Demo",
    tag: "Mobile & AI",
  },
  {
    id: "developer-portfolio",
    title: "Personal Developer Portfolio",
    domain: "risna.dev",
    category: "Interactive Web Platform & UI/UX",
    year: "2026",
    description:
      "An interactive, responsive personal developer portfolio engineered with Next.js, React, and Tailwind CSS. Features modern editorial aesthetics, fluid motion animations, project showcases, and a refined theme system.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Lucide Icons"],
    image: "/images/portfolio-navy-ui.jpg",
    link: "#",
    linkLabel: "Current Site",
    github: "https://github.com/risna-kf/Risna_Portfolio",
    tag: "Leadership & Design",
  },
];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<string>("All Works");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [cardImageIndices, setCardImageIndices] = useState<Record<string, number>>({});

  const filterTabs = ["All Works", "Full-Stack Web", "Mobile & AI", "Leadership & Design"];

  const filteredProjects =
    activeFilter === "All Works"
      ? projects
      : projects.filter((p) => p.tag === activeFilter);

  return (
    <>
      <section id="work" className="py-24 sm:py-28 bg-[#F6F8FC] relative">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Header with Title and Filter Tabs */}
          <ScrollReveal direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#065F46]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Solutions
                </span>
                <h2 className="mt-3 font-display text-5xl sm:text-6xl uppercase tracking-tight text-[#09152B]">
                  Selected Works
                </h2>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                      activeFilter === tab
                        ? "bg-[#09152B] text-white shadow-md scale-105"
                        : "bg-white text-[#525252] border border-[#E2E8F0] hover:text-[#09152B] hover:border-[#09152B]/30"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Project Cards Grid with 3D Tilt & Specular Glare & ScrollReveal */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => {
              const currentImgIdx = cardImageIndices[project.id] || 0;
              const displayImage =
                project.images && project.images[currentImgIdx]
                  ? project.images[currentImgIdx].src
                  : project.image;
              const displayCaption =
                project.images && project.images[currentImgIdx]
                  ? project.images[currentImgIdx].caption
                  : null;

              return (
                <ScrollReveal key={project.id} delay={idx * 80} direction="up" className="h-full">
                  <Card3D maxTilt={6} className="h-full">
                    <article
                      onClick={() => setSelectedProject(project)}
                      className="h-full group cursor-pointer rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        {/* Browser Mockup Chrome Header */}
                        <div className="rounded-2xl overflow-hidden border border-[#E6E1DB] bg-[#F5F2EE]">
                          <div className="flex items-center justify-between px-4 py-2.5 bg-[#F6F8FC] border-b border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD8]"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD8]"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD8]"></span>
                            </div>
                            <span className="text-[11px] font-medium text-[#6B6B6B] truncate max-w-[110px] sm:max-w-[180px]">
                              {project.domain}
                            </span>
                            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                              {project.github && (
                                <a
                                  href={project.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-black/5 hover:bg-[#09152B] text-[#09152B] hover:text-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors"
                                  title="GitHub Repository"
                                >
                                  <Github className="w-2.5 h-2.5" />
                                </a>
                              )}
                              {project.link && project.link !== "#" && (
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-[#09152B] hover:bg-[#065F46] text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors"
                                >
                                  <span>{project.linkLabel || "Visit"}</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                          </div>

                          {/* Project Image Preview with 3D Depth Zoom */}
                          <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-[#09152B]/10 to-[#065F46]/20 overflow-hidden">
                            <Image
                              src={displayImage}
                              alt={`${project.title} preview`}
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#09152B] px-4 py-2 text-xs font-bold uppercase tracking-wider shadow-lg">
                                <Eye className="w-3.5 h-3.5 text-[#065F46]" />
                                Quick View
                              </span>
                            </div>

                            {/* Caption Badge if present */}
                            {displayCaption && (
                              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-10">
                                <span className="px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-[10px] font-medium tracking-wide shadow-md">
                                  {displayCaption}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Multi-Image Switcher Tabs on Card if project has multiple images */}
                          {project.images && project.images.length > 1 && (
                            <div
                              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 p-2 bg-[#F6F8FC] border-t border-[#E2E8F0]"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {project.images.map((img, imgIdx) => (
                                <button
                                  key={imgIdx}
                                  type="button"
                                  onClick={() =>
                                    setCardImageIndices((prev) => ({
                                      ...prev,
                                      [project.id]: imgIdx,
                                    }))
                                  }
                                  className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                                    currentImgIdx === imgIdx
                                      ? "bg-[#09152B] text-white shadow-xs"
                                      : "bg-white text-[#6B6B6B] hover:text-[#09152B] border border-[#E2E8F0]"
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      currentImgIdx === imgIdx ? "bg-[#065F46]" : "bg-gray-300"
                                    }`}
                                  ></span>
                                  <span className="truncate">{img.caption}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Category & Year */}
                        <div className="mt-5 flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.14em] uppercase">
                          <span className="text-[#065F46]">{project.category}</span>
                          <span className="text-[#8A8A8A]">{project.year}</span>
                        </div>

                        {/* Title + Arrow Button */}
                      <div className="mt-2.5 flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-bold tracking-tight text-[#09152B] group-hover:text-[#065F46] transition-colors">
                          {project.title}
                        </h3>
                        <span className="w-10 h-10 shrink-0 rounded-full bg-[#F5F5F5] group-hover:bg-[#065F46] text-[#09152B] group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:rotate-45 shadow-xs">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-[#5C5C5C]">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Tags Bottom Row */}
                    <div className="mt-6 pt-5 border-t border-[#F0ECE7] flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[#F6F8FC] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#4A4A4A] hover:border-[#065F46] transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                </Card3D>
              </ScrollReveal>
            );
          })}
          </div>
        </div>
      </section>

      {/* Interactive Quick View Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
