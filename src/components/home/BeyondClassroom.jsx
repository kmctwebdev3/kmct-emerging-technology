import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";

export default function BeyondClassroom() {
  return (
    <section id="life" className="py-20 md:py-24 bg-secondary/35 border-t border-secondary/60">
      <Container className="text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Life at KMCT</span>
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-[28px] lg:text-3xl font-bold text-dark mb-3 tracking-tight">Beyond the Classroom</h2>
        <p className="text-muted text-sm md:text-base max-w-2xl mx-auto mb-14 leading-relaxed">
          Experience a vibrant campus atmosphere enriched with clubs, technical symposiums, cultural fests, and athletic competitions.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] mb-12">
          <Link href="/gallery" className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-gray-200/60">
            <Image src="/students.jpg" alt="Student Life" fill className="object-cover group-hover:scale-110 transition-transform duration-700"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-semibold text-sm flex items-center gap-1.5">View Gallery <ArrowUpRight size={16} /></span>
            </div>
          </Link>
          <Link href="/gallery" className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-gray-200/60">
            <Image src="/hero.jpg" alt="Campus Life" fill className="object-cover group-hover:scale-110 transition-transform duration-700"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-white font-semibold text-xs flex items-center gap-1">Campus Hub <ArrowUpRight size={14} /></span>
            </div>
          </Link>
          <Link href="/clubs-and-associations" className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-gray-200/60">
            <Image src="/students.jpg" alt="Clubs & Activities" fill className="object-cover group-hover:scale-110 transition-transform duration-700"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-white font-semibold text-xs flex items-center gap-1">Clubs & Teams <ArrowUpRight size={14} /></span>
            </div>
          </Link>
          <Link href="/gallery" className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-gray-200/60">
            <Image src="/hero.jpg" alt="Cultural Events" fill className="object-cover group-hover:scale-110 transition-transform duration-700"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-white font-semibold text-xs flex items-center gap-1">Events & Fests <ArrowUpRight size={14} /></span>
            </div>
          </Link>
          <Link href="/gallery" className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-gray-200/60">
            <Image src="/students.jpg" alt="Student Community" fill className="object-cover group-hover:scale-110 transition-transform duration-700"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-white font-semibold text-xs flex items-center gap-1">Student Community <ArrowUpRight size={14} /></span>
            </div>
          </Link>
        </div>
        <div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 border border-gray-200/80 hover:border-primary bg-white text-dark hover:text-primary font-semibold text-sm px-7 py-3 rounded-xl shadow-xs hover:shadow-md transition-all"
          >
            <span>Explore Campus Life & Gallery</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

