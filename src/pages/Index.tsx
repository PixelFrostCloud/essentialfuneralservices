import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, 
  Users, 
  Flower2, 
  Church, 
  Car, 
  ClipboardList,
  ArrowRight,
  Phone,
} from "lucide-react";
import heroImage from "@/assets/african-landscape.jpg";
import gardenImage from "@/assets/service-hall-02.jpeg";
import chapelInterior01 from "@/assets/chapel-interior-01.jpeg";
import floralArrangements01 from "@/assets/african-flowers.jpg";
import gatheringSpace from "@/assets/gathering-space.jpeg";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";

const services = [
  {
    icon: Church,
    title: "Traditional Funerals",
    description: "Complete funeral services honoring traditions and celebrating life with dignity.",
  },
  {
    icon: Flower2,
    title: "Memorial Services",
    description: "Personalized memorial gatherings to honor and remember your loved one.",
  },
  {
    icon: Heart,
    title: "Cremation Services",
    description: "Respectful cremation options with various memorialization choices.",
  },
  {
    icon: Users,
    title: "Burial Services",
    description: "Traditional burial arrangements with compassionate support throughout.",
  },
  {
    icon: Car,
    title: "Transportation",
    description: "Dignified transportation services for your loved one, locally and beyond.",
  },
  {
    icon: ClipboardList,
    title: "Pre-Planning",
    description: "Plan ahead to ease the burden on your family during difficult times.",
  },
];


const Index = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    document.title = "Essential Funeral Services | Honoring Life With Dignity and Care";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Professional funeral services in Uganda. Offering traditional funerals, cremation, memorial services, and pre-planning options. Available 24/7. Call 0758201998.");
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="pt-20">
      {/* Hero Section - Professional & Clean with Parallax */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Parallax Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            transform: `translateY(${scrollY * 0.4}px)`,
          }}
        />
        
        {/* Clean Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            {/* Subtle Tagline */}
            <p className="text-gold-light text-sm font-medium tracking-[0.2em] uppercase mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
              Serving Families Since 1970
            </p>
            
            {/* Professional Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary-foreground leading-tight mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
              Honoring Life with Dignity & Care
            </h1>
            
            {/* Simple Divider */}
            <div className="w-16 h-0.5 bg-gold-light mx-auto mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "300ms", animationFillMode: "forwards" }} />
            
            <p className="text-lg text-primary-foreground/90 leading-relaxed mb-10 opacity-0 animate-fade-up" style={{ animationDelay: "350ms", animationFillMode: "forwards" }}>
              Compassionate guidance and personalized services to celebrate the life of your loved one with respect and honor.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 opacity-0 animate-fade-up" style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
              <Button asChild size="lg" variant="hero">
                <Link to="/services">
                  Plan a Service
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="heroOutline">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
            
            {/* Contact Info */}
            <div className="flex items-center justify-center gap-3 text-primary-foreground/80 opacity-0 animate-fade-up" style={{ animationDelay: "500ms", animationFillMode: "forwards" }}>
              <Phone className="w-4 h-4" />
              <span className="text-sm">24/7 Support:</span>
              <a href="tel:+256758201998" className="font-medium hover:text-gold-light transition-colors">
                0758201998
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-gold font-medium text-sm tracking-widest uppercase">About Our Service</span>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground leading-tight">
                A Tradition of Compassion and Excellence
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                For over five decades, Essential Funeral Services has been a pillar of support for families during their most challenging moments. We believe every life is a unique story deserving of a meaningful tribute.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our experienced and caring staff provides personalized attention to ensure that each service reflects the individuality of your loved one while honoring your family's traditions and wishes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild>
                  <Link to="/about">
                    Learn More About Us
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-medium">
                <img
                  src={gardenImage}
                  alt="Peaceful memorial garden"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-lg shadow-medium">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-serif text-2xl font-bold">10+</span>
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-foreground">Years of Service</p>
                    <p className="text-sm text-muted-foreground">Trusted by thousands of families</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mt-4 mb-6">
              Our Comprehensive Services
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We offer a full range of funeral and memorial services designed to meet your family's unique needs and preferences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={service.title} 
                className="group bg-card hover:shadow-medium transition-all duration-300 border-border/50 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-lg bg-lavender flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link to="/services">
                View All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mt-4 mb-6">
              Words From Families We've Served
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The trust families place in us is our greatest honor. Here's what some of them have shared about their experience.
            </p>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-primary-foreground mb-6">
              We're Here When You Need Us Most
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
              Whether you need immediate assistance or wish to plan ahead, our compassionate team is available 24/7 to guide you through every step.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="xl" variant="hero">
                <Link to="/contact">Contact Us Now</Link>
              </Button>
              <Button asChild size="xl" variant="heroOutline">
                <Link to="/pre-planning">Start Pre-Planning</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
