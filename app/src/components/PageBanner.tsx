import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTextScramble } from "@/hooks/useTextScramble";

interface PageBannerProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  breadcrumb: string;
}

export default function PageBanner({
  title,
  subtitle,
  backgroundImage,
  breadcrumb,
}: PageBannerProps) {
  const [trigger, setTrigger] = useState(false);
  const { displayText } = useTextScramble(title, trigger, 800, 300);

  useEffect(() => {
    const timer = setTimeout(() => setTrigger(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{
        height: "50vh",
        minHeight: "400px",
        backgroundImage: `linear-gradient(rgba(26,60,52,0.75), rgba(26,60,52,0.5)), url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative z-10 text-center px-6">
        {/* Breadcrumb */}
        <nav className="mb-4">
          <Link
            to="/"
            className="font-body text-sm text-white/60 hover:text-gold transition-colors"
          >
            Home
          </Link>
          <span className="font-body text-sm text-white/60 mx-2">/</span>
          <span className="font-body text-sm text-white/60">{breadcrumb}</span>
        </nav>

        {/* Title */}
        <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-wide">
          {displayText}
        </h1>

        {/* Subtitle */}
        <p className="font-body text-lg md:text-xl text-white/85 mt-3">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
