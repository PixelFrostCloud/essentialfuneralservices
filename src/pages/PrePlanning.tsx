import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Check, Shield, Heart, Clock, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { sendEmail } from "@/lib/sendEmail";
import servicePreparation from "@/assets/service-preparation.jpeg";

const prePlanningSchema = z.object({
  firstName: z.string().trim().min(2, "First name must be at least 2 characters").max(50, "First name must be less than 50 characters"),
  lastName: z.string().trim().min(2, "Last name must be at least 2 characters").max(50, "Last name must be less than 50 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().max(20, "Phone number is too long").optional().or(z.literal("")),
  message: z.string().trim().max(2000, "Message must be less than 2000 characters").optional().or(z.literal("")),
});

type PrePlanningFormData = z.infer<typeof prePlanningSchema>;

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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PrePlanningFormData>({
    resolver: zodResolver(prePlanningSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: PrePlanningFormData) => {
    setIsSubmitting(true);
    
    try {
      const result = await sendEmail({
        type: 'preplanning',
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone || '',
        subject: 'Pre-Planning Inquiry',
        message: data.message || '',
      });

      if (!result.success) throw new Error('Failed to send email');

      toast({
        title: "Request Submitted",
        description: "Thank you for your interest! We'll contact you shortly to schedule your consultation.",
      });
      
      form.reset();
    } catch (error: any) {
      console.error("Error sending request:", error);
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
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
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your first name" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your last name" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="Enter your email" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="Enter your phone number" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us a bit about what you're looking for..."
                              rows={4}
                              disabled={isSubmitting}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Request Consultation"
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrePlanning;
