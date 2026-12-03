"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft, Quote } from "lucide-react";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rahul Kumar",
      cohort: "B.Tech CSE '23",
      quote: "The practical technical laboratories and constant mentor support gave me the direct confidence to tackle complex engineering challenges.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
      name: "Ananya Sharma",
      cohort: "M.Tech '22",
      quote: "KMCT provided me with world-class facilities. The research opportunities and faculty guidance helped me shape my career in the tech industry.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
    },
    {
      name: "Faris Mohammed",
      cohort: "B.Tech ME '24",
      quote: "The state-of-the-art innovation lab and robotics workshops equipped me with hands-on skills that helped me secure a top placement.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
      name: "Meera Nair",
      cohort: "MCA '23",
      quote: "Collaborative peer culture and supportive faculty made learning inspiring. The campus placement drives opened global opportunities.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop"
    },
    {
      name: "Aditya Varma",
      cohort: "B.Tech EEE '22",
      quote: "Faculty mentorship here is unmatched. They encourage independent research and provide continuous support for student startups.",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop"
    },
    {
      name: "Devika Menon",
      cohort: "MBA '23",
      quote: "The management program bridged the gap between theory and industry realities through case studies and executive seminars.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
    }
  ];

  // Group into pages of 2 items each
  const totalPages = Math.ceil(testimonials.length / 2);
  const [currentPage, setCurrentPage] = useState(0);

  const prevPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const nextPage = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  const currentTestimonials = testimonials.slice(currentPage * 2, currentPage * 2 + 2);
  const progressPercent = ((currentPage + 1) / totalPages) * 100;

  return (
    <section className="py-24 bg-secondary/35 border-y border-secondary/60">
      <Container>
        {/* DESKTOP VIEW */}
        <div className="hidden md:block bg-white rounded-2xl border border-gray-200/70 p-12 lg:p-14 shadow-sm relative">
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-[1.5px] w-8 bg-primary/40"></div>
              <span className="text-primary text-xs md:text-sm font-bold tracking-[0.2em] uppercase">Student Voices</span>
            </div>
            <Heading level={2} className="text-dark tracking-tight">Student Stories</Heading>
          </div>

          <div className="h-px w-full bg-gray-200/80 mb-12"></div>

          {/* Testimonials Content with Smooth Transition */}
          <div className="grid grid-cols-2 gap-10 relative min-h-[170px] transition-opacity duration-300">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200/80 -translate-x-1/2"></div>
            {currentTestimonials.map((test, index) => (
              <div key={index} className="flex flex-row gap-6 animate-fade-in">
                <div className="w-36 h-36 shrink-0 relative rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                  <Image src={test.image} alt={test.name} fill sizes="144px" className="object-cover" />
                </div>
                <div className="flex flex-col justify-between flex-grow py-1">
                  <p className="text-muted text-sm md:text-[14.5px] leading-relaxed mb-6 italic">
                    &quot;{test.quote}&quot;
                  </p>
                  <div className="flex items-center justify-between mt-auto w-full pt-2 border-t border-gray-100">
                    <span className="font-bold text-dark text-sm">{test.name}</span>
                    <span className="text-primary text-xs font-semibold">{test.cohort}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-gray-200/80 mt-12 mb-8"></div>

          {/* Footer Controls with Interactive Page Numbers & Progress Bar */}
          <div className="flex flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3 text-sm font-bold w-20">
              <span className="text-primary font-bold text-base">
                {String(currentPage + 1).padStart(2, "0")}
              </span>
              <span className="text-gray-300 font-normal">|</span>
              <span className="text-muted font-medium text-sm">
                {String(totalPages).padStart(2, "0")}
              </span>
            </div>

            {/* Dynamic Progress Bar */}
            <div className="h-[3px] w-full max-w-xl bg-gray-200/80 flex-grow relative rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            {/* Interactive Arrows */}
            <div className="flex items-center gap-3 w-[92px] justify-end">
              <button
                onClick={prevPage}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-dark hover:bg-secondary/80 hover:text-primary transition-colors cursor-pointer border border-secondary"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={nextPage}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE VIEW */}
        <div className="block md:hidden">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-[1.5px] w-8 bg-primary/40"></div>
              <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Student Voices</span>
            </div>
            <Heading level={2} className="text-dark tracking-tight">
              Student Stories
            </Heading>
          </div>

          {/* Active Mobile Card */}
          <div className="bg-white rounded-2xl border border-gray-200/70 p-6 shadow-sm flex flex-col min-h-[260px] justify-between">
            {testimonials[currentPage] && (
              <>
                <div className="flex gap-4 mb-6 items-start">
                  <div className="relative shrink-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden relative shadow-sm border border-gray-100">
                      <Image
                        src={testimonials[currentPage].image}
                        alt={testimonials[currentPage].name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1.5 -right-1.5 bg-primary text-white p-1 rounded-full border-2 border-white">
                      <Quote size={10} className="fill-white" />
                    </div>
                  </div>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed italic pt-1">
                    &quot;{testimonials[currentPage].quote}&quot;
                  </p>
                </div>
                <div className="h-[1px] w-full bg-gray-100 mb-4 mt-auto"></div>
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold text-dark text-sm">{testimonials[currentPage].name}</span>
                  <span className="text-primary text-xs font-semibold">{testimonials[currentPage].cohort}</span>
                </div>
              </>
            )}
          </div>

          {/* Mobile Navigation Controls */}
          <div className="flex items-center justify-between gap-4 mt-6 px-2">
            <div className="flex items-center gap-2 text-xs font-bold text-muted font-sans">
              <span className="text-primary font-bold">{String(currentPage + 1).padStart(2, "0")}</span>
              <span>/</span>
              <span>{String(testimonials.length).padStart(2, "0")}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1))}
                aria-label="Previous story"
                className="w-10 h-10 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-dark hover:bg-gray-50 shadow-sm cursor-pointer"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={() => setCurrentPage((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0))}
                aria-label="Next story"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 shadow-md cursor-pointer"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
