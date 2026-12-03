"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function AwardsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const mobileSliderRef = useRef(null);

  const awards = [
    {
      meta: "ANNUAL SUMMIT • JAN 2024",
      title: "National Research Excellence Summit",
      desc: "Recognized as best engineering innovation hub for indigenous green technology prototypes.",
      image: "/overview-building.jpg",
      href: "/news-and-events"
    },
    {
      meta: "INNOVATION AWARD • OCT 2024",
      title: "AI & Robotics Grand Hackathon",
      desc: "First place in autonomous robotics and smart sustainable campus systems engineering.",
      image: "/hero.jpg",
      href: "/news-and-events"
    },
    {
      meta: "EXCELLENCE FORUM • AUG 2024",
      title: "Best Higher Technical Education",
      desc: "Honored for excellence in industry-integrated engineering curriculum and top tier campus placements.",
      image: "/students.jpg",
      href: "/news-and-events"
    }
  ];

  const scrollToSlide = (idx) => {
    setActiveSlide(idx);
    if (mobileSliderRef.current) {
      const scrollAmount = idx * (mobileSliderRef.current.clientWidth * 0.88);
      mobileSliderRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="awards" className="py-24 bg-white">
      <Container>
        {/* DESKTOP VIEW */}
        <div className="hidden md:block">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[1.5px] w-8 bg-primary/40"></div>
              <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Recognitions</span>
              <div className="h-[1.5px] w-8 bg-primary/40"></div>
            </div>
            <Heading level={2} className="text-dark mb-4 tracking-tight">
              Awards & Achievements
            </Heading>
            <p className="text-muted max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Celebrating the outstanding accomplishments of our students, faculty, and institution across academics, sports, and community service.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-3 gap-8 max-w-6xl mx-auto">
            {awards.map((award, index) => (
              <Link key={index} href={award.href} className="flex flex-col group cursor-pointer">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-5 shadow-sm border border-gray-200/80">
                  <Image 
                    src={award.image} 
                    alt={award.title} 
                    fill 
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="flex flex-col px-1">
                  <span className="text-primary font-bold text-xs tracking-[0.15em] uppercase mb-2">
                    {award.meta}
                  </span>
                  <Heading level={3} className="text-lg md:text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors">
                    {award.title}
                  </Heading>
                  <p className="text-muted text-xs sm:text-[13.5px] leading-relaxed">
                    {award.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* MOBILE VIEW */}
        <div className="block md:hidden">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[1.5px] w-8 bg-primary/40"></div>
              <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Recognitions</span>
              <div className="h-[1.5px] w-8 bg-primary/40"></div>
            </div>
            <Heading level={2} className="text-dark mb-4 tracking-tight">
              Awards & Achievements
            </Heading>
            <p className="text-muted max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed">
              Celebrating the outstanding accomplishments of our students, faculty, and institution.
            </p>
          </div>

          {/* Cards Slider */}
          <div
            ref={mobileSliderRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 -mx-2 px-2 scrollbar-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {awards.map((award, index) => (
              <Link
                key={index}
                href={award.href}
                className="shrink-0 snap-center w-[85vw] flex flex-col group cursor-pointer bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden">
                  <Image 
                    src={award.image} 
                    alt={award.title} 
                    fill 
                    sizes="85vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="flex flex-col p-6 flex-grow">
                  <span className="text-primary font-bold text-xs tracking-[0.1em] uppercase mb-2">
                    {award.meta}
                  </span>
                  <Heading level={4} className="text-dark font-bold mb-2 group-hover:text-primary transition-colors text-base">
                    {award.title}
                  </Heading>
                  <p className="text-muted text-xs leading-relaxed flex-grow">
                    {award.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Interactive Pagination Dots */}
          <div className="mt-4 flex justify-center items-center gap-2">
            {awards.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to award ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  activeSlide === idx ? "w-7 h-2 bg-primary" : "w-2 h-2 bg-gray-200 hover:bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

      </Container>
    </section>
  );
}
