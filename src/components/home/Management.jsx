import Image from "next/image";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function Management() {
  const management = [
    {
      name: "Dr. K. Moidu",
      role: "Founder",
      image: "/leader-moidu.jpg",
      desc: "Ph.D. Stanford University • 28+ years spearheading higher education governance, foundational engineering infrastructure, and global academic affiliations."
    },
    {
      name: "Dr. Navas K. M",
      role: "Chairman",
      image: "/leader-navas.jpg",
      desc: "Executive MBA • Former Advisory Council Member at Tech Council; pioneer in corporate research partnerships, enterprise scaling, and university endowment stewardship."
    },
    {
      name: "Dr. Aysha Nazreen",
      role: "Executive Trustee",
      image: "/leader-aysha.jpg",
      desc: "Ph.D. Robotics & Systems • IEEE Fellow, oversight of multidisciplinary engineering curriculum design, faculty excellence metrics, and ABET accreditation regimes."
    }
  ];

  return (
    <section className="py-24 bg-secondary/35 border-y border-secondary/60">
      <Container className="text-center">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Leadership</span>
          <div className="h-[1.5px] w-8 bg-primary/40"></div>
        </div>

        <Heading level={2} className="text-dark mb-4 tracking-tight">Board of Management</Heading>
        <p className="text-muted text-sm md:text-base max-w-3xl mx-auto mb-16 px-4 leading-relaxed">
          Guided by experienced leadership committed to academic excellence, innovation, and institutional growth.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {management.map((person, index) => (
            <div key={index} className="bg-white rounded-2xl border border-gray-200/70 pt-12 pb-10 px-8 relative shadow-sm hover:shadow-xl flex flex-col items-center text-center overflow-hidden hover:-translate-y-2 transition-all duration-500">
              {/* Top Colored Strip */}
              <div className="absolute top-0 left-0 w-full h-[6px] bg-primary"></div>

              {/* Profile Image */}
              <div className="w-36 h-36 rounded-2xl overflow-hidden relative shadow-sm mb-6 border border-gray-100 bg-secondary/30">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <Heading level={4} className="text-dark mb-1 font-bold">{person.name}</Heading>
              <p className="text-primary font-bold text-xs tracking-wider uppercase mb-5">{person.role}</p>
              <p className="text-muted text-xs leading-relaxed px-2">
                {person.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

