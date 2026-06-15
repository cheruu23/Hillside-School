import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "@/components/SectionTitle";

const newsItems = [
  {
    title: "Annual Science Fair Winners Announced",
    excerpt:
      "Our students showcased remarkable innovation at this year's science fair, with projects ranging from renewable energy to biomedical research.",
    image: "/images/news-science-fair.jpg",
    date: "JAN 15",
  },
  {
    title: "Hillside Soccer Team Advances to Finals",
    excerpt:
      "After an undefeated season, our varsity soccer team has secured a spot in the regional championship finals this Saturday.",
    image: "/images/student-sports.jpg",
    date: "FEB 3",
  },
  {
    title: "Open House: Meet Our Teachers & Staff",
    excerpt:
      "Prospective families are invited to tour our campus, meet faculty, and learn about admissions for the 2026\u20132027 academic year.",
    image: "/images/news-open-house.jpg",
    date: "FEB 20",
  },
];

export default function NewsEvents() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="bg-pale-mint py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <SectionTitle
            title="News & Events"
            subtitle="Stay updated with what's happening at Hillside"
            centered={false}
          />
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-body font-bold text-base text-gold shrink-0 group"
          >
            View All
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>

        {/* Cards Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <div
              key={item.title}
              className={`bg-white rounded-lg overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-[3px] hover:shadow-[0_6px_24px_rgba(0,0,0,0.08)] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-gold text-forest font-body font-bold text-xs px-3 py-1.5 rounded">
                  {item.date}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg md:text-xl text-forest">
                  {item.title}
                </h3>
                <p className="font-body text-sm md:text-base text-muted-text mt-2 leading-relaxed">
                  {item.excerpt}
                </p>
                <span className="inline-block font-body font-bold text-sm text-gold mt-3 cursor-pointer hover:underline">
                  Read More &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
