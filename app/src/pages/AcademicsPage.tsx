import { useState } from "react";
import { ChevronDown, Calculator, FlaskConical, Languages, BookOpen, Palette, Cpu } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const subjects = [
  { icon: Calculator, title: "Mathematics" },
  { icon: FlaskConical, title: "Sciences" },
  { icon: Languages, title: "Languages" },
  { icon: BookOpen, title: "Social Studies" },
  { icon: Palette, title: "Arts & Culture" },
  { icon: Cpu, title: "Technology" },
];

const programs = [
  {
    title: "Early Childhood Education",
    badge: "Ages 3\u20135",
    description: "Our Early Childhood program provides a nurturing, play-based learning environment where young children develop foundational skills in literacy, numeracy, and social interaction. Through structured play, creative activities, and guided exploration, children build the curiosity and confidence that will serve them throughout their academic journey.",
    features: [
      "Play-based learning curriculum",
      "Early literacy and numeracy foundations",
      "Arts, music, and movement programs",
      "Outdoor play and physical development",
      "Social-emotional learning",
      "Low student-to-teacher ratio (12:1)",
    ],
  },
  {
    title: "Primary School",
    badge: "Grades 1\u20138",
    description: "The Primary School program builds strong academic foundations across core subjects while nurturing creativity, critical thinking, and character. Students engage in hands-on learning, collaborative projects, and extracurricular activities that develop the whole child.",
    features: [
      "Core subjects: Math, Science, English, Amharic, Social Studies",
      "Arts, music, and physical education",
      "Computer literacy from Grade 1",
      "Science lab experiences from Grade 4",
      "Character education and leadership program",
      "Annual projects and exhibitions",
      "Class size: 24 students maximum",
    ],
  },
  {
    title: "Secondary School",
    badge: "Grades 9\u201312",
    description: "Our Secondary School program prepares students for success in national examinations and admission to top universities. A rigorous academic curriculum is complemented by leadership development, college counseling, and a wide range of extracurricular opportunities.",
    features: [
      "College-preparatory curriculum",
      "National examination preparation (Grade 10 and 12)",
      "Advanced courses in sciences and mathematics",
      "College counseling and career guidance",
      "Student leadership and governance",
      "Community service requirements",
      "Science fair, debate club, and academic competitions",
      "University partnerships and scholarship guidance",
    ],
  },
];

const calendarEvents = [
  { date: "September 2, 2025", event: "First Day of School" },
  { date: "October 28\u201331, 2025", event: "Mid-Term Examinations" },
  { date: "November 15, 2025", event: "Parent-Teacher Conference" },
  { date: "December 19, 2025 \u2013 January 4, 2026", event: "Winter Break" },
  { date: "March 23\u201327, 2026", event: "Second Semester Exams" },
  { date: "May 28, 2026", event: "Graduation Ceremony" },
  { date: "June 5, 2026", event: "Last Day of School" },
];

export default function AcademicsPage() {
  const { ref: subjectsRef, isVisible: subjectsVisible } = useScrollReveal(0.1);
  const { ref: accordionRef, isVisible: accordionVisible } = useScrollReveal(0.1);
  const { ref: calendarRef, isVisible: calendarVisible } = useScrollReveal(0.1);

  return (
    <>
      <PageBanner
        title="ACADEMICS"
        subtitle="A comprehensive curriculum designed for excellence"
        backgroundImage="/images/academics-banner.jpg"
        breadcrumb="Academics"
      />

      {/* Curriculum Overview */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionTitle
            eyebrow="OUR APPROACH"
            title="Learning That Inspires"
            subtitle="Hillside School follows a comprehensive curriculum that integrates the Ethiopian national education framework with international best practices. Our approach emphasizes active learning, critical thinking, and real-world application across all subjects and grade levels."
            className="mb-12"
          />

          <div
            ref={subjectsRef}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 max-w-[900px] mx-auto"
          >
            {subjects.map((subject, index) => (
              <div
                key={subject.title}
                className={`bg-pale-mint rounded-lg p-6 md:p-8 text-center transition-all duration-500 ${
                  subjectsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <subject.icon size={36} className="text-forest mx-auto mb-3" />
                <h4 className="font-body font-bold text-base md:text-lg text-forest">
                  {subject.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="bg-pale-mint py-20 md:py-[120px]">
        <div className="max-w-[900px] mx-auto px-6">
          <SectionTitle
            title="Programs by Division"
            className="mb-12 md:mb-16"
          />

          <div ref={accordionRef} className="space-y-4">
            {programs.map((program, index) => (
              <ProgramAccordion
                key={program.title}
                program={program}
                index={index}
                visible={accordionVisible}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-[800px] mx-auto px-6">
          <SectionTitle
            title="2025\u20132026 Academic Calendar"
            className="mb-12"
          />

          <div ref={calendarRef} className="relative pl-6 md:pl-8">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold rounded-full" />
            {calendarEvents.map((item, index) => (
              <div
                key={item.event}
                className={`relative pb-7 transition-all duration-500 ${
                  calendarVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="absolute -left-[9px] top-1.5 w-3 h-3 rounded-full bg-gold" />
                <p className="font-body font-bold text-sm md:text-base text-gold">
                  {item.date}
                </p>
                <p className="font-body text-base md:text-lg text-dark-text">
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-forest py-20 md:py-24">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <span className="font-display text-6xl md:text-8xl text-gold leading-none block mb-4">&ldquo;</span>
          <blockquote className="font-display italic text-xl md:text-2xl text-white leading-relaxed">
            Hillside School transformed our daughter's life. She went from a shy, uncertain child to a confident young woman who excelled in her national exams and earned a scholarship to university. The teachers truly care, and the community is like family.
          </blockquote>
          <p className="font-body text-base text-gold mt-6">
            &mdash; Mrs. Abebech Girma, Parent since 2018
          </p>
        </div>
      </section>
    </>
  );
}

function ProgramAccordion({
  program,
  index,
  visible,
}: {
  program: (typeof programs)[0];
  index: number;
  visible: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`bg-white rounded-lg overflow-hidden transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 md:p-7 text-left"
      >
        <div className="flex items-center gap-3 md:gap-4 flex-wrap">
          <h3 className="font-display font-semibold text-lg md:text-2xl text-forest">
            {program.title}
          </h3>
          <span className="bg-gold text-forest font-body font-bold text-xs md:text-sm px-3 py-1 rounded">
            {program.badge}
          </span>
        </div>
        <ChevronDown
          size={24}
          className={`text-forest shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: isOpen ? "600px" : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="px-6 md:px-7 pb-6 md:pb-7 border-t border-pale-mint pt-5">
          <p className="font-body text-base md:text-lg text-dark-text leading-relaxed">
            {program.description}
          </p>
          <ul className="mt-4 space-y-2">
            {program.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 font-body text-sm md:text-base text-muted-text"
              >
                <span className="text-gold mt-1 shrink-0">&#8226;</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
