import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import WelcomeStats from "@/components/home/WelcomeStats";
import Accreditations from "@/components/home/Accreditations";
import Academics from "@/components/home/Academics";
import SignatureEvents from "@/components/home/SignatureEvents";
import Management from "@/components/home/Management";
import Facilities from "@/components/home/Facilities";
import CareersSection from "@/components/home/CareersSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsEventsSection from "@/components/home/NewsEventsSection";
import AwardsSection from "@/components/home/AwardsSection";
import BeyondClassroom from "@/components/home/BeyondClassroom";

export default function HomePage() {
  return (
    <div className="w-full bg-background text-foreground font-sans">
      <Hero />
      <AboutSection />
      <WelcomeStats />
      <Accreditations />
      <Academics />
      <SignatureEvents />
      <Management />
      <Facilities />
      <CareersSection />
      <TestimonialsSection />
      <NewsEventsSection />
      <AwardsSection />
      <BeyondClassroom />
    </div>
  );
}
