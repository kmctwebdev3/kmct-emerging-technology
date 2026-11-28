import { OptimizedImage } from "@/components/ui/image";
import { Animate } from "@/components/animations";
import type { LeadershipData } from "@/template/about/types";
import Container from "@/components/layout/Container";

export interface LeadershipSectionProps {
  data: LeadershipData;
}

export default function LeadershipSection({ data }: LeadershipSectionProps) {
  const { members = [] } = data;

  if (members.length === 0) return null;

  return (
    <section className="w-full bg-[#fefefe] py-16 md:py-24">
      <Container>
        <div className="space-y-12 sm:space-y-16 max-w-8xl mx-auto">
          {members.map((leader, index) => {
            const isEven = index % 2 === 0;
            const messages = Array.isArray(leader.messages) ? leader.messages : [];
            const headingTitle =
              leader.title ||
              (leader.role ? `${leader.role} Message` : "Leadership Message");

            return (
              <Animate
                key={leader.id || index}
                as="div"
                variant="fadeUp"
                className="bg-white rounded-none sm:rounded-sm border border-gray-100 shadow-[0_2px_24px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[440px]">
                  {/* Photo Column - Flushed Edge-to-Edge */}
                  <div
                    className={`relative w-full h-[380px] sm:h-[460px] lg:h-auto min-h-[420px] bg-gray-100 ${isEven ? "lg:col-span-5 lg:order-1" : "lg:col-span-5 lg:order-2"
                      }`}
                  >
                    {leader.image ? (
                      <OptimizedImage
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-[50%_25%]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-100">
                        No Photo
                      </div>
                    )}

                    {/* Dark Plum Overlay Banner at Bottom of Photo */}
                    <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 bg-primary py-3.5 sm:py-4 px-6 text-center shadow-md z-10">
                      <h4 className="text-white font-medium text-lg sm:text-xl tracking-wide">
                        {leader.name}
                      </h4>
                      <p className="text-white/80 text-xs sm:text-[13px] font-normal tracking-wide mt-0.5">
                        {leader.role}
                      </p>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`relative p-8 sm:p-12 lg:p-14 xl:py-14 xl:px-16 flex flex-col justify-center bg-white ${isEven ? "lg:col-span-7 lg:order-2" : "lg:col-span-7 lg:order-1"
                      }`}
                  >
                    {/* Decorative Corner Border Frame */}
                    {isEven ? (
                      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 w-44 sm:w-64 md:w-80 lg:w-[45%] h-[76%] border-t border-r border-[#E0E0E0] pointer-events-none" />
                    ) : (
                      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 w-44 sm:w-64 md:w-80 lg:w-[45%] h-[76%] border-t border-l border-[#E0E0E0] pointer-events-none" />
                    )}

                    {/* Quotation Mark Icon */}
                    <div
                      className={`absolute text-primary select-none pointer-events-none ${isEven
                        ? "top-10 right-10 sm:top-12 sm:right-12"
                        : "top-10 right-8 sm:top-12 sm:right-12"
                        }`}
                    >
                      <svg
                        className="w-7 h-7 sm:w-8 sm:h-8 fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    {/* Eyebrow: Dash line + Role */}
                    <div className="flex items-center gap-3 mb-3.5 z-10">
                      <span className="w-8 sm:w-10 h-px bg-gray-400" />
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        {(leader.role || "").toUpperCase()}
                      </span>
                    </div>

                    {/* Heading */}
                    <h3 className="text-xl sm:text-2xl md:text-[25px] font-bold text-dark leading-snug mb-5 pr-14 z-10">
                      {headingTitle}
                    </h3>

                    {/* Paragraphs */}
                    {messages.length > 0 && (
                      <div className="space-y-4 text-muted text-xs sm:text-[13px] md:text-[13.5px] leading-relaxed max-w-2xl z-10">
                        {messages.map((message, i) => (
                          <p key={i}>{message}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Animate>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
