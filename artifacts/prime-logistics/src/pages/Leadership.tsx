import { Link } from "wouter";
import { FaChevronRight, FaQuoteLeft } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Leadership() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background pb-20" data-testid="page-leadership">
      
      {/* Inner Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary to-secondary text-white relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay grayscale"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex items-center space-x-2 text-sm font-sans font-medium text-gray-300 mb-6 uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <FaChevronRight className="w-3 h-3 text-accent" />
            <span className="text-white">Leadership Team</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold">Leadership Team</h1>
        </div>
      </section>

      {/* Leaders Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6 space-y-20">
          
          {/* CEO Card */}
          <AnimatedSection>
            <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-xl shadow-primary/5 flex flex-col lg:flex-row relative">
              <div className="absolute top-8 right-8 text-primary/5 hidden lg:block">
                <FaQuoteLeft className="w-32 h-32" />
              </div>
              
              <div className="p-8 md:p-12 lg:w-2/3 relative z-10">
                <FaQuoteLeft className="text-accent w-10 h-10 mb-6 lg:hidden" />
                <p className="text-lg md:text-xl text-primary font-sans leading-relaxed italic mb-8 relative">
                  "At Prime Logistics, we are driven by a commitment to precision, speed, and reliability. Since our inception, our mission has been to build a logistics company that redefines supply chain solutions in Saudi Arabia. With a deep understanding of the region's growing logistical demands, we have worked diligently to develop robust infrastructure, advanced systems, and a customer-centric mindset that ensures seamless execution across every service we offer. Our success stems from a culture that values integrity, innovation, and a relentless drive for excellence. I am proud of the dedicated team behind Prime Logistics — professionals who bring passion, discipline, and deep expertise to every challenge. As we continue to grow, our commitment remains firm: to be the most reliable logistics partner for businesses across Saudi Arabia and beyond."
                </p>
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16 border-2 border-accent">
                    <AvatarFallback className="bg-primary text-white font-heading font-bold text-xl">CEO</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-primary">Chief Executive Officer</h3>
                    <p className="text-accent font-sans font-medium uppercase tracking-wider text-sm mt-1">Prime Logistics</p>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/3 bg-primary relative overflow-hidden hidden lg:block">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent"></div>
                 <div className="absolute bottom-8 left-8">
                    <div className="w-12 h-1 bg-accent mb-4"></div>
                    <p className="text-white font-sans text-sm tracking-widest uppercase">Executive Leadership</p>
                 </div>
              </div>
            </div>
          </AnimatedSection>

          {/* GM Card */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-xl shadow-primary/5 flex flex-col lg:flex-row-reverse relative">
              <div className="absolute top-8 left-8 text-primary/5 hidden lg:block transform scale-x-[-1]">
                <FaQuoteLeft className="w-32 h-32" />
              </div>
              
              <div className="p-8 md:p-12 lg:w-2/3 relative z-10">
                <FaQuoteLeft className="text-accent w-10 h-10 mb-6 lg:hidden" />
                <p className="text-lg md:text-xl text-primary font-sans leading-relaxed italic mb-8 relative">
                  "At Prime Logistics, we believe that exceptional service is born from a culture of accountability, innovation, and teamwork. Our role as a trusted logistics partner goes beyond transportation – we provide tailored solutions that support growth, minimize delays, and deliver operational clarity. Each day, our teams work to ensure that every delivery meets the highest standards of efficiency, safety, and professionalism. Our journey has been shaped by determination, continuous learning, and an unwavering focus on client satisfaction. I am honored to be part of a team that consistently delivers beyond expectations, and I am confident that Prime Logistics will continue to set new benchmarks in the Saudi logistics sector."
                </p>
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16 border-2 border-accent">
                    <AvatarFallback className="bg-primary text-white font-heading font-bold text-xl">GM</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-primary">General Manager</h3>
                    <p className="text-accent font-sans font-medium uppercase tracking-wider text-sm mt-1">Prime Logistics</p>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/3 bg-secondary relative overflow-hidden hidden lg:block">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1932&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent"></div>
                 <div className="absolute bottom-8 right-8 text-right">
                    <div className="w-12 h-1 bg-accent mb-4 ml-auto"></div>
                    <p className="text-white font-sans text-sm tracking-widest uppercase">Operations Leadership</p>
                 </div>
              </div>
            </div>
          </AnimatedSection>

        </div>
      </section>

    </div>
  );
}
