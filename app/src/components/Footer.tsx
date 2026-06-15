import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Send, MapPin, Phone, Mail, Clock } from "lucide-react";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "School Calendar", href: "/academics" },
  { label: "News & Events", href: "/" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Send, label: "Telegram", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="max-w-[1280px] mx-auto px-6 pt-20 pb-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-forest"
                  fill="currentColor"
                >
                  <path d="M12 3L1 9L5 11.18V17.18L12 21L19 17.18V11.18L21 10.09V17H23V9L12 3ZM17.82 9L12 5.82L6.18 9L12 12L17.82 9ZM17 16.27L12 18.82L7 16.27V12.27L12 14.82L17 12.27V16.27Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-white text-lg leading-none tracking-wide">
                  HILLSIDE
                </span>
                <span className="font-body text-[10px] text-gold tracking-[3px] font-medium">
                  SCHOOL
                </span>
              </div>
            </Link>
            <p className="font-body text-white/80 text-lg mb-6">
              Nurturing Minds, Building Futures
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-white/70 hover:text-gold transition-colors duration-200"
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-[2px] text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-white/70 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-[2px] text-white mb-6">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-gold mt-1 shrink-0" />
                <span className="font-body text-white/80">
                  Wosen Road, Addis Ababa, Ethiopia
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <span className="font-body text-white/80">
                  +251 965 512 49856
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-gold shrink-0" />
                <span className="font-body text-white/80">
                  info@hillsideschool.et
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-gold mt-1 shrink-0" />
                <span className="font-body text-white/80">
                  Mon–Fri: 7:30 AM – 4:00 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="font-body text-white/60 text-sm">
            &copy; 2026 Hillside School. All rights reserved.
          </p>
          <p className="font-body text-white/40 text-xs mt-2">
            Designed with care for our community
          </p>
        </div>
      </div>
    </footer>
  );
}
