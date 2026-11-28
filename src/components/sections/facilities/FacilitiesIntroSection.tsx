import Container from "@/components/layout/Container";
import { Animate } from "@/components/animations";
import type { FacilitiesIntroData } from "@/template/facilities/types";

export interface FacilitiesIntroSectionProps {
  data: FacilitiesIntroData;
  className?: string;
}

export default function FacilitiesIntroSection({
  data,
  className = "",
}: FacilitiesIntroSectionProps) {
  const {
    eyebrow,
    title,
    highlightText,
    description,
    paragraphs: dataParagraphs,
  } = data || {};

  // Format eyebrow clean text matching other sections
  const cleanEyebrow = eyebrow
    ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, "").trim()
    : "ABOUT OUR FACILITIES";

  // Split description by double newlines into clean paragraphs (with fallback to dataParagraphs)
  const paragraphs: string[] = description
    ? description.split("\n\n").filter((p: string) => p.trim().length > 0)
    : dataParagraphs && dataParagraphs.length > 0
      ? dataParagraphs
      : [];

  return (
    <section
      id="overview"
      className={`w-full bg-white pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-6 sm:pb-8 md:pb-10 ${className}`}
    >
      <Container>
        <div className="flex flex-col items-start text-left max-w-4xl">
          {cleanEyebrow && (
            <Animate
              as="div"
              variant="fadeUp"
              className="flex items-center gap-2.5 mb-4 sm:mb-5"
            >
              <span className="w-5 sm:w-6 h-[2px] bg-primary inline-block" />
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-primary">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] xl:text-[44px] font-bold text-dark tracking-tight leading-[1.18] mb-6"
          >
            <span>{title} </span>
            {highlightText && (
              <span className="text-primary">{highlightText}</span>
            )}
          </Animate>

          {paragraphs.length > 0 && (
            <Animate
              as="div"
              variant="fadeUp"
              delay={0.15}
              className="space-y-4 text-sm sm:text-[14.5px] leading-relaxed text-muted font-normal max-w-3xl"
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Animate>
          )}
        </div>
      </Container>
    </section>
  );
}
