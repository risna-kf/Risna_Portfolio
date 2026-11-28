"use client";

import React from "react";
import Image from "next/image";
import { X, ExternalLink, Github, Sparkles, Layers, ShieldCheck, CheckCircle } from "lucide-react";

export interface ProjectImage {
  src: string;
  caption: string;
}

export interface ProjectData {
  id: string;
  title: string;
  domain: string;
  category: string;
  year: string;
  description: string;
  tech: string[];
  image: string;
  images?: ProjectImage[];
  link?: string;
  linkLabel?: string;
  github?: string;
  aiDemoLink?: string;
  tag: "Full-Stack Web" | "Mobile & AI" | "Leadership & Design";
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIdx, setActiveImageIdx] = React.useState(0);

  React.useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  if (!project) return null;

  const currentDisplayImage =
    project.images && project.images[activeImageIdx]
      ? project.images[activeImageIdx].src
      : project.image;

  const currentCaption =
    project.images && project.images[activeImageIdx]
      ? project.images[activeImageIdx].caption
      : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn">
      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl p-4 sm:p-8 text-[#09152B] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-3 right-3 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/5 hover:bg-[#09152B] hover:text-white flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Browser Mockup Preview */}
        <div className="rounded-2xl overflow-hidden border border-[#E6E1DB] bg-[#F5F2EE] shadow-sm">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#F6F8FC] border-b border-[#E2E8F0]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD8]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD8]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5DFD8]"></span>
            </div>
            <span className="text-xs font-mono font-medium text-[#6B6B6B]">
              https://{project.domain}
            </span>
            <span className="text-[10px] font-bold text-[#065F46] uppercase">
              {project.year}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
            <Image
              src={currentDisplayImage}
              alt={currentCaption || project.title}
              fill
              className="object-cover object-top transition-all duration-300"
            />
            {currentCaption && (
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <span className="px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium tracking-wide shadow-md">
                  {currentCaption}
                </span>
                {project.images && project.images.length > 1 && (
                  <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono">
                    {activeImageIdx + 1} / {project.images.length}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Multi-Image Switcher Tabs if project has multiple images */}
          {project.images && project.images.length > 1 && (
            <div className="flex items-center gap-2 p-2.5 bg-[#F6F8FC] border-t border-[#E2E8F0] overflow-x-auto">
              {project.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImageIdx(i)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeImageIdx === i
                      ? "bg-[#09152B] text-white shadow-xs"
                      : "bg-white text-[#6B6B6B] hover:text-[#09152B] border border-[#E2E8F0]"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${activeImageIdx === i ? "bg-[#065F46]" : "bg-gray-300"}`}></span>
                  <span>{img.caption}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Modal Header */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#065F46]">
              {project.category}
            </span>
            <h3 className="mt-1 font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#09152B]">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F6F8FC] hover:bg-[#09152B] text-[#09152B] hover:text-white px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#065F46] hover:bg-[#09152B] text-white px-5 py-2 text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <span>{project.linkLabel || "Live Demo"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Detailed Narrative */}
        <div className="mt-4 pt-4 border-t border-[#F0ECE7]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A8A8A] mb-2">
            Project Overview &amp; Architecture
          </h4>
          <p className="text-sm leading-relaxed text-[#525252]">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Chips */}
        <div className="mt-6 pt-4 border-t border-[#F0ECE7]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A8A8A] mb-3 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#065F46]" />
            <span>Technologies &amp; Frameworks</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#F6F8FC] border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-medium text-[#09152B]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="mt-6 p-4 rounded-2xl bg-[#F6F8FC] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#09152B] mb-2">
            <ShieldCheck className="w-4 h-4 text-[#065F46]" />
            <span>Full-Stack Engineering Standards</span>
          </div>
          <p className="text-xs text-[#6B6B6B] leading-relaxed">
            Engineered with strict TypeScript typing, responsive modern interfaces, role-based access control (RBAC), and automated database migrations.
          </p>
        </div>
      </div>
    </div>
  );
}
