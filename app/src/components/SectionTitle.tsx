import { useTextScramble } from "@/hooks/useTextScramble";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  centered?: boolean;
  className?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  light = false,
  centered = true,
  className = "",
}: SectionTitleProps) {
  const { ref, isVisible } = useScrollReveal(0.2);
  const { displayText } = useTextScramble(title, isVisible, 800, 0);

  return (
    <div
      ref={ref}
      className={`${centered ? "text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <p
          className={`font-body font-bold text-sm uppercase tracking-[3px] mb-3 ${
            light ? "text-gold" : "text-gold"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-[0.95] ${
          light ? "text-white" : "text-forest"
        }`}
      >
        {displayText}
      </h2>
      {subtitle && (
        <p
          className={`font-body text-base md:text-lg mt-4 max-w-[640px] ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-muted-text"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
