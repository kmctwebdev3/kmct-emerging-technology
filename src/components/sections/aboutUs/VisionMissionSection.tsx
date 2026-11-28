import Container from "@/components/layout/Container";
import { FiEye } from "react-icons/fi";
import { Animate, Stagger } from "@/components/animations";
import type { VisionMissionData } from "@/template/about/types";

export interface VisionMissionSectionProps {
  data?: VisionMissionData;
  eyebrow?: string;
  title?: string;
}

export default function VisionMissionSection({
  data,
  eyebrow = "VISION & MISSION",
  title = "Vision & Mission",
}: VisionMissionSectionProps) {
  const items = data || [];
  if (items.length === 0) return null;

  return (
    <section id="vision-mission" className="w-full bg-white py-16 md:py-24">
      <Container>
        {/* Centered Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-12 md:mb-16">
          <Animate as="div" variant="fadeUp" className="flex items-center gap-3 mb-3">
            <span className="w-8 md:w-10 h-px bg-gray-400" />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </span>
            <span className="w-8 md:w-10 h-px bg-gray-400" />
          </Animate>

          <Animate
            as="h2"
            variant="fadeUp"
            className="text-3xl md:text-4xl lg:text-[40px] font-bold text-dark tracking-tight"
          >
            {title}
          </Animate>
        </div>

        {/* 2-Column Cards Grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {items.map((item, index) => {
            const cleanDescription = (item.description || '').replace(/^["“]|["”]$/g, "");
            return (
              <Animate
                as="div"
                key={item.id || index}
                variant="fadeUp"
                delay={index * 0.15}
                className="relative rounded-[10px] bg-[#FAF5F6] border-l-[3.5px] border-l-[#6B2D46] p-8 sm:p-12 md:p-14 lg:p-16 text-center flex flex-col items-center justify-center transition-all duration-300 hover:shadow-md"
              >
                {/* Circular Icon with Outline */}
                <div className="mb-5 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#6B2D46]/40 text-primary">
                  <FiEye className="h-4 w-4 sm:h-5 sm:w-5 stroke-[1.8]" />
                </div>

                {/* Card Title */}
                <h3 className="mb-5 font-serif text-xl sm:text-2xl font-bold text-primary break-words [overflow-wrap:anywhere] max-w-full">
                  {item.title}
                </h3>

                {/* Quoted Description */}
                <p className="text-sm sm:text-[14px] md:text-[15px] leading-relaxed text-dark max-w-md italic break-words [overflow-wrap:anywhere] max-w-full">
                  &ldquo;{item.description.replace(/^["“]|["”]$/g, "")}&rdquo;
                </p>
              </Animate>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
