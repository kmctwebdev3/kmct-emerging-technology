import Container from "@/components/layout/Container";
import { OptimizedImage } from "@/components/ui/image";
import { Animate } from "@/components/animations";
import { QuoteMarksIcon } from "@/components/ui/QuoteMarksIcon";
import type { DepartmentHodData } from "@/template/department/types";

export interface DepartmentHodProps {
  data: DepartmentHodData;
  className?: string;
}

export default function DepartmentHodSection({ data, className = "" }: DepartmentHodProps) {
  const { eyebrow, quote, message, messages: dataMessages, name, role, image, imageAlt } = data;

  // Split message string by double newlines if provided, or use messages array
  const messages: string[] = message
    ? message.split("\n\n").filter((p: string) => p.trim().length > 0)
    : dataMessages && dataMessages.length > 0
      ? dataMessages
      : [];

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+/, "").trim() : "FROM THE HEAD OF DEPARTMENT";

  return (
    <section className={`relative w-full bg-secondary py-14 sm:py-20 md:py-28 lg:py-32 overflow-hidden ${className}`}>
      <Container className="relative">
        {/* Decorative Quote Marks in Top Right matching exact graphic */}
        <div className="absolute top-3 right-3 sm:top-6 sm:right-8 md:top-8 md:right-12 pointer-events-none select-none">
          <QuoteMarksIcon className="w-8 sm:w-14 md:w-20 lg:w-[84px] h-auto text-primary opacity-60 sm:opacity-80 lg:opacity-100" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Column: HOD Portrait with Layered Plum Offset Accent */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <Animate as="div" variant="fadeUp" className="relative w-full max-w-[270px] sm:max-w-[340px] lg:max-w-[380px] ml-3 sm:ml-6 mt-3 sm:mt-6">
              {/* Decorative Plum Offset Background Accent in Top-Left */}
              <div
                className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-[15px] bg-primary -z-10 shadow-sm"
              />

              {/* Main Portrait Frame */}
              <div className="relative z-10 w-full aspect-[4/5] rounded-[18px] sm:rounded-[20px] overflow-hidden shadow-2xl bg-white">
                {image ? (
                  <OptimizedImage
                    src={image}
                    alt={imageAlt || name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-[50%_15%]"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                    HOD Portrait
                  </div>
                )}
              </div>
            </Animate>
          </div>

          {/* Right Column: Quote, Message, and Attribution */}
          <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-8 xl:pr-12">
            {/* Eyebrow */}
            {cleanEyebrow && (
              <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-3 sm:mb-5">
                <span className="w-5 sm:w-6 h-[2px] bg-primary inline-block" />
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-primary">
                  {cleanEyebrow}
                </span>
              </Animate>
            )}

            {/* Featured Quote */}
            <Animate
              as="h3"
              variant="fadeUp"
              delay={0.08}
              className="text-lg sm:text-2xl md:text-[25px] lg:text-[27px] font-bold text-dark leading-[1.3] tracking-tight mb-4 sm:mb-6"
            >
              &ldquo;{quote.replace(/^["“]+|["”]+$/g, "")}&rdquo;
            </Animate>

            {/* Body Messages */}
            {messages.length > 0 && (
              <Animate
                as="div"
                variant="fadeUp"
                delay={0.15}
                className="space-y-4 text-xs sm:text-sm md:text-[14px] leading-relaxed text-muted mb-8 font-normal"
              >
                {messages.map((msg, idx) => (
                  <p key={idx}>{msg}</p>
                ))}
              </Animate>
            )}

            {/* Signature Block with Vertical Left Plum Accent Bar */}
            <Animate as="div" variant="fadeUp" delay={0.25} className="border-l-[2.5px] border-[#542B3C] pl-3.5 sm:pl-4 py-0.5">
              <h4 className="font-bold text-dark text-sm sm:text-[15px] tracking-tight">
                {name}
              </h4>
              <p className="text-xs sm:text-[13px] text-gray-500 font-normal mt-0.5">
                {role}
              </p>
            </Animate>
          </div>
        </div>
      </Container>
    </section>
  );
}
