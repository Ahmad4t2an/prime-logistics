import { Link, useParams } from "wouter";
import { FaChevronRight, FaCheckCircle, FaTruck, FaWarehouse, FaBoxes, FaThermometerHalf, FaBox, FaLayerGroup, FaGlobeAmericas, FaShieldAlt, FaChartLine, FaClock } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";
import { services } from "../data/services";
import NotFound from "./not-found";

export function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);

  if (!service) {
    return <NotFound />;
  }

  const getIcon = (slug: string) => {
    switch(slug) {
      case '3pl-third-party-logistics': return <FaLayerGroup className="w-16 h-16" />;
      case '2pl-second-party-logistics': return <FaTruck className="w-16 h-16" />;
      case 'temperature-control-storage': return <FaThermometerHalf className="w-16 h-16" />;
      case 'transportation': return <FaGlobeAmericas className="w-16 h-16" />;
      case 'packaging': return <FaBox className="w-16 h-16" />;
      case 'warehousing': return <FaWarehouse className="w-16 h-16" />;
      case 'pick-and-pack-services': return <FaBoxes className="w-16 h-16" />;
      default: return <FaBox className="w-16 h-16" />;
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background pb-20" data-testid={`page-service-detail-${slug}`}>
      
      {/* Inner Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-primary text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-secondary/80"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex items-center space-x-2 text-sm font-sans font-medium text-gray-300 mb-6 uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <FaChevronRight className="w-3 h-3 text-accent" />
            <Link href="/services" className="hover:text-accent transition-colors">Services</Link>
            <FaChevronRight className="w-3 h-3 text-accent" />
            <span className="text-white truncate max-w-[200px] sm:max-w-none">{service.name}</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex w-24 h-24 bg-white/10 border border-white/20 rounded-2xl items-center justify-center text-accent backdrop-blur-sm">
              {getIcon(service.slug)}
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">{service.name}</h1>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-sans font-medium px-3 py-1 bg-white/10 border border-white/20 rounded-full text-white backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left: Description & Includes */}
            <div className="lg:col-span-8">
              <AnimatedSection>
                <h2 className="text-3xl font-heading font-bold text-primary mb-6">Service Overview</h2>
                <div className="w-16 h-1 bg-accent mb-8"></div>
                <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-12 whitespace-pre-line">
                  {service.description}
                </p>

                <h3 className="text-2xl font-heading font-bold text-primary mb-6">What's Included</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  {service.includes.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-border shadow-sm">
                      <FaCheckCircle className="text-green-500 w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span className="font-sans text-primary font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
            
            {/* Right: Why Choose & Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              <AnimatedSection delay={0.2}>
                <div className="bg-white border border-border rounded-xl p-8 shadow-lg shadow-primary/5">
                  <h3 className="text-xl font-heading font-bold text-primary mb-6">Why Choose This Service</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-primary/5 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaShieldAlt />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-primary mb-1">Reliability</h4>
                        <p className="text-sm font-sans text-muted-foreground leading-relaxed">Consistent, secure operations that protect your assets.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-primary/5 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaClock />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-primary mb-1">Efficiency</h4>
                        <p className="text-sm font-sans text-muted-foreground leading-relaxed">Optimized workflows to reduce turnaround times.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-primary/5 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaChartLine />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-primary mb-1">Scalability</h4>
                        <p className="text-sm font-sans text-muted-foreground leading-relaxed">Solutions that grow seamlessly with your business demands.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="bg-primary text-white rounded-xl p-8 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-heading font-bold mb-4">Ready to optimize?</h3>
                    <p className="text-sm font-sans text-gray-300 mb-6">Contact our logistics team to discuss your specific requirements and get a tailored quote.</p>
                    <Link href="/contact" className="block w-full px-6 py-3 bg-accent text-white font-sans font-bold rounded hover:bg-accent/90 transition-colors shadow-lg">
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            </div>
            
          </div>
        </div>
      </section>

    </div>
  );
}
