"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function Facilities() {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const facilities = [
    { title: "Library & Commons", image: "/hero.jpg", tag: "Academic", href: "/facilities" },
    { title: "Auditorium & Halls", image: "/overview-building.jpg", tag: "Events", href: "/facilities" },
    { title: "Innovation Hub", image: "/hero.jpg", tag: "R&D", href: "/facilities" },
    { title: "Sports Complex", image: "/students.jpg", tag: "Athletics", href: "/facilities" },
    { title: "Advanced Computing Centre", image: "/hero.jpg", tag: "Tech", href: "/facilities" },
    { title: "Digital Seminar Halls", image: "/overview-building.jpg", tag: "Conferences", href: "/facilities" },
  ];

  const checkScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const current = sliderRef.current;
    if (current) {
      current.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
      return () => {
        current.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, []);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.clientWidth > 768 ? 320 : 280;
      const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="facilities" className="py-24 bg-white">
      <Container>
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1.5px] w-8 bg-primary/40"></div>
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Facilities</span>
            <div className="h-[1.5px] w-8 bg-primary/40"></div>
          </div>
          <Heading level={2} className="text-dark mb-4 tracking-tight">
            Explore Our Facilities
          </Heading>
          <p className="text-muted text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            Modern infrastructure and world-class facilities to support your learning, growth and overall well-being.
          </p>
        </div>

        {/* Dynamic Facilities Slider */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none pb-4 -mx-2 px-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {facilities.map((fac, i) => (
              <Link
                key={i}
                href={fac.href}
                className="shrink-0 snap-start w-[85vw] sm:w-[320px] md:w-[300px] lg:w-[calc(25%-18px)] relative h-[420px] rounded-[24px] overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <Image
                  src={fac.image}
                  alt={fac.title}
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 300px, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 group-hover:to-black/90 transition-all duration-500"></div>

                {/* Top Tag Badge */}
                <div className="absolute top-4 left-4 z-10 bg-white/20 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/20">
                  {fac.tag}
                </div>

                {/* Bottom Title Pill */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] bg-white/20 backdrop-blur-md border border-white/20 text-white font-medium py-3 rounded-xl text-center text-sm shadow-xl group-hover:bg-primary group-hover:border-primary transition-all duration-300 flex items-center justify-center gap-1.5">
                  <span>{fac.title}</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Dynamic Navigation Arrow Controls */}
        <div className="mt-12 flex justify-center items-center gap-4">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Previous facility"
            className={`w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center transition-all duration-300 ${
              canScrollLeft
                ? "text-primary hover:bg-primary hover:text-white hover:border-primary cursor-pointer shadow-sm"
                : "text-gray-300 border-gray-200 cursor-not-allowed opacity-50"
            }`}
          >
            <ChevronLeft size={22} strokeWidth={2} />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Next facility"
            className={`w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center transition-all duration-300 ${
              canScrollRight
                ? "text-primary hover:bg-primary hover:text-white hover:border-primary cursor-pointer shadow-sm"
                : "text-gray-300 border-gray-200 cursor-not-allowed opacity-50"
            }`}
          >
            <ChevronRight size={22} strokeWidth={2} />
          </button>
        </div>
      </Container>
    </section>
  );
}
