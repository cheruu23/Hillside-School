import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "@/components/SectionTitle";

export default function CallToAction() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="bg-forest py-20 md:py-[120px]">
      <div
        ref={ref}
        className="max-w-[700px] mx-auto px-6 text-center"
      >
        <SectionTitle
          title="Ready to Join Hillside?"
          subtitle="Applications for the 2026\u20132027 academic year are now open. Schedule a campus tour, meet our team, and discover why families choose Hillside."
          light
          className={isVisible ? "" : "opacity-0"}
        />

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mt-10 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <Link
            to="/admissions"
            className="inline-block bg-gold text-forest font-body font-bold text-lg px-10 py-4 rounded transition-all duration-200 hover:brightness-110 hover:scale-[1.02] hover:shadow-lg hover:shadow-gold/30"
          >
            Apply Now
          </Link>
          <Link
            to="/contact"
            className="inline-block border-2 border-white text-white font-body font-bold text-lg px-10 py-4 rounded transition-all duration-200 hover:bg-white/10"
          >
            Schedule a Tour
          </Link>
        </div>

        {/* Trust Line */}
        <p
          className={`font-body text-sm text-white/50 mt-8 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          Join 1,200+ families who trust Hillside with their children's education
        </p>
      </div>
    </section>
  );
}
