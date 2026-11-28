"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Mail, Github, Linkedin, CheckCircle, Send, MessageSquare, ArrowUp, Sparkles } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import Card3D from "./Card3D";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        data?: { id?: string };
      } | null;

      if (!response.ok || !result?.success) {
        setErrorMessage(
          result?.message || "Unable to send message right now. Please try again."
        );
        return;
      }

      setReceiptId(result.data?.id ?? null);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      setErrorMessage(
        "Network error while sending your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-white pt-24 pb-12 relative">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Giant Dual-Tone Inquiry Card with ScrollReveal */}
        <ScrollReveal direction="up" delay={0}>
          <div className="rounded-3xl sm:rounded-[2.5rem] overflow-hidden border border-[#E2E8F0] shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Hero Orange Radial Gradient with Exact Screenshot Copy */}
            <div className="lg:col-span-5 hero-navy-gradient p-6 sm:p-10 lg:p-14 text-white flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-white/90">
                <Sparkles className="w-3.5 h-3.5" />
                GET IN TOUCH
              </span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.94] tracking-tight">
                Let&apos;s build something <span className="underline decoration-white/30 underline-offset-8">iconic.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-white/90 leading-relaxed font-normal">
                Have an internship opportunity, a project in mind, or just want to connect? Let&apos;s talk.
              </p>

              {/* Exact Direct Contact Blocks from Screenshot */}
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-black/20 backdrop-blur-xs border border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">
                      EMAIL
                    </p>
                    <a
                      href="mailto:risnakf14@gmail.com"
                      className="text-xs sm:text-sm font-semibold text-white hover:underline truncate block"
                    >
                      risnakf14@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-black/20 backdrop-blur-xs border border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">
                      LINKEDIN
                    </p>
                    <a
                      href="https://www.linkedin.com/in/fathima-risna-1040b7263/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-semibold text-white hover:underline truncate block"
                    >
                      Fathima Risna
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Icons row */}
            <div className="mt-10 pt-6 border-t border-white/20 flex items-center gap-3">
              <a
                href="https://github.com/risna-kf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-black/20 hover:bg-white text-white hover:text-[#09152B] flex items-center justify-center transition-all hover:scale-110 shadow-xs"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/fathima-risna-1040b7263/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-black/20 hover:bg-white text-white hover:text-[#09152B] flex items-center justify-center transition-all hover:scale-110 shadow-xs"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:risnakf14@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-black/20 hover:bg-white text-white hover:text-[#09152B] flex items-center justify-center transition-all hover:scale-110 shadow-xs"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Modern Form with Exact Fields from Screenshot */}
          <div className="lg:col-span-7 bg-[#F6F8FC] p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#09152B]">
                Send a Direct Message
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#737373]">
                Fill out the details below and I&apos;ll get back to you promptly.
              </p>

              {submitted ? (
                <div className="mt-8 p-8 rounded-3xl bg-white border border-[#E2E8F0] text-center shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-[#09152B]">Message Sent Successfully!</h4>
                  <p className="text-xs text-[#737373] mt-2 max-w-sm mx-auto">
                    Thank you for reaching out. I have received your message and will review your inquiry shortly.
                  </p>
                  {receiptId && (
                    <p className="mt-3 inline-block rounded-full bg-[#F6F8FC] border border-[#E2E8F0] px-3 py-1 font-mono text-[11px] text-[#065F46]">
                      Ref: {receiptId}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setReceiptId(null);
                      setErrorMessage(null);
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#09152B] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#065F46] transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                  {/* Honeypot field to filter automated spam submissions */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  {/* Row 1: Full Name & Email Address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#09152B] mb-1.5">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#09152B] focus:outline-none focus:border-[#065F46] transition-colors shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#09152B] mb-1.5">
                        EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#09152B] focus:outline-none focus:border-[#065F46] transition-colors shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Row 2: Project Subject from Screenshot */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#09152B] mb-1.5">
                      PROJECT SUBJECT
                    </label>
                    <input
                      type="text"
                      placeholder="AI Dashboard Implementation"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#09152B] focus:outline-none focus:border-[#065F46] transition-colors shadow-2xs"
                    />
                  </div>

                  {/* Row 3: Message from Screenshot */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#09152B] mb-1.5">
                      MESSAGE
                    </label>
                    <textarea
                      rows={4}
                      required
                      minLength={5}
                      placeholder="Tell me about your amazing project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#09152B] focus:outline-none focus:border-[#065F46] transition-colors resize-none shadow-2xs"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-2xl bg-[#09152B] hover:bg-[#065F46] disabled:opacity-60 disabled:cursor-not-allowed text-white px-8 py-4 font-bold text-xs uppercase tracking-[0.12em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5"
                  >
                    <span>{loading ? "Sending..." : "Send Message"}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            <p className="mt-8 text-xs text-[#8A8A8A]">
              Open for Software Engineering Internships, freelance engagements, and high-impact web/mobile projects.
            </p>
          </div>
        </div>
        </ScrollReveal>

        {/* Footer Matching Screenshot (media_1795849208965_ec8d6439.png) */}
        <ScrollReveal direction="up" delay={80}>
          <div className="mt-16 pt-8 border-t border-[#F0ECE7]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Signature & Brand Logo from Screenshot */}
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-36">
                  <Image
                    src="/images/fathima-risna-signature.png"
                    alt="Fathima Risna Signature"
                    fill
                    className="object-contain object-left filter invert"
                  />
                </div>
                <div className="h-6 w-[1px] bg-[#E2E8F0]" />
                <div>
                  <p className="text-sm font-bold text-[#09152B]">Fathima Risna</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#065F46]">
                    PORTFOLIO SITE
                  </p>
                </div>
              </div>

              {/* Navigation links matching Screenshot */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-semibold uppercase tracking-wider text-[#525252]">
                <Link href="#about" className="hover:text-[#065F46] transition-colors">
                  About
                </Link>
                <Link href="#skills" className="hover:text-[#065F46] transition-colors">
                  Skills
                </Link>
                <Link href="#work" className="hover:text-[#065F46] transition-colors">
                  Projects
                </Link>
                <Link href="#contact" className="hover:text-[#065F46] transition-colors">
                  Contact
                </Link>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#E2E8F0] hover:border-[#09152B] text-[#09152B] hover:bg-[#09152B] hover:text-white transition-all cursor-pointer"
                >
                  <span>Top</span>
                  <ArrowUp className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Bottom Copyright & Social Icons */}
            <div className="mt-8 pt-6 border-t border-[#F0ECE7] flex flex-col sm:flex-row items-center justify-between gap-4 pb-14 sm:pb-0 text-xs text-[#8A8A8A]">
              <p>© 2026 Fathima Risna. All rights reserved.</p>

              <div className="flex items-center gap-2.5 sm:mr-48 md:mr-56">
                <a
                  href="https://github.com/risna-kf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#09152B] text-white hover:bg-[#065F46] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-xs"
                >
                  <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/fathima-risna-1040b7263/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0A66C2] text-white hover:bg-[#004182] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-xs"
                >
                  <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  href="mailto:risnakf14@gmail.com"
                  aria-label="Email"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#09152B] text-white hover:bg-[#065F46] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-xs"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
