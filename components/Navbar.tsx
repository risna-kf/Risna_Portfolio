"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "ABOUT", href: "#about", isOrangeSide: true },
    { name: "SKILLS", href: "#skills", isOrangeSide: true },
    { name: "PROJECTS", href: "#work", isOrangeSide: true },
    { name: "HONORS", href: "#certifications", isOrangeSide: false },
    { name: "SERVICES", href: "#services", isOrangeSide: false },
    { name: "CONTACT", href: "#contact", isOrangeSide: false },
  ];

  return (
    <>
      <header className="flex items-center justify-between gap-4 w-full">
        {/* Brand / Logo */}
        <Link
          href="#"
          aria-label="Fathima Risna Home"
          className="inline-flex items-center gap-2.5 group z-30 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46] lg:focus-visible:outline-white"
        >
          <div className="relative w-8 h-8 rounded-lg overflow-hidden shadow-sm ring-1 ring-black/10 lg:ring-white/25 transition-transform duration-300 group-hover:scale-105 bg-[#1E3A8A]">
            <Image
              src="/images/fathima-risna-portrait.png"
              alt="Fathima Risna Logo"
              fill
              sizes="32px"
              className="object-cover object-top"
            />
          </div>
          <span className="text-base sm:text-lg font-bold tracking-tight text-[#09152B] lg:text-white transition-colors">
            Fathima Risna
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-8"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[11px] font-bold tracking-[0.16em] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${
                link.isOrangeSide
                  ? "text-[#09152B] lg:text-white/95 hover:text-[#065F46] lg:hover:text-[#34D399] lg:drop-shadow-xs focus-visible:outline-[#065F46] lg:focus-visible:outline-white"
                  : "text-[#09152B] hover:text-[#065F46] focus-visible:outline-[#065F46]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#09152B] hover:bg-[#065F46] text-white px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 text-[#09152B] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-[#09152B]/95 text-white backdrop-blur-md p-6 flex flex-col justify-between overflow-y-auto animate-fadeIn">
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <Link
              href="#"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5"
            >
              <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-[#065F46]">
                <Image
                  src="/images/fathima-risna-portrait.png"
                  alt="Fathima Risna"
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </div>
              <span className="text-lg font-bold">Fathima Risna</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full bg-white/10 text-white cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-5 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-3xl uppercase tracking-wider hover:text-[#10B981] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 rounded-full bg-[#065F46] hover:bg-[#2563EB] text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Let&apos;s Talk
            </Link>
            <p className="text-xs text-white/50 text-center">
              risnakf14@gmail.com · Sri Lanka
            </p>
          </div>
        </div>
      )}
    </>
  );
}
