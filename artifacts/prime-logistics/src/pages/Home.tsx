import { motion } from "framer-motion";
import { Link } from "wouter";
import { FaTruck, FaWarehouse, FaBoxes, FaThermometerHalf, FaBox, FaLayerGroup, FaCheckCircle, FaGlobeAmericas, FaClock, FaShieldAlt } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";
import { services } from "../data/services";
import truckHeroImg from "@assets/image_1780378530257.png";

export function Home() {
  const letters = "Delivering Beyond Boundaries".split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } },
    hidden: { opacity: 0, y: 20, transition: { type: "spring", damping: 12, stiffness: 100 } },
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background" data-testid="page-home">
      
      {/* ── MOBILE HERO (< lg) ── truck image as full background */}
      <section className="relative lg:hidden overflow-hidden text-white" style={{ minHeight: "100svh" }}>
        {/* Background: truck image */}
        <img
          src={truckHeroImg}
          alt="Prime Logistics Fleet"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark overlay — fully solid below 70% so truck's text is hidden */}
        <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(to bottom, rgba(11,31,58,0.88) 0%, rgba(11,31,58,0.70) 40%, rgba(11,31,58,1) 72%)" }}></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-5 pt-28 pb-10 h-full" style={{ minHeight: "100svh" }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1 mb-4 self-start backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-[10px] font-sans font-medium tracking-wider uppercase">Saudi Arabia's #1 Logistics Partner</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-[2rem] leading-[1.15] font-heading font-bold mb-3"
          >
            Delivering Beyond Boundaries
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-sm text-gray-300 font-sans mb-6 leading-relaxed max-w-xs"
          >
            End-to-end logistics across Saudi Arabia — precision, speed, and reliability from pickup to last mile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="flex gap-3 mb-8"
          >
            <Link href="/services" className="bg-accent text-white px-5 py-3 rounded font-bold font-sans text-sm text-center hover:bg-accent/90 transition-colors flex-1" data-testid="btn-hero-explore-mobile">
              Our Services
            </Link>
            <Link href="/contact" className="border border-white/40 text-white px-5 py-3 rounded font-bold font-sans text-sm text-center hover:bg-white/10 transition-colors flex-1 backdrop-blur-sm" data-testid="btn-hero-quote-mobile">
              Get a Quote
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="grid grid-cols-4 gap-2 border-t border-white/15 pt-6"
          >
            {[["7+","Services"],["10+","Clients"],["24/7","Support"],["KSA","Nationwide"]].map(([val, label]) => (
              <div key={label}>
                <div className="text-xl font-heading font-bold text-accent">{val}</div>
                <div className="text-[10px] font-sans text-gray-400 mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── DESKTOP HERO (≥ lg) ── original layout, unchanged */}
      <section className="relative hidden lg:block pt-48 pb-32 overflow-hidden bg-primary text-white border-b border-primary/20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary/80"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 gap-8 items-center">
            {/* Desktop Left: Content */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm"
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                <span className="text-sm font-medium font-sans tracking-wide uppercase">Saudi Arabia's #1 Logistics Partner</span>
              </motion.div>

              <motion.h1
                variants={container}
                initial="hidden"
                animate="visible"
                className="text-6xl xl:text-7xl font-heading font-bold leading-tight mb-6"
              >
                {letters.map((letter, index) => (
                  <motion.span variants={child} key={index} className="inline-block">
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-xl text-gray-300 font-sans mb-10 max-w-xl leading-relaxed"
              >
                Prime Logistics redefines supply chain excellence with precision, performance, and professionalism — from pickup to last-mile delivery across the Kingdom.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="flex gap-4 mb-12"
              >
                <Link href="/services" className="bg-accent text-white px-8 py-4 rounded font-bold font-sans text-center hover:bg-accent/90 transition-colors shadow-lg" data-testid="btn-hero-explore">
                  Explore Services
                </Link>
                <Link href="/contact" className="bg-transparent border border-white/30 text-white px-8 py-4 rounded font-bold font-sans text-center hover:bg-white/10 transition-colors backdrop-blur-sm" data-testid="btn-hero-quote">
                  Get a Quote
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="grid grid-cols-4 gap-6 border-t border-white/10 pt-8"
              >
                {[["7+","Core Services"],["10+","Enterprise Clients"],["24/7","Support Center"],["KSA","Nationwide"]].map(([val, label]) => (
                  <div key={label}>
                    <h4 className="text-3xl font-heading font-bold text-accent mb-1">{val}</h4>
                    <p className="text-sm font-sans text-gray-400">{label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Desktop Right: 3D image cube */}
            <div className="flex justify-center items-center h-[520px] relative">
              {/* Orbit rings — behind the cube */}
              <div className="absolute top-1/2 left-1/2 w-[420px] h-[420px] -translate-x-1/2 -translate-y-1/2 border border-accent/25 rounded-full pointer-events-none" style={{ animation: "orbit 12s linear infinite" }}></div>
              <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full pointer-events-none" style={{ animation: "orbit 18s linear infinite reverse" }}></div>
              <div className="absolute top-1/2 left-1/2 w-[340px] h-[340px] -translate-x-1/2 -translate-y-1/2 border border-accent/10 rounded-full pointer-events-none" style={{ animation: "orbit 8s linear infinite" }}></div>

              {/* Cube wrapper — perspective applied here */}
              <div className="w-72 h-72 relative" style={{ perspective: "900px" }}>
                <div
                  className="w-full h-full absolute"
                  style={{ transformStyle: "preserve-3d", animation: "rotateCube 18s linear infinite" }}
                >
                  {/* Each face: truck image bg + dark tinted overlay + label */}
                  {[
                    { label: "3PL Logistics",    sub: "End-to-end supply chain", transform: "translateZ(144px)",                    tint: "rgba(11,31,58,0.55)" },
                    { label: "Warehousing",       sub: "Secure & smart storage",  transform: "rotateY(180deg) translateZ(144px)",   tint: "rgba(11,31,58,0.60)" },
                    { label: "Transportation",    sub: "Nationwide GPS fleet",     transform: "rotateY(90deg) translateZ(144px)",    tint: "rgba(11,31,58,0.55)" },
                    { label: "Cold Chain",        sub: "Temp-controlled logistics",transform: "rotateY(-90deg) translateZ(144px)",  tint: "rgba(11,31,58,0.60)" },
                    { label: "Packaging",         sub: "Custom pack solutions",    transform: "rotateX(90deg) translateZ(144px)",    tint: "rgba(11,31,58,0.55)" },
                    { label: "Pick & Pack",       sub: "Zero-error fulfillment",   transform: "rotateX(-90deg) translateZ(144px)",  tint: "rgba(11,31,58,0.60)" },
                  ].map(({ label, sub, transform, tint }) => (
                    <div
                      key={label}
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        transform,
                        border: "2px solid rgba(200,146,42,0.55)",
                        backgroundImage: `url(${truckHeroImg})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      {/* Tinted overlay */}
                      <div className="absolute inset-0" style={{ background: tint }}></div>
                      {/* Gold accent line at bottom */}
                      <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: "rgba(200,146,42,0.8)" }}></div>
                      {/* Content */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                        <span className="font-heading font-bold text-white text-lg leading-tight drop-shadow-lg">{label}</span>
                        <span className="font-sans text-[11px] text-white/70 mt-1 leading-tight">{sub}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating stat cards */}
              <div
                className="absolute right-4 top-16 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3 rounded-xl shadow-2xl"
                style={{ animation: "float 4s ease-in-out infinite" }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <FaCheckCircle className="text-green-400 text-sm" />
                  <span className="font-sans font-medium text-xs text-white/80">On-Time Rate</span>
                </div>
                <span className="font-heading font-bold text-2xl text-white">99.8%</span>
              </div>

              <div
                className="absolute left-4 bottom-20 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3 rounded-xl shadow-2xl"
                style={{ animation: "float 5s ease-in-out infinite 1.2s" }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <FaTruck className="text-accent text-sm" />
                  <span className="font-sans font-medium text-xs text-white/80">Active Fleet</span>
                </div>
                <span className="font-heading font-bold text-2xl text-white">250+</span>
              </div>

              <div
                className="absolute right-2 bottom-24 bg-accent/20 backdrop-blur-md border border-accent/30 px-3 py-2 rounded-lg shadow-xl"
                style={{ animation: "float 3.5s ease-in-out infinite 0.5s" }}
              >
                <div className="font-sans text-[10px] text-white/70 mb-0.5">KSA Coverage</div>
                <div className="font-heading font-bold text-base text-white">Nationwide</div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-32 relative bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-sans font-bold uppercase tracking-wider text-sm mb-4 block">What We Do</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary">Precision in Every Package. Performance in Every Delivery.</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => {
              // Map icons to services
              const getIcon = (slug: string) => {
                switch(slug) {
                  case '3pl-third-party-logistics': return <FaLayerGroup className="w-8 h-8" />;
                  case '2pl-second-party-logistics': return <FaTruck className="w-8 h-8" />;
                  case 'temperature-control-storage': return <FaThermometerHalf className="w-8 h-8" />;
                  case 'transportation': return <FaGlobeAmericas className="w-8 h-8" />;
                  case 'packaging': return <FaBox className="w-8 h-8" />;
                  case 'warehousing': return <FaWarehouse className="w-8 h-8" />;
                  case 'pick-and-pack-services': return <FaBoxes className="w-8 h-8" />;
                  default: return <FaBox className="w-8 h-8" />;
                }
              };

              return (
                <AnimatedSection key={service.slug} delay={index * 0.1}>
                  <Link href={`/services/${service.slug}`} className="block group h-full">
                    <div className="bg-background border border-border rounded-xl p-8 h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 hover:border-accent/30 flex flex-col">
                      <div className="w-16 h-16 rounded-lg bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                        {getIcon(service.slug)}
                      </div>
                      <h3 className="text-xl font-heading font-bold text-primary mb-3 group-hover:text-accent transition-colors">{service.name}</h3>
                      <p className="text-muted-foreground font-sans text-sm mb-6 flex-grow leading-relaxed">
                        {service.shortDesc}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {service.tags.slice(0, 2).map((tag, i) => (
                          <span key={i} className="text-xs font-sans font-medium px-2.5 py-1 bg-white border border-border rounded-full text-primary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              );
            })}
            
            {/* Extra card for visual balance if needed, or CTA */}
            <AnimatedSection delay={0.7} className="md:col-span-2 lg:col-span-1 xl:col-span-1">
              <div className="bg-primary rounded-xl p-8 h-full flex flex-col justify-center items-center text-center text-white">
                <h3 className="text-2xl font-heading font-bold mb-4">Custom Solution?</h3>
                <p className="font-sans text-gray-300 text-sm mb-8">Need a specialized logistics setup tailored to your exact requirements?</p>
                <Link href="/contact" className="px-6 py-3 bg-accent text-white font-sans font-bold rounded hover:bg-accent/90 transition-colors w-full">
                  Talk to an Expert
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-32 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-left opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <AnimatedSection className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">Built for Speed. Driven by Commitment.</h2>
            <p className="text-lg text-gray-300 font-sans max-w-2xl">We don't just move boxes; we streamline operations. Discover why leading enterprises trust Prime Logistics.</p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Nationwide Coverage", icon: <FaGlobeAmericas /> },
              { title: "Real-Time Tracking", icon: <FaClock /> },
              { title: "Expert Team", icon: <FaLayerGroup /> },
              { title: "24/7 Support", icon: <FaShieldAlt /> },
              { title: "Tech-Driven Logistics", icon: <FaBoxes /> },
              { title: "Compliance & Safety", icon: <FaCheckCircle /> },
              { title: "On-Time Delivery", icon: <FaTruck /> },
              { title: "Scalable Solutions", icon: <FaWarehouse /> },
            ].map((feature, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="bg-white/5 border border-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors group">
                  <div className="text-accent text-2xl mb-4 group-hover:scale-110 transition-transform origin-left">{feature.icon}</div>
                  <h4 className="text-lg font-heading font-bold">{feature.title}</h4>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Vision/Mission/Values Strip */}
      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-border">
            <AnimatedSection delay={0.1} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">Vision</h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">To become the region's most trusted logistics partner, delivering value through sustainable, efficient, and client-focused solutions.</p>
            </AnimatedSection>
            <AnimatedSection delay={0.2} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">Mission</h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">To provide end-to-end services that exceed expectations, powered by innovation, operational excellence, and dedicated support.</p>
            </AnimatedSection>
            <AnimatedSection delay={0.3} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">Core Values</h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">Agility, Data-Driven Decisions, Sustainability, and a Partnership Mindset guide every move we make.</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Let's Connect and Simplify Your Logistics</h2>
            <p className="text-xl text-primary font-sans font-medium mb-10 max-w-2xl mx-auto">Ready to experience logistics done right? Reach out to our team today for a comprehensive consultation.</p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Link href="/contact" className="px-8 py-4 bg-primary text-white font-sans font-bold rounded shadow-xl hover:bg-primary/90 transition-colors w-full sm:w-auto" data-testid="btn-cta-contact">
                Contact Us
              </Link>
              <a href="tel:+966593479273" className="text-white font-heading font-bold text-2xl hover:text-primary transition-colors flex items-center" data-testid="link-cta-phone">
                <span className="text-sm uppercase tracking-wider font-sans font-medium mr-3">Call Us:</span> +966 59 347 9273
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
