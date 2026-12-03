import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";

export default function CareersSection() {
  const stats = [
    { value: "99%", label: "Placement Rate" },
    { value: "₹18.5 LPA", label: "Highest Package" },
    { value: "350+", label: "Recruiting Partners" },
    { value: "₹6.5 LPA", label: "Average Package" },
  ];

  const recruiters = [
    { name: "Google", logo: "/company.png" },
    { name: "Microsoft", logo: "/company.png" },
    { name: "Apple", logo: "/company.png" },
    { name: "NVIDIA", logo: "/company.png" },
    { name: "Meta", logo: "/company.png" },
    { name: "Amazon", logo: "/company.png" },
    { name: "Goldman Sachs", logo: "/company.png" },
    { name: "Morgan Stanley", logo: "/company.png" },
    { name: "McKinsey", logo: "/company.png" },
    { name: "Stripe", logo: "/company.png" },
    { name: "Salesforce", logo: "/company.png" },
    { name: "Intel", logo: "/company.png" }
  ];

  return (
    <section id="careers" className="py-24 relative overflow-hidden text-center bg-primary">
      {/* Background Angled Shape */}
      <div
        className="absolute top-0 right-0 w-full md:w-[40%] h-full bg-secondary/5 pointer-events-none"
        style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 60% 100%)' }}
      ></div>

      <Container className="relative z-10">
        {/* Header */}
        <p className="text-white/80 text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-4">
          Placement Highlights
        </p>
        <h2 className="text-xl sm:text-2xl md:text-[28px] lg:text-3xl font-bold text-white mb-5 tracking-tight">
          Building Careers That Matter
        </h2>
        <p className="text-white/80 max-w-4xl mx-auto text-sm md:text-base leading-relaxed mb-16 px-4">
          Our dedicated Placement Cell equips students with the skills, confidence, and industry exposure needed to excel in the corporate world. Through strategic industry partnerships, career guidance, and recruitment opportunities, we help transform academic potential into professional success.
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 max-w-6xl mx-auto mb-16">
          {stats.map((stat, i) => (
            <div key={i} className={`flex flex-col items-center ${i !== stats.length - 1 ? 'md:border-r border-white/10' : ''}`}>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1.5 font-sans">{stat.value}</h3>
              <p className="text-xs text-white/70 tracking-[0.15em] uppercase font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Top Recruiters Title */}
        <div className="flex items-center justify-center gap-6 mb-12 max-w-5xl mx-auto px-4">
          <div className="h-[1px] flex-grow bg-white/20"></div>
          <h3 className="text-lg md:text-xl font-bold text-white whitespace-nowrap">
            Our Top Recruiters
          </h3>
          <div className="h-[1px] flex-grow bg-white/20"></div>
        </div>

        {/* Recruiters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto px-4 mb-12">
          {recruiters.map((company, i) => (
            <Link
              key={i}
              href="/placement"
              className="flex items-center justify-center h-[60px] rounded-xl border border-white/10 bg-white/5 hover:bg-white/15 transition-all cursor-pointer group relative overflow-hidden px-4 hover:scale-105 duration-300"
            >
              <div className="relative w-full h-8 opacity-70 group-hover:opacity-100 transition-opacity">
                <Image
                  src={company.logo}
                  alt={company.name}
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <Link
            href="/placement"
            className="inline-flex items-center gap-2.5 bg-white text-primary hover:bg-secondary font-semibold text-sm px-7 py-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
          >
            <span>Explore Placement & Training Cell</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
