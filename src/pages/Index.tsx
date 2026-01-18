import { Link } from "react-router-dom";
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
import heroImage from "@/assets/hero-chapel.jpg";
import gardenImage from "@/assets/memorial-garden.jpg";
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
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image with Ken Burns Effect */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 animate-[kenBurns_20s_ease-in-out_infinite_alternate]"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        
        {/* Sophisticated Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/75 to-primary/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-primary/40" />
        
        {/* Elegant Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-primary to-transparent" />
        
        {/* Subtle Vignette Effect */}
        <div className="absolute inset-0 shadow-[inset_0_0_200px_60px_rgba(0,0,0,0.3)]" />
        
        {/* Decorative Corner Ornaments */}
        <div className="absolute top-24 left-8 w-24 h-24 border-l-2 border-t-2 border-gold-light/30 opacity-0 animate-fade-up" style={{ animationDelay: "800ms", animationFillMode: "forwards" }} />
        <div className="absolute bottom-12 right-8 w-24 h-24 border-r-2 border-b-2 border-gold-light/30 opacity-0 animate-fade-up" style={{ animationDelay: "900ms", animationFillMode: "forwards" }} />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto lg:mx-0 text-center lg:text-left">
            {/* Elegant Divider */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold-light/60" />
              <span className="px-4 py-2 text-gold-light text-sm font-medium tracking-[0.2em] uppercase">
                Serving Families Since 1970
              </span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold-light/60" />
            </div>
            
            {/* Main Heading with Enhanced Typography */}
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-primary-foreground leading-[1.1] tracking-tight mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
              <span className="block font-light">Honoring Life</span>
              <span className="block mt-2">
                With <span className="text-gold-light italic">Dignity</span>
              </span>
              <span className="block mt-2">
                <span className="text-gold-light italic">& Care</span>
              </span>
            </h1>
            
            {/* Decorative Line */}
            <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto lg:mx-0 mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "300ms", animationFillMode: "forwards" }} />
            
            <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-10 font-light opacity-0 animate-fade-up" style={{ animationDelay: "350ms", animationFillMode: "forwards" }}>
              In your time of need, we provide compassionate guidance and personalized services to celebrate the life of your loved one with the respect and honor they deserve.
            </p>
            
            {/* Refined CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-12 opacity-0 animate-fade-up" style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
              <Button asChild size="xl" variant="hero" className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Link to="/services">
                  <span className="mr-2">Plan a Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="heroOutline" className="backdrop-blur-sm">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
            
            {/* Enhanced Contact Information */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8 pt-4 border-t border-primary-foreground/10 opacity-0 animate-fade-up" style={{ animationDelay: "500ms", animationFillMode: "forwards" }}>
              <a href="tel:+1234567890" className="group flex items-center gap-4 text-primary-foreground/80 hover:text-primary-foreground transition-all duration-300">
                <div className="w-12 h-12 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 flex items-center justify-center group-hover:bg-primary-foreground/10 group-hover:border-gold-light/40 transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gold-light/80 tracking-widest uppercase">24/7 Support</span>
                  <span className="text-lg font-medium tracking-wide">(123) 456-7890</span>
                </div>
              </a>
              
              <div className="hidden sm:block w-px h-12 bg-primary-foreground/20" />
              
              <div className="flex items-center gap-3 text-primary-foreground/60">
                <Heart className="w-4 h-4 text-gold-light/60" />
                <span className="text-sm font-light italic">Compassion in every detail</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-up" style={{ animationDelay: "700ms", animationFillMode: "forwards" }}>
          <span className="text-primary-foreground/50 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full animate-bounce" />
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
                For over five decades, Eternal Grace Funeral Services has been a pillar of support for families during their most challenging moments. We believe every life is a unique story deserving of a meaningful tribute.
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
                    <span className="text-primary-foreground font-serif text-2xl font-bold">50+</span>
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
