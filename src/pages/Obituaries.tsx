import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Calendar, Heart, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import memorialGardenSetup from "@/assets/memorial-garden-setup.jpeg";

const condolenceSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message must be less than 1000 characters"),
});

type CondolenceFormData = z.infer<typeof condolenceSchema>;

const obituaries = [
  {
    id: 1,
    name: "Robert James Thompson",
    birthDate: "March 15, 1945",
    deathDate: "December 10, 2024",
    tribute: "A beloved husband, father, and grandfather, Robert lived a life full of love and laughter. His dedication to family and community touched countless lives. He will be remembered for his warm smile, generous spirit, and the wisdom he shared with all who knew him.",
  },
  {
    id: 2,
    name: "Eleanor Marie Wilson",
    birthDate: "July 22, 1938",
    deathDate: "December 5, 2024",
    tribute: "Eleanor was a pillar of strength and grace. A devoted mother of four and grandmother of nine, she filled her home with love and her famous apple pie. Her kindness and warmth will live on in the hearts of all who had the privilege of knowing her.",
  },
  {
    id: 3,
    name: "William Henry Martinez",
    birthDate: "November 3, 1952",
    deathDate: "November 28, 2024",
    tribute: "William was a man of integrity and honor. A veteran who served his country with pride, he continued to serve his community throughout his life. His legacy of service and dedication will inspire generations to come.",
  },
];

const Obituaries = () => {
  const [selectedObituary, setSelectedObituary] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CondolenceFormData>({
    resolver: zodResolver(condolenceSchema),
    defaultValues: {
      name: "",
      message: "",
    },
  });

  const handleCondolenceSubmit = async (data: CondolenceFormData, obituaryName: string) => {
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke('send-email', {
        body: {
          type: 'condolence',
          name: data.name,
          email: '',
          message: data.message,
          obituaryName: obituaryName,
        },
      });

      if (error) throw error;

      toast({
        title: "Condolence Sent",
        description: "Thank you for sharing your message of comfort.",
      });
      
      form.reset();
      setSelectedObituary(null);
    } catch (error: any) {
      console.error("Error sending condolence:", error);
      toast({
        title: "Error",
        description: "Failed to send condolence. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleObituaryToggle = (id: number) => {
    if (selectedObituary === id) {
      setSelectedObituary(null);
    } else {
      setSelectedObituary(id);
      form.reset();
    }
  };

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-light rounded-full text-sm font-medium tracking-wide mb-6">
              In Loving Memory
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-primary-foreground mb-6">
              Obituaries & Memorials
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Honoring the lives of those we've been privileged to serve. Share your condolences and celebrate their memory.
            </p>
          </div>
        </div>
      </section>

      {/* Obituaries List */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-8 max-w-4xl mx-auto">
            {obituaries.map((obituary) => (
              <Card 
                key={obituary.id} 
                className="bg-card border-border/50 overflow-hidden hover:shadow-medium transition-shadow"
              >
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Photo Placeholder */}
                    <div className="shrink-0">
                      <div className="w-32 h-32 rounded-full bg-lavender flex items-center justify-center mx-auto md:mx-0">
                        <span className="font-serif text-4xl text-primary font-semibold">
                          {obituary.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">
                          {obituary.name}
                        </h2>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{obituary.birthDate} – {obituary.deathDate}</span>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed">
                        {obituary.tribute}
                      </p>

                      <Button
                        variant="outline"
                        onClick={() => handleObituaryToggle(obituary.id)}
                      >
                        <Heart className="w-4 h-4" />
                        {selectedObituary === obituary.id ? "Hide Condolence Form" : "Leave a Condolence"}
                      </Button>

                      {/* Condolence Form */}
                      {selectedObituary === obituary.id && (
                        <div className="pt-6 border-t border-border mt-6 animate-fade-in">
                          <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                            Share Your Condolences
                          </h3>
                          <Form {...form}>
                            <form onSubmit={form.handleSubmit((data) => handleCondolenceSubmit(data, obituary.name))} className="space-y-4">
                              <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Your Name *</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Enter your name" disabled={isSubmitting} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Your Message *</FormLabel>
                                    <FormControl>
                                      <Textarea
                                        placeholder="Share a memory or message of comfort..."
                                        rows={4}
                                        disabled={isSubmitting}
                                        {...field}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? (
                                  <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Sending...
                                  </>
                                ) : (
                                  "Submit Condolence"
                                )}
                              </Button>
                            </form>
                          </Form>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View More */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Looking for someone specific?</p>
            <Button asChild variant="outline">
              <Link to="/contact">
                Contact Us for Assistance
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Obituaries;
