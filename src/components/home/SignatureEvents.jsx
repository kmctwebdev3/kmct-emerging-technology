"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";

const GLASS_PILL_CLASS =
  "bg-primary/50 border border-[#c98ca8]/45 text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md";

const PORTAL_BUTTON_CLASS =
  "bg-gradient-to-r from-[#6d3852] via-[#8c4365] to-[#b5476d] hover:from-[#7d415f] hover:to-[#c4527a] text-white border border-white/30 shadow-md";

export default function SignatureEvents() {
  const [activeId, setActiveId] = useState("converge");

  const events = [
    {
      id: "converge",
      index: "01",
      name: "Converge",
      verticalName: "CONVERGE",
      fullLogo: "/logo-converge-clean.png",
      iconLogo: "/icon-converge-clean.png",
      tagline: "Converge – Future Tech Summit 2026",
      category: "Technology & Innovation",
      href: "https://www.instagram.com/converge_kmct/",
      highlights: ["Industry–Academia Conclave", "Future Technology", "Innovation & Collaboration"],
      description:
        "Future Tech Summit 2026 brings together industry leaders, academicians, and technology experts to foster innovation, strengthen industry–academia collaboration, and explore emerging technologies shaping the future.",
    },
    {
      id: "Kaleido KMCT",
      index: "02",
      name: "Kaleido KMCT",
      verticalName: "KALEIDO KMCT",
      fullLogo: "/logo-kaleido-clean.png",
      iconLogo: "/icon-kaleido-clean.png",
      tagline: "KALEIDO KMCT – Pan-KMCT Cultural Fest 2026",
      category: "Arts, Culture & Entertainment",
      href: "https://kaleidokmct.org/",
      highlights: ["Cultural Celebration", "Music & Entertainment", "Talent & Creativity"],
      description:
        "KALEIDO KMCT 2026 brings the entire KMCT community together for three days of music, talent, creativity, competitions, and unforgettable celebrations.",
    },
    {
      id: "tedx",
      index: "03",
      name: "TEDxKMCT",
      verticalName: "TEDXKMCT",
      fullLogo: "/logo-tedx-clean.png",
      iconLogo: "/icon-tedx-clean.png",
      tagline: "TEDxKMCT – Ideas Worth Spreading",
      category: "Ideas & Inspiration",
      href: "https://www.tedxkmct.org/",
      highlights: ["Inspiring Talks", "Innovation & Ideas", "Creativity & Impact"],
      description:
        "TEDxKMCT brings inspiring speakers, creative thinkers, and innovative ideas together to spark meaningful conversations and inspire positive change within KMCT and beyond.",
    },
    {
      id: "confluence",
      index: "04",
      name: "KMCT Confluence",
      verticalName: "CONFLUENCE",
      fullLogo: "/logo-confluence-clean.png",
      iconLogo: "/icon-confluence-clean.png",
      tagline: "KMCT Confluence 2026 – Research Conference",
      category: "Research & Innovation",
      href: "https://kmctconfluence.dor.kmct.org/",
      highlights: ["Translational Research", "Health Sciences & MedTech", "Interdisciplinary Innovation"],
      description:
        "KMCT Confluence 2026 connects researchers, clinicians, and industry experts to explore healthcare innovations and transform scientific discoveries into real-world solutions through interdisciplinary collaboration.",
    },
  ];

  return (
    <section id="signature-events" className="py-18 md:py-24 bg-primary text-white relative overflow-hidden">
      <Container className="relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2.5">
              <span className="h-[1.5px] w-7 bg-white/35"></span>
              <span className="text-[11px] font-mono font-bold tracking-[0.22em] text-white/85 uppercase">
                Signature Campus Initiatives
              </span>
              <span className="h-[1.5px] w-7 bg-white/35"></span>
            </div>
            <Heading level={2} className="text-xl sm:text-2xl md:text-[28px] lg:text-3xl font-bold text-white tracking-tight leading-tight">
              Flagship Fests
            </Heading>
          </div>

          <p className="text-white/75 text-xs sm:text-sm max-w-md leading-relaxed md:text-right">
            KMCT is a leading educational group in Kerala, with nearly 30 institutions fostering excellence in education, healthcare, research, and innovation.
          </p>
        </div>

        {/* DESKTOP VIEW: Horizontal Expandable Glassmorphic Deck */}
        <div className="hidden lg:flex gap-3.5 h-[420px] w-full">
          {events.map((event) => {
            const isExpanded = activeId === event.id;
            return (
              <a
                key={event.id}
                href={event.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveId(event.id)}
                className={`group relative rounded-2xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer flex flex-col justify-between p-7 backdrop-blur-xl border ${
                  isExpanded
                    ? "flex-[3.4] bg-white/[0.11] border-white/25 shadow-[0_14px_36px_rgba(0,0,0,0.22)]"
                    : "flex-1 bg-white/[0.05] border-white/15 hover:border-white/30 hover:bg-white/[0.09]"
                }`}
              >
                {/* Subtle Top Glass Specular Rim */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

                {/* EXPANDED VIEW STATE */}
                {isExpanded ? (
                  <div className="flex flex-col justify-between h-full relative z-10 animate-fade-in text-white">
                    {/* Top Row: Logo & Category Pill */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="h-14 w-auto max-w-[240px] flex items-center bg-white/95 px-4 py-2 rounded-xl border border-white/60 shadow-sm">
                        <Image
                          src={event.fullLogo}
                          alt={event.name}
                          width={220}
                          height={48}
                          className="object-contain max-h-10 w-auto"
                          priority
                        />
                      </div>
                      <span className={`text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full ${GLASS_PILL_CLASS}`}>
                        {event.category}
                      </span>
                    </div>

                    {/* Middle: Tagline, Description & Highlight Badges */}
                    <div className="my-auto py-4">
                      <div className="text-lg font-bold tracking-tight text-white mb-2">
                        {event.tagline}
                      </div>
                      <p className="text-white/80 text-[13.5px] leading-relaxed max-w-xl mb-5 font-normal">
                        {event.description}
                      </p>

                      {/* Glass Highlight Badges */}
                      <div className="flex flex-wrap gap-2">
                        {event.highlights.map((item, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex items-center gap-1.5 text-[11.5px] font-medium px-3 py-1.5 rounded-lg transition-colors hover:bg-primary/70 ${GLASS_PILL_CLASS}`}
                          >
                            <Check size={12} className="text-white/80 shrink-0" />
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA Row */}
                    <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-white/60">
                        <span className="text-white/90">{event.index}</span>
                        <span>/</span>
                        <span>04</span>
                      </div>
                      <div
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all duration-300 group-hover:scale-[1.03] ${PORTAL_BUTTON_CLASS}`}
                      >
                        <span>Launch Official Portal</span>
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* COLLAPSED VIEW STATE: Uniform Aligned Strip */
                  <div className="flex flex-col items-center justify-between h-full relative z-10 py-1">
                    {/* Top Group: Fixed-height Index + Aligned Icon Badge */}
                    <div className="flex flex-col items-center gap-6 pt-1">
                      <span className="text-xs font-mono font-semibold text-white/65">
                        {event.index}
                      </span>
                      <div className="w-14 h-14 rounded-2xl bg-white/95 border border-white/60 shadow-sm flex items-center justify-center p-2.5 group-hover:scale-105 transition-transform duration-300">
                        <Image
                          src={event.iconLogo}
                          alt={event.name}
                          width={44}
                          height={44}
                          className="object-contain max-h-9 w-auto"
                        />
                      </div>
                    </div>

                    {/* Middle: Centered Vertical Title */}
                    <div className="flex-1 flex items-center justify-center">
                      <span className="text-xs font-bold tracking-[0.26em] text-white/85 uppercase whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                        {event.verticalName}
                      </span>
                    </div>

                    {/* Bottom: Circular Action Arrow */}
                    <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/90 group-hover:bg-white group-hover:text-primary transition-all duration-300">
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                )}
              </a>
            );
          })}
        </div>

        {/* MOBILE & TABLET VIEW: Interactive 2x2 Bento Glass Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
          {events.map((event) => (
            <a
              key={event.id}
              href={event.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/25 p-6 flex flex-col justify-between bg-white/[0.11] backdrop-blur-xl text-white shadow-[0_12px_32px_rgba(0,0,0,0.22)] relative overflow-hidden active:scale-[0.99] transition-transform"
            >
              {/* Subtle Top Glass Specular Rim */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

              {/* Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="h-11 w-auto max-w-[190px] flex items-center bg-white/95 px-3 py-1.5 rounded-xl border border-white/60 shadow-sm">
                  <Image
                    src={event.fullLogo}
                    alt={event.name}
                    width={170}
                    height={36}
                    className="object-contain max-h-8 w-auto"
                  />
                </div>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${GLASS_PILL_CLASS}`}>
                  {event.category}
                </span>
              </div>

              {/* Tagline */}
              <div className="text-sm font-bold text-white mb-1.5">
                {event.tagline}
              </div>

              {/* Description */}
              <p className="text-white/80 text-xs leading-relaxed mb-5 font-normal">
                {event.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {event.highlights.map((item, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1 text-[10.5px] font-medium px-2.5 py-1 rounded-lg ${GLASS_PILL_CLASS}`}
                  >
                    <Check size={11} className="text-white/80 shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              {/* CTA Button */}
              <div
                className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 ${PORTAL_BUTTON_CLASS}`}
              >
                <span>Visit Official Site</span>
                <ArrowUpRight size={15} />
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
