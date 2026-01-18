import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Shield, Heart, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const benefits = [
  {
    icon: Shield,
    title: "Protect Your Family",
    description: "Spare your loved ones from making difficult decisions during an emotional time.",
  },
  {
    icon: Heart,
    title: "Personalize Your Service",
    description: "Ensure your final wishes are honored exactly as you envision them.",
  },
  {
    icon: Clock,
    title: "Lock in Today's Prices",
    description: "Protect against rising costs with today's rates for future services.",
  },
];

const PrePlanning = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    preferredContact: "email",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const mailtoLink = `mailto:cloud.pixelfrost@gmail.com?subject=${encodeURIComponent("Pre-Planning Inquiry")}&body=${encodeURIComponent(
      `Name: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPreferred Contact: ${formData.preferredContact}\n\nMessage:\n${formData.message}`
    )}`;
    
    window.open(mailtoLink, '_blank');
    
    toast({
      title: "Inquiry Prepared",
      description: "Your email client has been opened with the inquiry. Please send to complete.",
    });
    
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      preferredContact: "email",
      message: "",
    });
  };

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-light rounded-full text-sm font-medium tracking-wide mb-6">
              Plan Ahead
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-primary-foreground mb-6">
              Pre-Planning Services
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Take the first step in ensuring your final wishes are honored while giving your family the gift of peace of mind.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Why Pre-Plan?</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mt-4 mb-6">
              The Benefits of Planning Ahead
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Pre-planning your funeral is one of the most thoughtful gifts you can give your loved ones. It ensures your wishes are known and eases the burden on your family during an emotional time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="bg-card border-border/50 hover:shadow-medium transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-lavender flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* What's Included */}
          <div className="bg-lavender-light/50 rounded-lg p-8 lg:p-12 mb-16">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6 text-center">
              What Pre-Planning Includes
            </h3>
            <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {[
                "Personal consultation with our pre-planning specialist",
                "Documentation of your service preferences",
                "Selection of casket, urn, or burial options",
                "Flexible payment plans available",
                "Transfer of arrangements if you relocate",
                "Guaranteed services at today's prices",
                "Updates and modifications as needed",
                "Peace of mind for you and your family",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-gold font-medium text-sm tracking-widest uppercase">Get Started</span>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mt-4 mb-6">
                Request a Consultation
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Fill out the form below and one of our pre-planning specialists will contact you to schedule a complimentary consultation.
              </p>
            </div>

            <Card className="bg-card border-border/50">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">First Name</label>
                      <Input
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Last Name</label>
                      <Input
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Phone</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message (Optional)</label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us a bit about what you're looking for..."
                      rows={4}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    Request Consultation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrePlanning;
