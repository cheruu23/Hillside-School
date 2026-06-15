import Hero from "@/sections/home/Hero";
import KineticStatement from "@/sections/home/KineticStatement";
import ProgramsOverview from "@/sections/home/ProgramsOverview";
import WhyHillside from "@/sections/home/WhyHillside";
import StudentLife from "@/sections/home/StudentLife";
import NewsEvents from "@/sections/home/NewsEvents";
import CallToAction from "@/sections/home/CallToAction";

export default function HomePage() {
  return (
    <>
      <Hero />
      <KineticStatement />
      <ProgramsOverview />
      <WhyHillside />
      <StudentLife />
      <NewsEvents />
      <CallToAction />
    </>
  );
}
