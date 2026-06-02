import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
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

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-[#F5F7FA] z-40 overflow-y-auto lg:hidden"
            style={{ paddingTop: "72px" }}
          >
            <div className="px-4 py-4 space-y-3">

              {/* Main links row */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/", label: "Home", testId: "link-mobile-nav-home" },
                  { href: "/about", label: "About", testId: "link-mobile-nav-about" },
                  { href: "/clients", label: "Clients", testId: "link-mobile-nav-clients" },
                  { href: "/leadership", label: "Leadership", testId: "link-mobile-nav-leadership" },
                ].map(({ href, label, testId }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center justify-center py-3 rounded-lg border font-sans font-semibold text-sm transition-colors ${
                      location === href
                        ? "bg-primary text-white border-primary"
                        : "bg-white text-primary border-border hover:border-accent hover:text-accent"
                    }`}
                    data-testid={testId}
                  >
                    {label}
                  </Link>
                ))}
              </div>

              {/* Services section */}
              <div className="bg-white rounded-xl border border-border overflow-hidden">
                <Link
                  href="/services"
                  className="flex items-center justify-between px-4 py-3 border-b border-border"
                  data-testid="link-mobile-nav-services"
                >
                  <span className="font-heading font-bold text-sm text-primary uppercase tracking-wide">All Services</span>
                  <span className="text-[10px] font-sans text-muted-foreground bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">7 Services</span>
                </Link>
                <div className="grid grid-cols-2 gap-px bg-border">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="bg-white px-3 py-2.5 text-xs font-sans font-medium text-gray-700 hover:bg-accent/5 hover:text-accent transition-colors leading-snug"
                      data-testid={`link-mobile-nav-service-${service.slug}`}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Link
                href="/contact"
                className="flex items-center justify-center w-full py-3.5 bg-accent text-white rounded-lg font-sans font-bold text-sm hover:bg-accent/90 transition-colors"
                data-testid="button-mobile-nav-quote"
              >
                Get a Quote — Contact Us
              </Link>

              {/* Contact info */}
              <div className="flex items-center justify-center gap-1 py-1">
                <span className="text-xs font-sans text-muted-foreground">+966 59 347 9273</span>
                <span className="text-muted-foreground/40 text-xs">·</span>
                <span className="text-xs font-sans text-muted-foreground">info@primelogisticksa.com</span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
