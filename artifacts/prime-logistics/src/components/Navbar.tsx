import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaChevronDown, FaChevronRight, FaFacebook, FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import topLogoPath from "@assets/prime-logos/top-logo.svg";
import whiteLogoPath from "@assets/prime-logos/white-logo.svg";
import { services } from "../data/services";

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  // Check if we're on a page with a dark hero background
  const isDarkHero = location === "/" || location === "/about" || location === "/leadership" || location === "/services" || location.startsWith("/services/") || location === "/clients" || location === "/contact";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open (iOS-safe approach)
  useEffect(() => {
    if (mobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.dataset.scrollY = String(scrollY);
    } else {
      const scrollY = parseInt(document.body.dataset.scrollY || "0", 10);
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      delete document.body.dataset.scrollY;
      window.scrollTo(0, scrollY);
    }
    return () => {
      const scrollY = parseInt(document.body.dataset.scrollY || "0", 10);
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      delete document.body.dataset.scrollY;
      if (scrollY) window.scrollTo(0, scrollY);
    };
  }, [mobileMenuOpen]);

  const navClasses = `fixed top-0 w-full z-50 transition-all duration-300 ${
    scrolled
      ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
      : "bg-transparent py-6"
  }`;

  const textColorClasses = scrolled ? "text-primary hover:text-accent" : (isDarkHero ? "text-white hover:text-accent" : "text-primary hover:text-accent");
  const logoToUse = scrolled ? topLogoPath : (isDarkHero ? whiteLogoPath : topLogoPath);

  return (
    <nav className={navClasses} data-testid="navbar">
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link href="/" className="z-50 relative" data-testid="link-nav-home-logo">
          <img src={logoToUse} alt="Prime Logistics" className="h-8 md:h-10 transition-all duration-300" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link href="/" className={`font-sans font-medium text-sm tracking-wide transition-colors ${textColorClasses} ${location === "/" && "text-accent"}`} data-testid="link-nav-home">Home</Link>
          <Link href="/about" className={`font-sans font-medium text-sm tracking-wide transition-colors ${textColorClasses} ${location === "/about" && "text-accent"}`} data-testid="link-nav-about">About</Link>
          
          {/* Services Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <Link href="/services" className={`flex items-center space-x-1 font-sans font-medium text-sm tracking-wide transition-colors ${textColorClasses} ${location.startsWith("/services") && "text-accent"}`} data-testid="link-nav-services">
              <span>Services</span>
              <FaChevronDown className="w-3 h-3" />
            </Link>
            
            <AnimatePresence>
              {servicesDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 overflow-hidden border border-gray-100"
                >
                  {services.map((service) => (
                    <Link 
                      key={service.slug} 
                      href={`/services/${service.slug}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-accent font-sans transition-colors"
                      data-testid={`link-nav-service-${service.slug}`}
                    >
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/clients" className={`font-sans font-medium text-sm tracking-wide transition-colors ${textColorClasses} ${location === "/clients" && "text-accent"}`} data-testid="link-nav-clients">Clients</Link>
          <Link href="/contact" className={`font-sans font-medium text-sm tracking-wide transition-colors ${textColorClasses} ${location === "/contact" && "text-accent"}`} data-testid="link-nav-contact">Contact</Link>
          
          <Link 
            href="/contact" 
            className="bg-accent text-white px-6 py-2.5 rounded text-sm font-bold font-sans hover:bg-accent/90 transition-colors"
            data-testid="button-nav-quote"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`lg:hidden z-50 relative p-2 ${scrolled ? "text-primary" : (isDarkHero ? "text-white" : "text-primary")}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          data-testid="button-nav-mobile-toggle"
        >
          {mobileMenuOpen ? <FaTimes className="w-6 h-6 text-primary" /> : <FaBars className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav — dark full-screen overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28 }}
            className="fixed inset-0 z-[60] lg:hidden flex flex-col"
            style={{ background: "#0B1F3A" }}
          >
            {/* Header: logo + close */}
            <div className="flex items-center justify-between px-6 pt-10 pb-8">
              <img src={whiteLogoPath} alt="Prime Logistics" className="h-10" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-accent hover:text-accent transition-colors"
                data-testid="button-mobile-nav-close"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto border-t border-white/10">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/leadership", label: "Leadership" },
                { href: "/clients", label: "Clients" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.2 }}
                >
                  <Link
                    href={href}
                    className={`flex items-center justify-between px-6 py-4 border-b border-white/10 font-heading font-bold text-base uppercase tracking-widest transition-colors ${
                      location === href ? "text-accent" : "text-white hover:text-accent"
                    }`}
                    data-testid={`link-mobile-nav-${label.toLowerCase()}`}
                  >
                    {label}
                    {location === href && <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>}
                  </Link>
                </motion.div>
              ))}

              {/* Services expandable */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              >
                <button
                  onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                  className="w-full flex items-center justify-between px-6 py-4 border-b border-white/10 font-heading font-bold text-base uppercase tracking-widest text-white hover:text-accent transition-colors"
                  data-testid="button-mobile-nav-services-toggle"
                >
                  Services
                  <FaChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? "rotate-90 text-accent" : ""}`} />
                </button>

                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden bg-white/5"
                    >
                      <Link
                        href="/services"
                        className="flex items-center px-6 py-2.5 border-b border-white/5 text-accent font-sans font-semibold text-xs uppercase tracking-wider"
                        data-testid="link-mobile-nav-services-all"
                      >
                        View All Services
                      </Link>
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="flex items-center gap-2 px-6 py-3 border-b border-white/5 text-gray-400 hover:text-white font-sans text-sm transition-colors"
                          data-testid={`link-mobile-nav-service-${service.slug}`}
                        >
                          <span className="w-1 h-1 rounded-full bg-accent/60 flex-shrink-0"></span>
                          {service.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </nav>

            {/* Bottom: CTA + social */}
            <div className="px-6 py-6 border-t border-white/10">
              <Link
                href="/contact"
                className="block w-full text-center bg-accent text-white py-3.5 rounded font-heading font-bold text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors mb-5"
                data-testid="button-mobile-nav-quote"
              >
                Get a Quote
              </Link>
              <div className="flex items-center justify-center gap-6">
                <a href="https://www.tiktok.com/@prime.logistics0?_r=1&_t=ZS-96rptKSV1Ig" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-accent transition-colors" data-testid="link-mobile-social-tiktok">
                  <SiTiktok className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/primelogistics.sa?igsh=MWR2OXp0M245enkydQ==" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-accent transition-colors" data-testid="link-mobile-social-instagram">
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61579349369224" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-accent transition-colors" data-testid="link-mobile-social-facebook">
                  <FaFacebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
