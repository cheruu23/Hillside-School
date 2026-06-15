import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  { number: "1", title: "Submit Application", description: "Complete our online application form or visit our office. Submit all required documents including previous school records." },
  { number: "2", title: "Take Assessment", description: "Students sit for a placement assessment in core subjects. This helps us understand your child's academic level." },
  { number: "3", title: "Family Interview", description: "A friendly meeting with our admissions team to discuss your child's needs, interests, and how Hillside can support them." },
  { number: "4", title: "Enroll", description: "Receive your acceptance letter, complete enrollment forms, and join the Hillside family!" },
];

const documents = [
  "Completed application form",
  "Birth certificate or passport copy",
  "Previous school records / transcripts",
  "Two recent passport-sized photos",
  "Medical health certificate",
  "Emergency contact information",
];

const keyDates = [
  { month: "FEB", day: "1", event: "Applications Open for 2026\u20132027" },
  { month: "APR", day: "30", event: "Application Deadline" },
  { month: "MAY", day: "1\u201315", event: "Placement Assessments" },
  { month: "MAY", day: "25", event: "Admission Decisions Released" },
  { month: "JUN", day: "15", event: "Enrollment Deadline" },
  { month: "SEP", day: "2", event: "First Day of School" },
];

const tuitionPlans = [
  { division: "Early Childhood", price: "ETB 45,000", features: ["All textbooks and materials", "School uniform (2 sets)", "Access to all facilities", "Extracurricular activities"] },
  { division: "Primary School", price: "ETB 55,000", features: ["All textbooks and materials", "School uniform (2 sets)", "Access to all facilities", "Extracurricular activities"] },
  { division: "Secondary School", price: "ETB 65,000", features: ["All textbooks and materials", "School uniform (2 sets)", "Access to all facilities", "Extracurricular activities"] },
];

export default function AdmissionsPage() {
  const { ref: stepsRef, isVisible: stepsVisible } = useScrollReveal(0.1);
  const { ref: reqRef, isVisible: reqVisible } = useScrollReveal(0.1);
  const { ref: tuitionRef, isVisible: tuitionVisible } = useScrollReveal(0.1);

  return (
    <>
      <PageBanner
        title="ADMISSIONS"
        subtitle="Join the Hillside family \u2014 your journey starts here"
        backgroundImage="/images/admissions-banner.jpg"
        breadcrumb="Admissions"
      />

      {/* Welcome */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <SectionTitle
            eyebrow="WELCOME"
            title="Why Families Choose Hillside"
            className="mb-6"
          />
          <div className="space-y-5">
            <p
              className={`font-body text-base md:text-lg text-dark-text leading-relaxed transition-all duration-700 ${
                reqVisible ? "opacity-100" : "opacity-100"
              }`}
            >
              Choosing the right school for your child is one of the most important decisions you'll make. At Hillside School, we understand that trust is earned, and we work every day to provide an environment where children feel safe, challenged, and inspired.
            </p>
            <p className="font-body text-base md:text-lg text-dark-text leading-relaxed">
              Our admissions process is designed to be transparent, welcoming, and supportive. We're here to answer your questions, guide you through each step, and help you determine if Hillside is the right fit for your family.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="bg-pale-mint py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionTitle
            title="How to Apply"
            subtitle="Four simple steps to join Hillside School"
            className="mb-12 md:mb-16"
          />

          <div ref={stepsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`bg-white rounded-lg p-8 md:p-10 text-center relative transition-all duration-500 ${
                  stepsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center mx-auto mb-5">
                  <span className="font-body font-bold text-xl text-forest">{step.number}</span>
                </div>
                <h3 className="font-body font-bold text-lg md:text-xl text-forest mb-3">{step.title}</h3>
                <p className="font-body text-sm md:text-base text-muted-text leading-relaxed">{step.description}</p>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-[3px] bg-gold rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Key Dates */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div ref={reqRef} className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Required Documents */}
            <div className="lg:w-1/2">
              <SectionTitle
                eyebrow="PREPARE"
                title="What You'll Need"
                centered={false}
                className="mb-8"
              />
              <ul className="space-y-3">
                {documents.map((doc, index) => (
                  <li
                    key={doc}
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      reqVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                    }`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <svg viewBox="0 0 20 20" className="w-5 h-5 text-gold shrink-0" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="font-body text-base text-dark-text">{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="font-body text-sm italic text-muted-text mt-6">
                Additional documents may be requested for transfer students.
              </p>
            </div>

            {/* Key Dates */}
            <div className="lg:w-1/2">
              <h3 className="font-display font-bold text-2xl md:text-[40px] text-forest mb-8">Important Dates</h3>
              <div className="space-y-3">
                {keyDates.map((date, index) => (
                  <div
                    key={date.event}
                    className={`flex items-center gap-4 bg-light-bg rounded-lg p-4 transition-all duration-500 ${
                      reqVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="bg-forest rounded px-3 py-2 text-center shrink-0">
                      <p className="font-body font-bold text-xs text-gold uppercase">{date.month}</p>
                      <p className="font-body font-bold text-xl text-white leading-tight">{date.day}</p>
                    </div>
                    <p className="font-body font-semibold text-base text-forest">{date.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition */}
      <section className="bg-pale-mint py-20 md:py-24">
        <div className="max-w-[1000px] mx-auto px-6">
          <SectionTitle
            title="Tuition & Fees"
            subtitle="Transparent pricing for quality education"
            className="mb-12"
          />

          <div ref={tuitionRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tuitionPlans.map((plan, index) => (
              <div
                key={plan.division}
                className={`bg-white rounded-lg overflow-hidden text-center transition-all duration-500 ${
                  tuitionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="h-1 bg-gold" />
                <div className="p-8">
                  <h4 className="font-display font-semibold text-xl md:text-2xl text-forest">{plan.division}</h4>
                  <p className="font-display font-bold text-3xl md:text-5xl text-gold mt-4">{plan.price}</p>
                  <p className="font-body text-sm text-muted-text mt-1">per academic year</p>
                  <ul className="mt-6 space-y-2 text-left max-w-[200px] mx-auto">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 font-body text-sm text-muted-text">
                        <svg viewBox="0 0 20 20" className="w-4 h-4 text-gold shrink-0" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <p className="font-body text-sm text-muted-text text-center max-w-[600px] mx-auto mt-10">
            Additional fees may apply for transportation, lunch program, and some specialized activities. Scholarships and payment plans are available — contact our admissions office for details.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest py-20 md:py-24">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <SectionTitle
            title="Start Your Application Today"
            light
            className="mb-4"
          />
          <p className="font-body text-base md:text-lg text-white/80">
            Applications for the 2026–2027 academic year are now open. Spaces are limited — apply early to secure your child's place.
          </p>
          <button className="mt-8 inline-block bg-gold text-forest font-body font-bold text-lg px-12 py-4 rounded transition-all duration-200 hover:brightness-110 hover:scale-[1.02]">
            Apply Online
          </button>
          <p className="mt-4">
            <a href="#" className="font-body font-bold text-base text-gold hover:underline">
              Download Application Form (PDF)
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
