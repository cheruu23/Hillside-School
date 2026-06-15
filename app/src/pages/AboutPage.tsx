import { BookOpen, Heart, Users, Lightbulb, Globe, TrendingUp } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const values = [
  { icon: BookOpen, title: "Academic Excellence", description: "We set high standards and provide the support for every student to achieve their best." },
  { icon: Heart, title: "Integrity & Respect", description: "We foster honesty, respect, and ethical behavior in all aspects of school life." },
  { icon: Users, title: "Community & Collaboration", description: "We believe in the power of working together \u2014 students, families, and staff as one." },
  { icon: Lightbulb, title: "Innovation & Creativity", description: "We encourage curiosity, critical thinking, and creative problem-solving." },
  { icon: Globe, title: "Global Citizenship", description: "We prepare students to engage responsibly with the world around them." },
  { icon: TrendingUp, title: "Continuous Growth", description: "We embrace lifelong learning for students and staff alike." },
];

const leaders = [
  { name: "Ato Tadesse Bekele", title: "Founder & Director", initials: "TB" },
  { name: "W/ro Martha Tadesse", title: "Academic Principal", initials: "MT" },
  { name: "Ato Daniel Alemu", title: "Head of Secondary", initials: "DA" },
  { name: "W/ro Sara Hailu", title: "Head of Primary", initials: "SH" },
];

export default function AboutPage() {
  const { ref: storyRef, isVisible: storyVisible } = useScrollReveal(0.15);
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollReveal(0.1);
  const { ref: leadersRef, isVisible: leadersVisible } = useScrollReveal(0.1);

  return (
    <>
      <PageBanner
        title="ABOUT HILLSIDE"
        subtitle="A legacy of excellence in Ethiopian education"
        backgroundImage="/images/about-banner.jpg"
        breadcrumb="About"
      />

      {/* Our Story */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div ref={storyRef} className="lg:w-[55%]">
              <SectionTitle
                eyebrow="OUR STORY"
                title="Educating Ethiopia's Future Since 2008"
                centered={false}
                className="mb-6"
              />
              <div className="space-y-5">
                <p
                  className={`font-body text-base md:text-lg text-dark-text leading-relaxed transition-all duration-700 ${
                    storyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Hillside School was founded with a simple but powerful vision: to provide world-class education that nurtures the whole child. What began as a small community school has grown into one of Addis Ababa's most respected educational institutions.
                </p>
                <p
                  className={`font-body text-base md:text-lg text-dark-text leading-relaxed transition-all duration-700 delay-100 ${
                    storyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Our founders believed that every child deserves access to quality education in a supportive, stimulating environment. That belief continues to guide everything we do — from our curriculum design to the way we greet students at the gate each morning.
                </p>
                <p
                  className={`font-body text-base md:text-lg text-dark-text leading-relaxed transition-all duration-700 delay-200 ${
                    storyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Today, Hillside serves over 1,200 students from Early Childhood through Grade 12, with a reputation for academic excellence, character development, and a warm, inclusive community.
                </p>
              </div>
            </div>
            <div
              className={`lg:w-[45%] transition-all duration-1000 ${
                storyVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              <img
                src="/images/about-banner.jpg"
                alt="Hillside School campus"
                className="w-full rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-pale-mint py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            <div className="bg-white rounded-lg p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <svg viewBox="0 0 24 24" className="w-12 h-12 text-gold mb-6" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-forest mb-4">OUR MISSION</h3>
              <p className="font-body text-base md:text-lg text-muted-text leading-relaxed">
                To provide a nurturing and stimulating learning environment where students develop academic excellence, strong character, and the skills needed to become responsible, creative, and compassionate leaders of tomorrow.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <svg viewBox="0 0 24 24" className="w-12 h-12 text-gold mb-6" fill="currentColor">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-forest mb-4">OUR VISION</h3>
              <p className="font-body text-base md:text-lg text-muted-text leading-relaxed">
                To be the leading educational institution in Ethiopia, recognized for producing well-rounded, intellectually curious, and socially conscious graduates who make meaningful contributions to their communities and the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-forest py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionTitle
            eyebrow="WHAT WE BELIEVE"
            title="Our Core Values"
            light
            className="mb-12 md:mb-16"
          />

          <div ref={valuesRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`bg-white/[0.06] border border-white/10 rounded-lg p-8 transition-all duration-500 hover:bg-white/10 hover:-translate-y-[3px] ${
                  valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <value.icon size={32} className="text-gold mb-4" />
                <h4 className="font-body font-bold text-lg text-white mb-2">{value.title}</h4>
                <p className="font-body text-base text-white/70 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionTitle
            title="Our Leadership"
            subtitle="Experienced educators dedicated to your child's success"
            className="mb-12 md:mb-16"
          />

          <div ref={leadersRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={leader.name}
                className={`bg-light-bg rounded-lg overflow-hidden text-center transition-all duration-500 ${
                  leadersVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="aspect-square bg-forest/10 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-forest flex items-center justify-center">
                    <span className="font-display font-bold text-2xl text-gold">{leader.initials}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-body font-bold text-lg text-forest">{leader.name}</h4>
                  <p className="font-body text-base text-muted-text mt-1">{leader.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
