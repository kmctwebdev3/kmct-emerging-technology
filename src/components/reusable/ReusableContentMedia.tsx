import { FiArrowRight } from "react-icons/fi";

import type { ContentMediaData } from "@/types/content-media.types";
import Container from "@/components/layout/Container";
import ButtonLink from "@/components/reusable/ButtonLink";
import SectionHeading from "@/components/reusable/SectionHeading";
import { OptimizedImage } from "@/components/ui/image";
import { Animate } from "../animations";

type ContentMediaProps = {
  data: ContentMediaData;
  className?: string;
};

export default function ReusableContentMedia({
  data,
  className = "",
}: ContentMediaProps) {
  const {
    eyebrow,
    heading,
    description,
    image,
    imageAlt = "",
    imagePosition = "right",
    button,
  } = data;

  const isImageLeft = imagePosition === "left";

  return (
    <section className={`w-full bg-white py-8 md:py-12 lg:py-16 ${className}`}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text Content (60% width ratio on desktop) */}
          <div
            className={`flex flex-col items-start text-left lg:col-span-7 ${
              isImageLeft ? "lg:order-2" : "lg:order-1"
            }`}
          >
            {eyebrow && (
              <div className="mb-3 md:mb-4 flex items-center gap-3 max-w-full">
                {/* Vertical Bar accent line */}
                <div className="h-5 w-0.5 bg-primary rounded-md shrink-0" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-muted break-words [overflow-wrap:anywhere] max-w-full">
                  {eyebrow}
                </span>
              </div>
            )}
            
            <h2 className="mb-4 md:mb-6 text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl leading-tight text-gradient">
              {heading}
            </h2>

            {description && (
              <Animate as="p" variant="fadeUp"  className="text-sm leading-relaxed  text-muted md:text-base lg:text-[15px]  whitespace-pre-line">
                {description}
              </Animate>
            )}

            {button && button.label && button.href && (
              <Animate delay={0.3} variant="fadeUp" trigger="mount" className="mt-6 md:mt-8">
                <ButtonLink
                  href={button.href}
                  target={button.target || "_self"}
                  variant="primary"
                  className="inline-flex items-center gap-2"
                >
                  <span>{button.label}</span>
                  <FiArrowRight className="h-4 w-4" />
                </ButtonLink>
              </Animate>
            )}
          </div>

          {/* Image (40% width ratio on desktop) */}
          <div
            className={`lg:col-span-5 ${
              isImageLeft ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <Animate  variant={imagePosition === "right" ? "fadeLeft" : "fadeRight"}  className="relative mx-auto w-full aspect-[16/10] overflow-hidden rounded-2xl shadow-xl  hover:shadow-2xl">
              {image && (
                <OptimizedImage
                  src={image}
                  alt={imageAlt || heading}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              )}
            </Animate>
          </div>
        </div>
      </Container>
    </section>
  );
}
