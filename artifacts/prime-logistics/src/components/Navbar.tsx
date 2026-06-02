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
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "100vh", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white z-40 overflow-y-auto pt-24 pb-8 px-6 lg:hidden flex flex-col"
          >
            <div className="flex flex-col space-y-6 flex-grow">
              <Link href="/" className="text-2xl font-heading font-bold text-primary" data-testid="link-mobile-nav-home">Home</Link>
              <Link href="/about" className="text-2xl font-heading font-bold text-primary" data-testid="link-mobile-nav-about">About</Link>
              
              <div>
                <Link href="/services" className="text-2xl font-heading font-bold text-primary inline-block mb-4" data-testid="link-mobile-nav-services">Services</Link>
                <div className="pl-4 border-l-2 border-accent/30 space-y-4">
                  {services.map((service) => (
                    <Link 
                      key={service.slug} 
                      href={`/services/${service.slug}`}
                      className="block text-lg text-gray-600 font-sans"
                      data-testid={`link-mobile-nav-service-${service.slug}`}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/clients" className="text-2xl font-heading font-bold text-primary" data-testid="link-mobile-nav-clients">Clients</Link>
              <Link href="/contact" className="text-2xl font-heading font-bold text-primary" data-testid="link-mobile-nav-contact">Contact</Link>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-200">
              <Link 
                href="/contact" 
                className="block w-full text-center bg-accent text-white px-6 py-4 rounded text-lg font-bold font-sans"
                data-testid="button-mobile-nav-quote"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
