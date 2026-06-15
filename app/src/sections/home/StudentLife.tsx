import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const activities = [
  "Competitive sports teams",
  "Performing arts & drama club",
  "Science fairs & innovation challenges",
  "Community service programs",
  "Student leadership council",
];

export default function StudentLife() {
  const { ref: imagesRef, isVisible: imagesVisible } = useScrollReveal(0.15);
  const { ref: textRef, isVisible: textVisible } = useScrollReveal(0.15);

  return (
    <section className="bg-forest py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-10">
          {/* Left - Overlapping Images */}
          <div
            ref={imagesRef}
            className="lg:w-[60%] relative min-h-[350px] md:min-h-[500px]"
          >
            {/* Back Image */}
            <div
              className={`absolute top-0 left-0 w-[85%] md:w-[75%] h-[280px] md:h-[420px] rounded-lg overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-1000 ${
                imagesVisible
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
            >
              <img
                src="/images/student-sports.jpg"
                alt="Students playing sports"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Front Image */}
            <div
              className={`absolute bottom-0 right-0 w-[65%] md:w-[55%] h-[180px] md:h-[260px] rounded-lg overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-1000 delay-200 ${
                imagesVisible
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
            >
              <img
                src="/images/student-arts.jpg"
                alt="Students in performing arts"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right - Text Block */}
          <div ref={textRef} className="lg:w-[40%] lg:pl-4">
            <p
              className={`font-body font-bold text-sm uppercase tracking-[3px] text-gold mb-3 transition-all duration-700 ${
                textVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              STUDENT LIFE
            </p>
            <h2
              className={`font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white transition-all duration-700 delay-100 ${
                textVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              More Than Just a School
            </h2>
            <p
              className={`font-body text-base md:text-lg text-white/80 mt-5 leading-relaxed transition-all duration-700 delay-200 ${
                textVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              At Hillside, education extends far beyond the classroom. Our
              students thrive in a community that celebrates creativity,
              athleticism, leadership, and service. From competitive sports
              teams and performing arts to student government and community
              outreach, every child finds their passion and their people.
            </p>
            <ul className="mt-6 space-y-2">
              {activities.map((activity, i) => (
                <li
                  key={activity}
                  className={`flex items-center gap-2 font-body text-base text-white/90 transition-all duration-500 ${
                    textVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${300 + i * 80}ms` }}
                >
                  <span className="text-gold">&#10003;</span>
                  {activity}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className={`inline-flex items-center gap-2 font-body font-bold text-base text-gold mt-6 group transition-all duration-700 ${
                textVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "700ms" }}
            >
              See Our Activities
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
