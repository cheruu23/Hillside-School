import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "@/components/SectionTitle";

const programs = [
  {
    title: "Early Childhood",
    description:
      "A nurturing foundation for ages 3\u20135, where curiosity is sparked through play-based learning, creativity, and social development.",
    image: "/images/early-childhood.jpg",
  },
  {
    title: "Primary School",
    description:
      "Grades 1\u20138 with a comprehensive curriculum that builds strong academic foundations while nurturing creativity, critical thinking, and character.",
    image: "/images/primary-school.jpg",
  },
  {
    title: "Secondary School",
    description:
      "Grades 9\u201312 preparing students for higher education and beyond, with rigorous academics, leadership opportunities, and college counseling.",
    image: "/images/secondary-school.jpg",
  },
];

export default function ProgramsOverview() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="bg-pale-mint py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionTitle
          eyebrow="ACADEMIC PROGRAMS"
          title="Building Knowledge, Step by Step"
          className="mb-12 md:mb-16"
        />

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`bg-white rounded-lg overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)] ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-xl md:text-2xl text-forest">
                  {program.title}
                </h3>
                <p className="font-body text-base text-muted-text mt-3 leading-relaxed">
                  {program.description}
                </p>
                <Link
                  to="/academics"
                  className="inline-block font-body font-bold text-sm text-gold mt-4 hover:underline"
                >
                  Learn More &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
