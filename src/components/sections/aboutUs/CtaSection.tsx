import Container from "@/components/layout/Container";
import { Animate } from "@/components/animations";
import ButtonLink from "@/components/reusable/ButtonLink";

export interface CtaSectionProps {
  data: {
    title?: string;
    description?: string;
    button?: {
      label?: string;
      href?: string;
    };
  };
}

export default function CtaSection({ data }: CtaSectionProps) {
  const title = data.title || "Turn Your Ideas To Successful Ventures";
  const description =
    data.description ||
    "Join Kerala Innovation & Incubation Centre today and accelerate your startup journey with world-class mentorship, funding, and clinical validation.";
  const button = data.button;

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <Container>
        <Animate
          as="div"
          variant="fadeUp"
          className="w-full bg-brand-gradient rounded-2xl md:rounded-3xl px-8 py-10 md:px-16 md:py-12 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 shadow-lg"
        >
          {/* Content Left */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
              {title}
            </h2>
            <p className="text-white/90 text-[15px] md:text-base max-w-3xl mx-auto lg:mx-0 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Action Right */}
          {button && button.label && (
            <div className="shrink-0">
              <ButtonLink
                href={button.href || "/apply"}
                variant="header"
                className="px-12 py-3 text-[15px] hover:scale-105 transition-all shadow-sm"
              >
                {button.label}
              </ButtonLink>
            </div>
          )}
        </Animate>
      </Container>
    </section>
  );
}
