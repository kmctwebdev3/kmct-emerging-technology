import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Container from "@/components/layout/Container";

export default function NewsEventsSection() {
  const events = [
    {
      category: "Design Dept",
      date: "Oct 14, 2024",
      title: "Future Innovators: Visual Art & Design Exhibition",
      desc: "An exceptional showcase of creative product engineering and generative design."
    },
    {
      category: "Tech Dept",
      date: "Oct 16, 2024",
      title: "Tech Symposium: Advances in AI & Machine Learning",
      desc: "An exceptional showcase of creative product engineering and generative design."
    },
    {
      category: "Campus Life",
      date: "Oct 20, 2024",
      title: "Annual Cultural Fest: Tarang 2025 Highlights",
      desc: "An exceptional showcase of creative product engineering and generative design."
    }
  ];

  return (
    <section id="news" className="py-24 bg-primary text-white">
      <Container>
        
        {/* DESKTOP VIEW */}
        <div className="hidden md:block">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[1.5px] w-8 bg-white/40"></div>
              <span className="text-white/90 font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Campus Updates</span>
              <div className="h-[1.5px] w-8 bg-white/40"></div>
            </div>
            <Heading level={2} className="mb-5 tracking-tight text-white">
              News & Events
            </Heading>
            <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Stay updated with the latest campus news, upcoming events, academic highlights, and breakthrough research from KMCT Institute of Emerging Technology and Management.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-7xl mx-auto">
            {events.map((event, index) => (
              <div key={index} className="bg-white rounded-2xl p-4 flex flex-col group hover:-translate-y-2 transition-transform duration-500 shadow-xl border border-white/10">
                <div className="relative w-full h-[220px] rounded-xl overflow-hidden mb-5 shadow-sm">
                  <Image src="/hero.jpg" alt={event.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="flex justify-between items-center px-2 mb-3">
                  <span className="text-primary font-bold text-xs tracking-wider uppercase">{event.category}</span>
                  <div className="flex items-center gap-1.5 text-muted">
                    <Calendar size={14} strokeWidth={2.5} />
                    <span className="text-xs font-semibold">{event.date}</span>
                  </div>
                </div>
                <div className="flex flex-col flex-grow px-2">
                  <Heading level={3} className="text-lg md:text-xl text-dark mb-2.5 group-hover:text-primary transition-colors font-bold">{event.title}</Heading>
                  <p className="text-muted text-xs sm:text-[13px] leading-relaxed mb-6 flex-grow">{event.desc}</p>
                  <Button variant="primary" href="/news-and-events" className="w-full mt-auto py-3">
                    Explore More <ArrowRight size={16} strokeWidth={2.5} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE VIEW */}
        <div className="block md:hidden">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[1.5px] w-8 bg-white/40"></div>
              <span className="text-white/90 font-bold uppercase tracking-[0.2em] text-xs">Campus Updates</span>
              <div className="h-[1.5px] w-8 bg-white/40"></div>
            </div>
            <Heading level={2} className="mb-5 tracking-tight text-white">
              News & Events
            </Heading>
            <p className="text-white/80 max-w-2xl mx-auto text-sm leading-relaxed">
              Stay updated with the latest campus news, upcoming events, academic highlights, and breakthrough research.
            </p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 -mx-4 px-4 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {events.map((event, index) => (
              <div key={index} className="shrink-0 snap-center w-[85vw] bg-white rounded-2xl p-4 flex flex-col group hover:-translate-y-1 transition-transform duration-500 shadow-xl">
                <div className="relative w-full h-[190px] rounded-xl overflow-hidden mb-5 shadow-sm">
                  <Image src="/hero.jpg" alt={event.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="flex justify-between items-center px-1 mb-3">
                  <span className="text-primary font-bold text-xs tracking-wide">{event.category}</span>
                  <span className="text-xs text-muted font-medium">{event.date}</span>
                </div>
                <div className="flex flex-col flex-grow px-1">
                  <Heading level={4} className="text-dark text-base mb-2 group-hover:text-primary transition-colors font-bold">{event.title}</Heading>
                  <p className="text-muted text-xs leading-relaxed mb-6 flex-grow">{event.desc}</p>
                  <Button variant="primary" href="/news-and-events" className="w-full mt-auto py-3">
                    Explore More <ArrowRight size={16} strokeWidth={2.5} />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-1.5">
            <div className="w-6 h-1.5 rounded-full bg-white"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/30 cursor-pointer hover:bg-white/50 transition-colors"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/30 cursor-pointer hover:bg-white/50 transition-colors"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/30 cursor-pointer hover:bg-white/50 transition-colors"></div>
          </div>
        </div>

      </Container>
    </section>
  );
}