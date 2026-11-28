"use client";

import Container from "@/components/layout/Container";
import { Animate, Stagger, AnimatedCounter } from "@/components/animations";
import type { AboutStatItem } from "@/template/about/types";

export interface AboutStatsSectionProps {
  stats?: AboutStatItem[];
}

export default function AboutStatsSection({ stats }: AboutStatsSectionProps) {
  if (!stats || stats.length === 0) return null;

  return (
    <section
      aria-label="Key Statistics and Institutional Metrics"
      className="w-[90%] mx-auto bg-[#FAF6F6] py-8 sm:py-10 md:py-14 rounded-2xl sm:rounded-3xl border border-[#521C2B]/10 shadow-[0_4px_20px_rgba(82,28,43,0.04)] my-6 sm:my-10"
    >
      <Container>
        <Stagger
          delayChildren={0.1}
          staggerChildren={0.12}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-10 sm:gap-y-12 gap-x-6 sm:gap-8 items-center justify-center"
        >
          {stats.map((stat, index) => {
            return (
              <Animate
                as="div"
                key={stat.id || index}
                variant="fadeUp"
                className="flex flex-col items-center justify-center text-center px-2 min-w-0 max-w-full overflow-hidden group"
              >
                <span className="font-serif text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-normal leading-none text-[#521C2B] tracking-normal break-words [overflow-wrap:anywhere] max-w-full transition-transform duration-300 group-hover:scale-105">
                  <AnimatedCounter value={stat.value} delay={index * 0.12} duration={2} />
                </span>
                <span className="mt-3.5 sm:mt-4 text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#887077] break-words [overflow-wrap:anywhere] max-w-full">
                  {stat.label}
                </span>
              </Animate>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
