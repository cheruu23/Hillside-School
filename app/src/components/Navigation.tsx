import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const lastScrollY = useState(0)[1];
  const scrollRef = useState(0)[1];

  useEffect(() => {
    let lastY = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 50);

      if (currentY > 100) {
        setHidden(currentY > lastY);
      } else {
        setHidden(false);
      }
      lastY = currentY;
      scrollRef(currentY);
      lastScrollY(currentY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, scrollRef]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{
          backgroundColor: "#1A3C34",
          boxShadow: scrolled
            ? "0 2px 20px rgba(0,0,0,0.12)"
            : "0 2px 20px rgba(0,0,0,0.04)",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-20 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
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

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative font-body font-medium text-base transition-colors duration-200 group ${
                  location.pathname === link.href
                    ? "text-gold"
                    : "text-white hover:text-gold"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-gold transition-transform duration-300 origin-left ${
                    location.pathname === link.href
                      ? "w-full scale-x-100"
                      : "w-full scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            to="/admissions"
            className="hidden md:inline-block bg-gold text-forest font-body font-bold text-base px-6 py-3 rounded transition-all duration-200 hover:brightness-110 hover:scale-[1.02] hover:shadow-lg hover:shadow-gold/30"
          >
            Apply Now
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-forest transition-opacity duration-300 md:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              to={link.href}
              className={`font-display text-3xl text-white transition-all duration-300 ${
                location.pathname === link.href ? "text-gold" : ""
              }`}
              style={{
                transitionDelay: mobileOpen ? `${i * 50}ms` : "0ms",
                transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
                opacity: mobileOpen ? 1 : 0,
              }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/admissions"
            className="mt-4 bg-gold text-forest font-body font-bold text-lg px-8 py-4 rounded transition-all duration-300"
            style={{
              transitionDelay: mobileOpen ? "250ms" : "0ms",
              transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
              opacity: mobileOpen ? 1 : 0,
            }}
            onClick={() => setMobileOpen(false)}
          >
            Apply Now
          </Link>
        </div>
      </div>
    </>
  );
}
