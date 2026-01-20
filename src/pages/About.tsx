import { Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Award, Users, Clock, ArrowRight } from "lucide-react";
import gardenImage from "@/assets/memorial-garden.jpg";
import chapelInterior02 from "@/assets/chapel-interior-02.jpeg";
import floralArrangements02 from "@/assets/floral-arrangements-02.jpeg";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We approach every family with genuine empathy and understanding during their time of loss.",
  },
  {
    icon: Award,
    title: "Dignity",
    description: "Every service we provide honors the unique life and legacy of your loved one with the utmost respect.",
  },
  {
    icon: Users,
    title: "Family-Centered",
    description: "Your family's needs, traditions, and wishes are at the heart of everything we do.",
  },
  {
    icon: Clock,
    title: "Always Available",
    description: "We're here 24/7 because we understand that loss doesn't follow a schedule.",
  },
];

const team = [
  {
    name: "Mawande John",
    role: "Sales Manager",
    bio: "With over 10 years of experience in the funeral services industry, Mawande brings dedication and expertise to every client interaction. His passion for helping families during their most difficult times drives him to provide exceptional service and compassionate guidance.",
  },
];

const About = () => {
  useEffect(() => {
    document.title = "About Essential Funeral Services | Our Story and Values";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Learn about Essential Funeral Services - serving families with dignity and compassion since 2015. Meet our experienced team dedicated to honoring your loved ones.");
  }, []);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-light rounded-full text-sm font-medium tracking-wide mb-6">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-primary-foreground mb-6">
              About Essential Funeral Services
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              For over 10 years, we have been honored to serve families in their time of need, providing compassionate care and meaningful tributes that celebrate life.
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-medium">
                <img
                  src={gardenImage}
                  alt="Our peaceful memorial garden"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-gold font-medium text-sm tracking-widest uppercase">Our History</span>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground leading-tight">
                A Legacy of Compassionate Care
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2015 by the Thompson family, Essential Funeral Services began with a simple mission: to provide families with dignified, personalized funeral services during their most difficult moments.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What started as a small family-owned funeral home has grown into a trusted institution in our community, yet we've never lost sight of our founding principles. Every family we serve receives the same personal attention and compassionate care that has defined us for over a decade.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we continue to honor our heritage while embracing modern approaches to memorialization, ensuring we can serve families of all backgrounds, beliefs, and traditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Our Mission</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mt-4 mb-6">
              Guided by Purpose
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed italic font-serif">
              "To honor every life with dignity, support every family with compassion, and create meaningful tributes that celebrate the unique story of each individual we serve."
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mt-4 mb-6">
              What We Stand For
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {values.map((value) => (
              <div key={value.title} className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-lavender flex items-center justify-center mx-auto">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Values Image Gallery */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-medium">
              <img
                src={chapelInterior02}
                alt="Beautiful chapel interior with comfortable seating"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-medium">
              <img
                src={floralArrangements02}
                alt="Elegant floral arrangements for ceremonies"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mt-4 mb-6">
              Meet Our Leadership
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our dedicated professional is committed to providing you with exceptional service and compassionate support.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="max-w-sm w-full">
              {team.map((member) => (
                <div key={member.name} className="bg-card rounded-lg p-8 text-center shadow-medium hover:shadow-lg transition-shadow duration-300">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-lavender to-gold/20 flex items-center justify-center mx-auto mb-8 shadow-medium">
                    <span className="font-serif text-4xl text-primary font-semibold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">{member.name}</h3>
                  <p className="text-gold text-sm font-medium tracking-wide mb-6 uppercase">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-primary-foreground mb-6">
              Let Us Help Your Family
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
              We're here to guide you through this difficult time with compassion and care.
            </p>
            <Button asChild size="xl" variant="hero">
              <Link to="/contact">
                Contact Our Team
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
