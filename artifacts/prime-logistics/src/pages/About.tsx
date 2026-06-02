import { Link } from "wouter";
import { FaChevronRight, FaTrophy, FaHandshake, FaProjectDiagram, FaUsers, FaLeaf, FaChartLine, FaBolt, FaGlobeAmericas } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";

export function About() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background pb-20" data-testid="page-about">
      
      {/* Inner Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary to-secondary text-white relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex items-center space-x-2 text-sm font-sans font-medium text-gray-300 mb-6 uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <FaChevronRight className="w-3 h-3 text-accent" />
            <span className="text-white">About Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold">About Prime Logistics</h1>
        </div>
      </section>

      {/* Two Column Company Info */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Text */}
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Driving Supply Chain Excellence in Saudi Arabia.</h2>
              <div className="w-20 h-1 bg-accent mb-8"></div>
              <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-6">
                Prime Logistics is a trusted name in the logistics industry, offering comprehensive solutions across the supply chain spectrum. Our team brings years of expertise, strong regional knowledge, and a relentless commitment to excellence.
              </p>
              <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-6">
                We specialize in streamlining the complexities of logistics through technology-enabled systems and a customer-centric approach. Our focus remains on delivering reliability, agility, and performance that exceed client expectations.
              </p>
              <p className="text-lg text-muted-foreground font-sans leading-relaxed">
                From pickup to last-mile delivery, we leverage operational expertise, advanced logistics management tools, and a highly trained workforce to ensure your supply chain runs without disruption.
              </p>
            </AnimatedSection>
            
            {/* Right: CSS Animated Card / Stats */}
            <AnimatedSection delay={0.2} className="relative h-[500px] flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-6 transform origin-center"></div>
              
              <div className="relative z-10 w-full max-w-md bg-white border border-border p-8 rounded-2xl shadow-2xl shadow-primary/10" style={{ animation: "float 6s ease-in-out infinite" }}>
                <h3 className="text-2xl font-heading font-bold text-primary mb-8 text-center">Our Impact</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2 font-sans font-medium text-sm">
                      <span className="text-primary flex items-center"><FaTrophy className="text-accent mr-2" /> Years of Success</span>
                      <span className="text-accent font-bold">10+</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div className="bg-accent h-2 rounded-full" style={{ width: "80%", transition: "width 2s ease-out" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2 font-sans font-medium text-sm">
                      <span className="text-primary flex items-center"><FaHandshake className="text-accent mr-2" /> Satisfied Clients</span>
                      <span className="text-accent font-bold">500+</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "95%", transition: "width 2s ease-out 0.2s" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2 font-sans font-medium text-sm">
                      <span className="text-primary flex items-center"><FaProjectDiagram className="text-accent mr-2" /> Projects Completed</span>
                      <span className="text-accent font-bold">15,000+</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div className="bg-secondary h-2 rounded-full" style={{ width: "90%", transition: "width 2s ease-out 0.4s" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2 font-sans font-medium text-sm">
                      <span className="text-primary flex items-center"><FaUsers className="text-accent mr-2" /> Professional Team</span>
                      <span className="text-accent font-bold">250+</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div className="bg-accent h-2 rounded-full" style={{ width: "85%", transition: "width 2s ease-out 0.6s" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* 6 Vision/Mission/Values Cards Grid */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Our DNA</h2>
            <p className="text-lg text-muted-foreground font-sans">The core principles that drive our operations and shape our partnerships.</p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Vision", desc: "To become the region's most trusted and innovative logistics partner, delivering value through sustainable, efficient, and client-focused supply chain solutions.", icon: <FaGlobeAmericas /> },
              { title: "Mission", desc: "To provide end-to-end logistics services that exceed customer expectations, powered by innovation, operational excellence, and dedicated customer support.", icon: <FaTrophy /> },
              { title: "Agility in Motion", desc: "We adapt quickly to dynamic market demands, offering flexible solutions without compromising efficiency or quality.", icon: <FaBolt /> },
              { title: "Data-Driven Decisions", desc: "Every move we make is backed by insights, analytics, and real-time data — ensuring smarter logistics every step of the way.", icon: <FaChartLine /> },
              { title: "Sustainability First", desc: "We integrate eco-conscious practices in our transport and warehousing, aiming for greener logistics that support a sustainable future.", icon: <FaLeaf /> },
              { title: "Partnership Mindset", desc: "We don't just serve clients — we build long-term alliances by aligning our success with theirs.", icon: <FaHandshake /> },
            ].map((card, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-background border border-border p-8 rounded-xl h-full hover:shadow-lg transition-shadow duration-300 group">
                  <div className="w-14 h-14 bg-primary text-white rounded-lg flex items-center justify-center text-2xl mb-6 group-hover:bg-accent transition-colors">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-primary mb-4">{card.title}</h3>
                  <p className="text-muted-foreground font-sans leading-relaxed text-sm">
                    {card.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
