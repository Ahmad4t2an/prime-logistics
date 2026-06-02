import { Link } from "wouter";
import { FaChevronRight, FaTruck, FaWarehouse, FaBoxes, FaThermometerHalf, FaBox, FaLayerGroup, FaGlobeAmericas } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";
import { services } from "../data/services";

export function Services() {
  const getIcon = (slug: string) => {
    switch(slug) {
      case '3pl-third-party-logistics': return <FaLayerGroup className="w-10 h-10" />;
      case '2pl-second-party-logistics': return <FaTruck className="w-10 h-10" />;
      case 'temperature-control-storage': return <FaThermometerHalf className="w-10 h-10" />;
      case 'transportation': return <FaGlobeAmericas className="w-10 h-10" />;
      case 'packaging': return <FaBox className="w-10 h-10" />;
      case 'warehousing': return <FaWarehouse className="w-10 h-10" />;
      case 'pick-and-pack-services': return <FaBoxes className="w-10 h-10" />;
      default: return <FaBox className="w-10 h-10" />;
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background pb-20" data-testid="page-services">
      
      {/* Inner Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary to-secondary text-white relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=1965&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex items-center space-x-2 text-sm font-sans font-medium text-gray-300 mb-6 uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <FaChevronRight className="w-3 h-3 text-accent" />
            <span className="text-white">Our Services</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">Our Services</h1>
          <p className="text-lg text-gray-300 font-sans max-w-2xl">
            Comprehensive logistics solutions designed to drive efficiency, reduce costs, and accelerate your business growth.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.slug} delay={index * 0.1}>
                <Link href={`/services/${service.slug}`} className="block h-full">
                  <div className="bg-white border border-border rounded-2xl p-8 h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 hover:border-accent group flex flex-col relative overflow-hidden">
                    <div className="absolute -right-8 -top-8 bg-primary/5 w-32 h-32 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out"></div>
                    
                    <div className="w-20 h-20 rounded-xl bg-background border border-border flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300 relative z-10">
                      {getIcon(service.slug)}
                    </div>
                    
                    <h3 className="text-2xl font-heading font-bold text-primary mb-4 group-hover:text-accent transition-colors relative z-10">{service.name}</h3>
                    <p className="text-muted-foreground font-sans leading-relaxed mb-8 flex-grow relative z-10">
                      {service.shortDesc}
                    </p>
                    
                    <div className="mt-auto relative z-10">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.tags.map((tag, i) => (
                          <span key={i} className="text-xs font-sans font-medium px-3 py-1 bg-background border border-border rounded-full text-primary">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center text-accent font-sans font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform duration-300">
                        Explore Service <FaChevronRight className="ml-2 w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="bg-primary text-white rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8ed7c663b0?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Not sure which service fits your needs?</h2>
              <p className="text-lg text-gray-300 font-sans mb-10">Our logistics experts can assess your supply chain and recommend the optimal solution to improve efficiency and reduce costs.</p>
              <Link href="/contact" className="inline-block px-8 py-4 bg-accent text-white font-sans font-bold rounded-lg hover:bg-accent/90 transition-colors shadow-lg">
                Get a Free Consultation
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
