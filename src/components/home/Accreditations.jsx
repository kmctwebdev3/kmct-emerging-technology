import Image from "next/image";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function Accreditations() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <Container className="text-center">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Accreditations</span>
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
        </div>

        {/* Main Heading */}
        <Heading level={2} className="text-dark mb-5 tracking-tight">
          Accreditation & Affiliations
        </Heading>

        {/* Description */}
        <p className="text-muted text-sm md:text-base leading-relaxed max-w-3xl mx-auto mb-16 px-4">
          KMCT Institute of Emerging Technology and Management and its departments are accredited and approved by AICTE (New Delhi) and affiliated to APJ Abdul Kalam Technological University (KTU), adhering to stringent quality frameworks.
        </p>

        {/* Logos Grid */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-24">
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md p-6 flex items-center justify-center transition-all duration-300">
            <div className="relative w-28 h-20 md:w-36 md:h-24">
              <Image src="/image.png" alt="Accreditation" fill className="object-contain" />
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md p-6 flex items-center justify-center transition-all duration-300">
            <div className="relative w-28 h-20 md:w-36 md:h-24">
              <Image src="/image.png" alt="Affiliation" fill className="object-contain" />
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md p-6 flex items-center justify-center transition-all duration-300">
            <div className="relative w-28 h-20 md:w-36 md:h-24">
              <Image src="/image.png" alt="Certifications" fill className="object-contain" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

