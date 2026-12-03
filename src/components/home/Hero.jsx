import Image from "next/image";
import Link from "next/link";
import { Megaphone, ArrowRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full min-h-65 sm:min-h-80 md:min-h-[50vh] lg:min-h-[60vh] flex flex-col justify-center overflow-hidden pb-10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.jpg"
            alt="KMCT Campus"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-black/40 z-0" />

        <Container className="relative z-10 grid lg:grid-cols-2 gap-8 items-center py-12 sm:py-16 md:py-18 lg:py-16">
          <div className="text-white space-y-4 md:space-y-6">
            <span className="text-white uppercase tracking-widest font-semibold text-xs md:text-sm">LEARN • BUILD • INNOVATE</span>
            <Heading level={1} className="text-2xl sm:text-3xl md:text-[34px] lg:text-4xl font-bold leading-tight text-white tracking-tight break-words">
              Engineering the Future <br />
              Through Knowledge & <br />
              Innovation.
            </Heading>
            <p className="text-white/85 max-w-lg text-xs sm:text-sm md:text-base leading-relaxed">
              KMCT Institute of Emerging Technology and Management provides a dynamic learning
              environment that blends academic excellence with industry
              exposure, research and innovation.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-2 w-full">
              <Button variant="primary" href="#academics" className="w-full sm:w-auto">
                Explore Programmes
              </Button>
              <Button variant="secondary" href="/admission" className="w-full sm:w-auto">
                Apply Now <ArrowUpRight size={18} />
              </Button>
            </div>
          </div>

          {/* LATEST UPDATES (Desktop right column) */}
          <div className="hidden lg:flex justify-end">
            <div className="bg-primary/95 backdrop-blur-md p-5 rounded-2xl w-full max-w-[380px] text-white shadow-2xl border border-white/10">
              <Link href="/news-and-events" className="flex items-center justify-between mb-3 cursor-pointer group">
                <div className="flex items-center gap-2">
                  <Megaphone size={18} className="fill-white" />
                  <Heading level={3} className="text-base font-bold tracking-wide">Latest Updates</Heading>
                </div>
                <ArrowRight size={16} className="opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Link>

              <div className="h-[1px] w-full bg-white/20 mb-3"></div>

              <div className="space-y-3">
                <Link href="/admission" className="block group cursor-pointer">
                  <p className="text-[11px] text-white/70 font-semibold mb-0.5 tracking-wider">28 Sep 2025</p>
                  <h4 className="font-bold text-sm mb-0.5 group-hover:text-secondary transition-colors">Admissions Open for 2026–27</h4>
                  <p className="text-xs text-white/80 leading-snug">Applications are now available for all B.Tech programs.</p>
                </Link>

                <div className="h-[1px] w-full bg-white/10"></div>

                <Link href="/placement" className="block group cursor-pointer">
                  <p className="text-[11px] text-white/70 font-semibold mb-0.5 tracking-wider">20 Sep 2025</p>
                  <h4 className="font-bold text-sm mb-0.5 group-hover:text-secondary transition-colors">Placement Drive – 2025</h4>
                  <p className="text-xs text-white/80 leading-snug">Top recruiters visited the campus for the final round.</p>
                </Link>
              </div>
            </div>
          </div>
        </Container>

        {/* FLASH NEWS */}
        <div className="absolute bottom-0 w-full flex h-10 z-20 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
          {/* Left Label */}
          <div className="bg-secondary text-primary flex items-center justify-center px-4 md:px-8 shrink-0">
            <Megaphone size={14} className="mr-2" />
            <span className="font-bold text-xs tracking-widest">FLASH NEWS</span>
          </div>
          {/* Right Scrolling News */}
          <Link href="/news-and-events" className="flex-grow backdrop-blur-md overflow-hidden flex items-center group cursor-pointer h-full">
            <marquee className="text-white/90 font-medium text-xs leading-10 w-full" scrollamount="6">
              Admissions Open 2026–27: Applications Now Available for B.Tech & M.Tech &nbsp; &nbsp; | &nbsp; &nbsp; Campus Placement Drive Underway &nbsp; &nbsp; | &nbsp; &nbsp; Accredited by AICTE & KTU
            </marquee>
          </Link>
        </div>
      </section>
    </>
  );
}
