import Container from "@/components/layout/Container";

export default function WelcomeStats() {
  const stats = [
    {
      value: "2500+",
      label: "Enrolled Students",
      desc: "Thriving campus community of passionate engineers, creators and innovators.",
    },
    {
      value: "95%+",
      label: "Placement Rate",
      desc: "Consistent career recruitment across premier global technology enterprises.",
    },
    {
      value: "150+",
      label: "Expert Faculty",
      desc: "Doctoral mentors, industry veterans and dedicated academic researchers.",
    },
    {
      value: "25+",
      label: "Years of Excellence",
      desc: "Pioneering technical education, ethics, and innovation since inception.",
    },
  ];

  return (
    <section className="bg-secondary/35 border-y border-secondary/60 py-16">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200/70 shadow-xs hover:shadow-md px-6 pb-8 pt-10 relative flex flex-col items-center text-center mt-5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white px-7 py-2 rounded-xl font-bold text-lg tracking-wide shadow-md font-sans">
                {stat.value}
              </div>
              <h4 className="text-primary font-bold text-xs tracking-[0.2em] uppercase mb-2 mt-3">
                {stat.label}
              </h4>
              <p className="text-muted text-xs leading-relaxed max-w-[220px]">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
