import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ChevronDown, Facebook, Instagram, Youtube, Send } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const contactDetails = [
  { icon: MapPin, title: "Visit Us", detail: "Wosen Road, Addis Ababa, Ethiopia" },
  { icon: Phone, title: "Call Us", detail: "+251 965 512 49856" },
  { icon: Mail, title: "Email Us", detail: "info@hillsideschool.et" },
  { icon: Clock, title: "School Hours", detail: "Monday–Friday: 7:30 AM – 4:00 PM", subDetail: "Office open: 7:00 AM – 5:00 PM" },
];

const socialLinks = [
  { icon: Facebook, label: "Facebook" },
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
  { icon: Send, label: "Telegram" },
];

const faqs = [
  {
    q: "When can I apply for admission?",
    a: "We accept applications year-round, but the main admissions period is from February to April for the academic year starting in September. Early applications are encouraged as space is limited.",
  },
  {
    q: "What documents are required for admission?",
    a: "Required documents include: completed application form, birth certificate or passport copy, previous school records/transcripts, two passport-sized photos, and a medical certificate.",
  },
  {
    q: "Is there an entrance exam?",
    a: "Yes, students applying for Grade 1 and above take a placement assessment in core subjects. This helps us understand each child's academic level and place them appropriately.",
  },
  {
    q: "What are the school hours?",
    a: "School hours are from 8:00 AM to 3:30 PM, Monday through Friday. After-school activities run until 4:30 PM. The school office is open from 7:00 AM to 5:00 PM.",
  },
  {
    q: "Do you offer transportation?",
    a: "Yes, we offer bus transportation services covering most areas of Addis Ababa. Routes are arranged based on student locations. Please contact the office for route details and fees.",
  },
];

export default function ContactPage() {
  const { ref: formRef, isVisible: formVisible } = useScrollReveal(0.1);
  const { ref: faqRef, isVisible: faqVisible } = useScrollReveal(0.1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <PageBanner
        title="CONTACT US"
        subtitle="We'd love to hear from you"
        backgroundImage="/images/contact-banner.jpg"
        breadcrumb="Contact"
      />

      {/* Contact Form & Details */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div ref={formRef} className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:w-[60%]">
              <h3 className="font-display font-bold text-2xl md:text-4xl text-forest mb-2">
                Send Us a Message
              </h3>
              <p className="font-body text-base text-muted-text mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body font-bold text-sm text-forest block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full border border-divider rounded px-4 py-3.5 font-body text-base text-dark-text focus:border-gold focus:ring-[3px] focus:ring-gold/15 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-body font-bold text-sm text-forest block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-divider rounded px-4 py-3.5 font-body text-base text-dark-text focus:border-gold focus:ring-[3px] focus:ring-gold/15 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body font-bold text-sm text-forest block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+251 9XX XXX XXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border border-divider rounded px-4 py-3.5 font-body text-base text-dark-text focus:border-gold focus:ring-[3px] focus:ring-gold/15 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-body font-bold text-sm text-forest block mb-1.5">
                      Subject *
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full border border-divider rounded px-4 py-3.5 font-body text-base text-dark-text focus:border-gold focus:ring-[3px] focus:ring-gold/15 outline-none transition-all bg-white"
                    >
                      <option>General Inquiry</option>
                      <option>Admissions</option>
                      <option>Academic Programs</option>
                      <option>Employment</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-body font-bold text-sm text-forest block mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border border-divider rounded px-4 py-3.5 font-body text-base text-dark-text focus:border-gold focus:ring-[3px] focus:ring-gold/15 outline-none transition-all resize-vertical"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full font-body font-bold text-base py-4 rounded transition-all duration-200 hover:scale-[1.01] ${
                    submitted
                      ? "bg-success-green text-white"
                      : "bg-gold text-forest hover:brightness-110"
                  }`}
                >
                  {submitted ? "Message Sent Successfully! ✓" : "Send Message"}
                </button>
              </form>
            </div>

            {/* Contact Details */}
            <div className="lg:w-[40%]">
              <div className="space-y-5">
                {contactDetails.map((item, index) => (
                  <div
                    key={item.title}
                    className={`bg-light-bg rounded-lg p-6 md:p-7 transition-all duration-500 ${
                      formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 120}ms` }}
                  >
                    <item.icon size={24} className="text-gold mb-3" />
                    <h4 className="font-body font-bold text-base text-forest mb-1">
                      {item.title}
                    </h4>
                    <p className="font-body text-base text-muted-text">{item.detail}</p>
                    {item.subDetail && (
                      <p className="font-body text-sm text-muted-text mt-1">{item.subDetail}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Get Directions Button */}
              <a
                href="https://maps.google.com/?q=Wosen+Road+Addis+Ababa+Ethiopia"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-forest text-white font-body font-bold text-sm py-3.5 rounded text-center mt-6 transition-colors hover:bg-[#264E44]"
              >
                Get Directions
              </a>

              {/* Social Links */}
              <div className="mt-6">
                <p className="font-body font-bold text-sm text-forest mb-3">Follow Us:</p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href="#"
                      aria-label={social.label}
                      className="text-muted-text hover:text-gold transition-colors duration-200"
                    >
                      <social.icon size={22} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="w-full h-[300px] md:h-[450px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.75!3d9.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDAnMDAuMCJOIDM4wrA0NScwMC4wIkU!5e0!3m2!1sen!2set!4v1"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(0.2)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Hillside School Location"
        />
      </section>

      {/* FAQ */}
      <section className="bg-pale-mint py-20 md:py-24">
        <div className="max-w-[800px] mx-auto px-6">
          <SectionTitle
            title="Frequently Asked Questions"
            className="mb-12"
          />

          <div ref={faqRef} className="space-y-3">
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.q}
                faq={faq}
                index={index}
                visible={faqVisible}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FaqItem({
  faq,
  index,
  visible,
}: {
  faq: (typeof faqs)[0];
  index: number;
  visible: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`bg-white rounded-lg overflow-hidden transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left"
      >
        <span className="font-body font-semibold text-base md:text-lg text-forest pr-4">
          {faq.q}
        </span>
        <ChevronDown
          size={22}
          className={`text-forest shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: isOpen ? "300px" : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="px-5 md:px-6 pb-5 md:pb-6">
          <p className="font-body text-base text-muted-text leading-relaxed">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}
