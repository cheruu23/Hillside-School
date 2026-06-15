import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function KineticStatement() {
  const { ref, isVisible } = useScrollReveal(0.2);

  const words = "EDUCATE \u2022 EMPOWER \u2022 INSPIRE \u2022 LEAD \u2022 NURTURE \u2022 GROW \u2022 ";
  const repeatedWords = words.repeat(4);

  return (
    <section ref={ref} className="bg-forest py-16 md:py-24 overflow-hidden">
      {/* Static Intro */}
      <p
        className={`font-body font-bold text-sm uppercase tracking-[4px] text-gold text-center mb-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        OUR MISSION IS SIMPLE
      </p>

      {/* Scrolling Text */}
      <div className="relative w-full overflow-hidden">
        <div
          className="whitespace-nowrap"
          style={{
            animation: "scrollText 20s linear infinite",
          }}
        >
          <span className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[72px] text-gold/90 uppercase">
            {repeatedWords}
          </span>
        </div>
      </div>

      {/* Sub-text */}
      <p
        className={`font-body text-base md:text-lg text-white/70 max-w-[640px] mx-auto mt-10 text-center px-6 transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        Since 2008, Hillside School has been shaping the next generation of
        Ethiopian leaders through quality education and holistic development.
      </p>

      <style>{`
        @keyframes scrollText {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
