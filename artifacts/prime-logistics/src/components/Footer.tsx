import { Link } from "wouter";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import whiteLogoPath from "@assets/prime-logos/white-logo.svg";
import { services } from "../data/services";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8" data-testid="footer">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-6" data-testid="link-footer-home">
              <img src={whiteLogoPath} alt="Prime Logistics" className="h-10" />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans">
              Prime Logistics — Redefining logistics with precision, performance, and professionalism.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://www.tiktok.com/@prime.logistics0?_r=1&_t=ZS-96rptKSV1Ig" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors" data-testid="link-social-tiktok" aria-label="TikTok">
                <SiTiktok className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/primelogistics.sa?igsh=MWR2OXp0M245enkydQ==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors" data-testid="link-social-instagram" aria-label="Instagram">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61579349369224" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors" data-testid="link-social-facebook" aria-label="Facebook">
                <FaFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 font-sans">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-accent transition-colors" data-testid="link-footer-about">About Us</Link>
              </li>
              <li>
                <Link href="/leadership" className="text-gray-300 hover:text-accent transition-colors" data-testid="link-footer-leadership">Leadership Team</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-accent transition-colors" data-testid="link-footer-services">Our Services</Link>
              </li>
              <li>
                <Link href="/clients" className="text-gray-300 hover:text-accent transition-colors" data-testid="link-footer-clients">Our Clients</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-accent transition-colors" data-testid="link-footer-contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6">Services</h4>
            <ul className="space-y-3 font-sans">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-gray-300 hover:text-accent transition-colors truncate block" data-testid={`link-footer-service-${service.slug}`}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6">Contact Us</h4>
            <address className="not-italic text-gray-300 font-sans space-y-4">
              <p>Istanbul Street Suly, Riyadh, Saudi Arabia</p>
              <p>
                <a href="tel:+966593479273" className="hover:text-accent transition-colors" data-testid="link-footer-phone">
                  +966 59 347 9273
                </a>
              </p>
              <p>
                <a href="mailto:info@primelogisticksa.com" className="hover:text-accent transition-colors" data-testid="link-footer-email">
                  info@primelogisticksa.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm font-sans">
          <p>&copy; {new Date().getFullYear()} Prime Logistics. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
