import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { FaChevronRight, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import { AnimatedSection } from "../components/AnimatedSection";
import { services } from "../data/services";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  company: z.string().min(2, "Company name is required"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast({
      title: "Message Sent Successfully",
      description: "Thank you for reaching out. We will get back to you within 24 hours.",
    });
    form.reset();
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background pb-20" data-testid="page-contact">
      
      {/* Inner Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary to-secondary text-white relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex items-center space-x-2 text-sm font-sans font-medium text-gray-300 mb-6 uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <FaChevronRight className="w-3 h-3 text-accent" />
            <span className="text-white">Contact Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">Let's Connect</h1>
          <p className="text-lg text-gray-300 font-sans max-w-2xl">
            Reach out to simplify your logistics — we respond to all inquiries within 24 hours.
          </p>
        </div>
      </section>

      {/* Two Column Layout */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left: Contact Info */}
            <div>
              <AnimatedSection>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Get in Touch</h2>
                <div className="w-16 h-1 bg-accent mb-10"></div>
                
                <p className="text-lg text-muted-foreground font-sans mb-12 leading-relaxed">
                  Whether you're looking to optimize your supply chain, need a dedicated transport partner, or have questions about our warehousing solutions, our team is ready to help.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center text-accent flex-shrink-0">
                      <FaMapMarkerAlt className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-bold text-primary mb-2">Headquarters</h4>
                      <p className="text-muted-foreground font-sans leading-relaxed">Istanbul Street Suly,<br />Riyadh, Saudi Arabia</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center text-accent flex-shrink-0">
                      <FaPhoneAlt className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-bold text-primary mb-2">Phone</h4>
                      <p className="text-muted-foreground font-sans leading-relaxed">
                        <a href="tel:+966593479273" className="hover:text-accent transition-colors">+966 59 347 9273</a>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center text-accent flex-shrink-0">
                      <FaEnvelope className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-bold text-primary mb-2">Email</h4>
                      <p className="text-muted-foreground font-sans leading-relaxed">
                        <a href="mailto:info@primelogisticksa.com" className="hover:text-accent transition-colors">info@primelogisticksa.com</a>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center text-accent flex-shrink-0">
                      <FaClock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-bold text-primary mb-2">Business Hours</h4>
                      <p className="text-muted-foreground font-sans leading-relaxed">24/7 Support Center<br />Available around the clock</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
            
            {/* Right: Form */}
            <div>
              <AnimatedSection delay={0.2}>
                <div className="bg-white border border-border rounded-2xl p-8 md:p-12 shadow-2xl shadow-primary/5">
                  <h3 className="text-2xl font-heading font-bold text-primary mb-8">Send Us a Message</h3>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-sans font-medium text-primary">Full Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" className="bg-background border-border" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-sans font-medium text-primary">Email Address *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@example.com" className="bg-background border-border" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-sans font-medium text-primary">Phone Number *</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="+966 5X XXX XXXX" className="bg-background border-border" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="company"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-sans font-medium text-primary">Company Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Your Company" className="bg-background border-border" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="service"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-sans font-medium text-primary">Service Needed *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-background border-border">
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {services.map(s => (
                                  <SelectItem key={s.slug} value={s.slug}>{s.name}</SelectItem>
                                ))}
                                <SelectItem value="general">General Inquiry</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-sans font-medium text-primary">Message *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us about your requirements..." 
                                className="min-h-[120px] bg-background border-border resize-y" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-accent text-white hover:bg-accent/90 py-6 text-lg font-sans font-bold transition-colors"
                        data-testid="button-submit-contact"
                      >
                        Submit Inquiry
                      </Button>
                      
                    </form>
                  </Form>
                </div>
              </AnimatedSection>
            </div>
            
          </div>
        </div>
      </section>

    </div>
  );
}
