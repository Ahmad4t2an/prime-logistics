import { Link } from "wouter";
import { FaChevronRight } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";

import client1 from "@assets/prime-clients/1.jpg";
import client2 from "@assets/prime-clients/2.jpg";
import client3 from "@assets/prime-clients/3.jpg";
import client4 from "@assets/prime-clients/4.jpg";
import client5 from "@assets/prime-clients/5.jpg";
import client6 from "@assets/prime-clients/6.jpg";
import client7 from "@assets/prime-clients/7.jpg";
import client8 from "@assets/prime-clients/8.jpg";
import client9 from "@assets/prime-clients/9.jpg";
import client10 from "@assets/prime-clients/10.jpg";

export function Clients() {
  const clients = [
    client1, client2, client3, client4, client5,
    client6, client7, client8, client9, client10
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background pb-20" data-testid="page-clients">
      
      {/* Inner Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary to-secondary text-white relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex items-center space-x-2 text-sm font-sans font-medium text-gray-300 mb-6 uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <FaChevronRight className="w-3 h-3 text-accent" />
            <span className="text-white">Our Clients</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">Our Clients</h1>
          <p className="text-lg text-gray-300 font-sans max-w-2xl">
            Trusted by leading businesses across Saudi Arabia to handle their most critical logistics and supply chain operations.
          </p>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {clients.map((clientImg, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <div className="bg-white border border-border rounded-xl p-4 sm:p-6 md:p-8 aspect-square flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/20 hover:border-accent group">
                  <img 
                    src={clientImg} 
                    alt={`Client ${index + 1}`} 
                    className="max-w-full max-h-full object-contain transition-all duration-300 md:grayscale md:opacity-70 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">Ready to Join Our Client Family?</h2>
            <p className="text-lg text-muted-foreground font-sans mb-10">Partner with Prime Logistics and experience the difference of a truly integrated supply chain solution.</p>
            <Link href="/contact" className="inline-block px-8 py-4 bg-accent text-white font-sans font-bold rounded-lg hover:bg-accent/90 transition-colors shadow-lg" data-testid="btn-clients-consultation">
              Get a Free Consultation
            </Link>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
