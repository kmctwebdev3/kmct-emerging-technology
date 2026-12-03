"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, BookOpen, Award, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function Academics() {
  const [activeTab, setActiveTab] = useState("ug");
  const scrollRef = useRef(null);

  const programsData = {
    ug: [
      { tag: "B.Tech", title: "Computer Science & Engineering", desc: "AI, machine learning, data structures, and modern software engineering.", href: "/admission" },
      { tag: "B.Tech", title: "Artificial Intelligence & Data Science", desc: "Deep neural architectures, generative modeling, and big data computing.", href: "/admission" },
      { tag: "B.Tech", title: "Electronics & Communication", desc: "Embedded systems, VLSI design, wireless networks, and IoT architectures.", href: "/admission" },
      { tag: "B.Tech", title: "Mechanical Engineering", desc: "Automotive engineering, thermal systems, robotics, and smart manufacturing.", href: "/admission" },
      { tag: "B.Tech", title: "Civil Engineering", desc: "Structural analysis, green buildings, geotechnical, and urban infrastructure.", href: "/admission" },
    ],
    pg: [
      { tag: "M.Tech", title: "Computer Science & Engineering", desc: "Advanced distributed architectures, algorithmic optimization, and cybersecurity.", href: "/admission" },
      { tag: "MBA", title: "Master of Business Administration", desc: "Strategic management, finance, marketing analytics, and enterprise leadership.", href: "/admission" },
      { tag: "MCA", title: "Master of Computer Applications", desc: "Cloud native systems, enterprise software, and mobile application frameworks.", href: "/admission" },
    ],
    diploma: [
      { tag: "Diploma", title: "Polytechnic Mechanical", desc: "Foundational machinery operations, CNC tooling, and practical industrial fabrication.", href: "/admission" },
      { tag: "Diploma", title: "Polytechnic Electrical", desc: "Power grid systems, industrial motor drives, and electronic maintenance.", href: "/admission" },
      { tag: "Diploma", title: "Polytechnic Civil", desc: "Surveying methodologies, construction mapping, and materials quality testing.", href: "/admission" },
    ],
  };

  const currentPrograms = programsData[activeTab] || programsData.ug;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="academics" className="py-24 bg-secondary/40 border-y border-secondary/70 overflow-hidden">
      <Container className="text-center">
        {/* Header Section */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Our Programs</span>
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
        </div>

        <Heading level={2} className="text-dark mt-4 mb-5 max-w-4xl mx-auto leading-tight">
          Transforming Futures with Next-Gen Engineering Programs
        </Heading>

        <p className="text-muted text-sm md:text-base max-w-4xl mx-auto leading-relaxed mb-12">
          At KMCT, we deliver innovative, robust, and accredited educational programs designed to enhance skills, foster innovation, and fuel career growth.
        </p>

        {/* Dynamic Category Switcher Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-5 mb-14 text-sm">
          <button
            onClick={() => setActiveTab("ug")}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "ug"
                ? "bg-primary text-white shadow-md font-bold scale-105"
                : "border border-gray-300 bg-white text-dark hover:bg-gray-100 shadow-2xs"
            }`}
          >
            <GraduationCap size={16} /> Undergraduate (B.Tech)
          </button>
          <button
            onClick={() => setActiveTab("pg")}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "pg"
                ? "bg-primary text-white shadow-md font-bold scale-105"
                : "border border-gray-300 bg-white text-dark hover:bg-gray-100 shadow-2xs"
            }`}
          >
            <BookOpen size={16} /> Postgraduate (MBA / MCA / M.Tech)
          </button>
          <button
            onClick={() => setActiveTab("diploma")}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "diploma"
                ? "bg-primary text-white shadow-md font-bold scale-105"
                : "border border-gray-300 bg-white text-dark hover:bg-gray-100 shadow-2xs"
            }`}
          >
            <Award size={16} /> Diploma Programs
          </button>
        </div>

        {/* Dynamic Programs Slider / Grid */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none pb-4 -mx-2 px-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {currentPrograms.map((prog, i) => (
              <div
                key={i}
                className="shrink-0 snap-start w-[85vw] sm:w-[280px] md:w-[270px] lg:w-[calc(25%-18px)] bg-white p-3 rounded-2xl shadow-sm border border-gray-200/80 flex flex-col group hover:-translate-y-2 hover:shadow-xl transition-all duration-500 text-left"
              >
                <div className="h-44 w-full relative overflow-hidden rounded-xl">
                  <Image
                    src="/hero.jpg"
                    alt={prog.title}
                    fill
                    sizes="(max-width: 640px) 85vw, 280px"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-primary/90 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                    {prog.tag}
                  </div>
                </div>

                <div className="p-4 pt-5 flex flex-col flex-grow justify-between">
                  <div>
                    <Heading level={5} className="text-dark mb-2 font-bold group-hover:text-primary transition-colors text-base">
                      {prog.title}
                    </Heading>
                    <p className="text-muted text-xs leading-relaxed mb-6">
                      {prog.desc}
                    </p>
                  </div>

                  <Link
                    href={prog.href}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold bg-primary hover:bg-primary/90 text-white transition-colors mt-auto shadow-2xs"
                  >
                    <span>Apply for {prog.tag}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Arrow Controls */}
        <div className="mt-12 flex justify-center items-center gap-4">
          <button
            onClick={() => scroll("left")}
            aria-label="Previous programs"
            className="w-12 h-12 rounded-full border border-gray-300 bg-white hover:bg-primary hover:text-white hover:border-primary text-dark flex items-center justify-center transition-all cursor-pointer shadow-xs"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Next programs"
            className="w-12 h-12 rounded-full border border-gray-300 bg-white hover:bg-primary hover:text-white hover:border-primary text-dark flex items-center justify-center transition-all cursor-pointer shadow-xs"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </Container>
    </section>
  );
}
