import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Users, BookOpen, Globe, Heart } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "@/components/SectionTitle";

const stats = [
  { number: 17, suffix: "+", label: "Years of Excellence" },
  { number: 1200, suffix: "+", label: "Students Enrolled" },
  { number: 98, suffix: "%", label: "College Acceptance Rate" },
  { number: 45, suffix: "+", label: "Expert Faculty Members" },
];

const features = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    description:
      "A rigorous curriculum aligned with national standards, consistently producing top-performing students in national examinations.",
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    description:
      "Average class size of 24 students ensures personalized attention, meaningful teacher-student relationships, and active participation.",
  },
  {
    icon: BookOpen,
    title: "Holistic Development",
    description:
      "Beyond academics \u2014 arts, athletics, leadership programs, and community service that develop well-rounded individuals.",
  },
  {
    icon: Globe,
    title: "Modern Facilities",
    description:
      "State-of-the-art science labs, computer centers, library, sports facilities, and safe, stimulating learning environments.",
  },
  {
    icon: Heart,
    title: "Caring Community",
    description:
      "A warm, inclusive environment where every child is known, valued, and supported to reach their full potential.",
  },
];

function AnimatedCounter({
  target,
  suffix,
  triggered,
}: {
  target: number;
  suffix: string;
  triggered: boolean;
}) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!triggered) return;

    const duration = 1500;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      countRef.current = Math.floor(eased * target);
      setCount(countRef.current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [triggered, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function WhyHillside() {
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal(0.15);
  const { ref: featuresRef, isVisible: featuresVisible } =
    useScrollReveal(0.15);

  return (
    <section className="bg-white py-20 md:py-[120px]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column - Stats */}
          <div className="lg:w-[45%]">
            <SectionTitle
              title="Why Hillside?"
              subtitle="Numbers that speak for themselves"
              centered={false}
              className="mb-10"
            />

            <div ref={statsRef} className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`transition-all duration-700 ${
                    statsVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="font-display font-bold text-4xl md:text-5xl lg:text-[64px] text-gold leading-none">
                    <AnimatedCounter
                      target={stat.number}
                      suffix={stat.suffix}
                      triggered={statsVisible}
                    />
                  </div>
                  <p className="font-body text-base md:text-lg text-dark-text mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Features */}
          <div ref={featuresRef} className="lg:w-[55%]">
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`flex gap-4 transition-all duration-700 ${
                    featuresVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                    <feature.icon size={28} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-body font-bold text-lg md:text-xl text-forest">
                      {feature.title}
                    </h4>
                    <p className="font-body text-base text-muted-text mt-1 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/academics"
              className="inline-flex items-center gap-2 font-body font-bold text-base text-gold mt-10 group"
            >
              Discover Our Programs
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
