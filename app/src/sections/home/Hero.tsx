import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTextScramble } from "@/hooks/useTextScramble";

export default function Hero() {
  const [trigger, setTrigger] = useState(false);
  const { displayText } = useTextScramble(
    "NURTURING MINDS, BUILDING FUTURES",
    trigger,
    1200,
    300
  );

  useEffect(() => {
    const timer = setTimeout(() => setTrigger(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative w-full flex items-center overflow-hidden"
      style={{
        height: "100vh",
        minHeight: "700px",
        backgroundImage: `linear-gradient(rgba(26,60,52,0.7), rgba(26,60,52,0.4)), url(/images/hero-bg.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative z-10 px-6 md:px-12 lg:px-[8vw] max-w-[800px]">
        {/* Headline */}
        <h1
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[80px] text-white uppercase leading-[0.95]"
          style={{ textShadow: "0 2px 30px rgba(0,0,0,0.3)" }}
        >
          {displayText}
        </h1>

        {/* Sub-headline */}
        <p
          className="font-body text-lg md:text-[22px] text-white/90 mt-6 max-w-[560px]"
          style={{
            animation: "fadeSlideUp 0.6s 0.6s both ease-out",
          }}
        >
          Hillside School — Where academic excellence meets a nurturing community
          in the heart of Addis Ababa.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 mt-10"
          style={{
            animation: "fadeScaleIn 0.5s 0.9s both ease-out",
          }}
        >
          <Link
            to="/admissions"
            className="inline-block bg-gold text-forest font-body font-bold text-base px-8 py-4 rounded text-center transition-all duration-200 hover:brightness-110 hover:scale-[1.02] hover:shadow-lg hover:shadow-gold/30"
          >
            Apply Now
          </Link>
          <Link
            to="/academics"
            className="inline-block border-2 border-white text-white font-body font-bold text-base px-8 py-4 rounded text-center transition-all duration-200 hover:bg-white/10"
          >
            Explore Our Programs
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        style={{
          animation: "fadeSlideUp 0.5s 1.2s both ease-out",
        }}
      >
        <div className="relative w-[1px] h-10 bg-white/50 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-3 bg-white rounded-full animate-scrollDot" />
        </div>
        <span className="font-body text-xs text-white/50 uppercase tracking-[2px]">
          Scroll to explore
        </span>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeScaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes scrollDot {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(40px); opacity: 0; }
        }
        .animate-scrollDot {
          animation: scrollDot 1.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
