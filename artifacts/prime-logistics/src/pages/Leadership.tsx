import { useState } from "react";
import { Link } from "wouter";
import { FaChevronRight, FaQuoteLeft, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const CEO_QUOTE = "At Prime Logistics, we are driven by a commitment to precision, speed, and reliability. Since our inception, our mission has been to build a logistics company that redefines supply chain solutions in Saudi Arabia. With a deep understanding of the region's growing logistical demands, we have worked diligently to develop robust infrastructure, advanced systems, and a customer-centric mindset that ensures seamless execution across every service we offer. Our success stems from a culture that values integrity, innovation, and a relentless drive for excellence. I am proud of the dedicated team behind Prime Logistics — professionals who bring passion, discipline, and deep expertise to every challenge. As we continue to grow, our commitment remains firm: to be the most reliable logistics partner for businesses across Saudi Arabia and beyond.";

const GM_QUOTE = "At Prime Logistics, we believe that exceptional service is born from a culture of accountability, innovation, and teamwork. Our role as a trusted logistics partner goes beyond transportation – we provide tailored solutions that support growth, minimize delays, and deliver operational clarity. Each day, our teams work to ensure that every delivery meets the highest standards of efficiency, safety, and professionalism. Our journey has been shaped by determination, continuous learning, and an unwavering focus on client satisfaction. I am honored to be part of a team that consistently delivers beyond expectations, and I am confident that Prime Logistics will continue to set new benchmarks in the Saudi logistics sector.";

const PREVIEW_LENGTH = 160;

function LeaderCard({
  quote,
  initials,
  title,
  reverse = false,
  sideColor = "bg-primary",
  delay = 0,
}: {
  quote: string;
  initials: string;
  title: string;
  reverse?: boolean;
  sideColor?: string;
  delay?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const isLong = quote.length > PREVIEW_LENGTH;
  const displayed = expanded || !isLong ? quote : quote.slice(0, PREVIEW_LENGTH).trimEnd();

  return (
    <AnimatedSection delay={delay}>
      <div className={`bg-white border border-border rounded-2xl overflow-hidden shadow-xl shadow-primary/5 flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} relative`}>
        <div className={`absolute ${reverse ? "top-8 left-8" : "top-8 right-8"} text-primary/5 hidden lg:block ${reverse ? "scale-x-[-1]" : ""}`}>
          <FaQuoteLeft className="w-32 h-32" />
        </div>

        <div className="p-6 sm:p-8 md:p-12 lg:w-2/3 relative z-10">
          <FaQuoteLeft className="text-accent w-7 h-7 mb-4 lg:hidden" />

          <p className="text-sm sm:text-base text-primary font-sans leading-relaxed italic mb-1 relative">
            "{displayed}{!expanded && isLong ? "…" : '"'}
          </p>

          {isLong && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-accent font-sans font-semibold text-xs mt-2 mb-6 hover:text-accent/80 transition-colors"
            >
              {expanded ? (
                <><FaChevronUp className="w-3 h-3" /> Show less</>
              ) : (
                <><FaChevronDown className="w-3 h-3" /> Read more</>
              )}
            </button>
          )}
          {(!isLong || expanded) && <div className="mb-6" />}

          <div className="flex items-center gap-3 min-w-0">
            <Avatar className="w-14 h-14 sm:w-16 sm:h-16 border-2 border-accent flex-shrink-0">
              <AvatarFallback className="bg-primary text-white font-heading font-bold text-lg">{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <h3 className="text-base sm:text-xl md:text-2xl font-heading font-bold text-primary leading-tight">{title}</h3>
              <p className="text-accent font-sans font-medium uppercase tracking-wider text-xs mt-1">Prime Logistics</p>
            </div>
          </div>
        </div>

        <div className={`lg:w-1/3 ${sideColor} relative overflow-hidden hidden lg:block`}>
          <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
            style={{ backgroundImage: initials === "CEO"
              ? "url('https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop')"
              : "url('https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1932&auto=format&fit=crop')"
            }}
          />
          <div className={`absolute inset-0 bg-gradient-to-t from-${initials === "CEO" ? "primary" : "secondary"} to-transparent`} />
          <div className={`absolute bottom-8 ${reverse ? "right-8 text-right" : "left-8"}`}>
            <div className={`w-12 h-1 bg-accent mb-4 ${reverse ? "ml-auto" : ""}`} />
            <p className="text-white font-sans text-sm tracking-widest uppercase">
              {initials === "CEO" ? "Executive Leadership" : "Operations Leadership"}
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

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
        <div className="container mx-auto px-4 md:px-6 space-y-16 lg:space-y-20">
          <LeaderCard
            quote={CEO_QUOTE}
            initials="CEO"
            title="Chief Executive Officer"
            sideColor="bg-primary"
            delay={0}
          />
          <LeaderCard
            quote={GM_QUOTE}
            initials="GM"
            title="General Manager"
            reverse
            sideColor="bg-secondary"
            delay={0.2}
          />
        </div>
      </section>

    </div>
  );
}
