import Image from "next/image";
import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Side: Campus Image */}
          <div className="lg:col-span-5 w-full">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[1/1] xl:aspect-[4/3] rounded-2xl sm:rounded-[22px] overflow-hidden shadow-md border border-gray-200/80">
              <Image
                src="/overview-building.jpg"
                alt="KMCT Campus Building"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                className="object-cover object-center"
              />
              {/* Subtle bottom slider indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center justify-center">
                <div className="w-14 h-1 rounded-full bg-white/40 overflow-hidden flex shadow-xs">
                  <div className="w-1/2 h-full bg-primary" />
                  <div className="w-1/2 h-full bg-white/70" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Overview Content */}
          <div className="lg:col-span-7 flex flex-col justify-center items-start text-left w-full">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="w-7 h-[1.5px] bg-primary/40"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs md:text-sm">Overview</span>
            </div>

            {/* Heading */}
            <Heading level={2} className="text-xl sm:text-2xl lg:text-[28px] font-bold text-dark tracking-tight leading-snug mb-4">
              Where Engineering Meets Possibility
            </Heading>

            {/* Body Paragraphs */}
            <div className="space-y-4 text-muted text-xs sm:text-[13.5px] md:text-sm leading-relaxed text-justify mb-8 w-full">
              <p>
                KMCT Institute of Emerging Technology and Management is committed to shaping future-ready engineers through quality education, hands-on learning and a culture of innovation. Our institution combines academic rigor with real-world exposure to help students build meaningful careers and create a positive impact on society.  KMCT Institute of Emerging Technology and Management is committed to shaping future-ready engineers through quality education, hands-on learning and a culture of innovation. Our institution combines academic rigor with real-world exposure to help students build meaningful careers and create a positive impact on society. KMCT Institute of Emerging Technology and Management is committed to shaping future-ready engineers through quality education,
              </p>
              <p>
                hands-on learning and a culture of innovation. Our institution combines academic rigor with real-world exposure to help students build meaningful careers and create a positive impact on society. KMCT Institute of Emerging Technology and Management is committed to shaping future-ready engineers through quality education, hands-on learning and a culture of innovation. Our institution combines academic rigor with real-world exposure to help students build meaningful careers and create a positive impact on society. shaping future-ready engineers through quality education,
              </p>
            </div>

            {/* Visual Tour Button */}
            <div>
              <Link
                href="https://virtualtour.kmct.org/#media-name=KMCT%20Institute%20of%20Technology%20%26%20Management"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white font-medium text-sm px-6 py-3 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                >
                  <text
                    x="12"
                    y="9.5"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="currentColor"
                    stroke="none"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="var(--font-plus-jakarta), sans-serif"
                    letterSpacing="-0.3px"
                  >
                    360°
                  </text>
                  <path d="M4 14.5c1.8 3.5 5.2 5.5 8 5.5 4.5 0 8-3.5 8-5.5" />
                  <path d="M19 12l1 2.5-2.5.5" />
                </svg>
                <span>Visual Tour</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
