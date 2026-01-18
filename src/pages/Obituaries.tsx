import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Heart, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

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
  const [condolence, setCondolence] = useState({ name: "", message: "" });

  const handleCondolenceSubmit = (e: React.FormEvent, obituaryName: string) => {
    e.preventDefault();
    
    // Create mailto link with condolence
    const mailtoLink = `mailto:cloud.pixelfrost@gmail.com?subject=${encodeURIComponent(`Condolence for ${obituaryName}`)}&body=${encodeURIComponent(
      `From: ${condolence.name}\n\nCondolence Message:\n${condolence.message}`
    )}`;
    
    window.open(mailtoLink, '_blank');
    
    toast({
      title: "Condolence Prepared",
      description: "Your email client has been opened with your message. Please send to complete.",
    });
    setCondolence({ name: "", message: "" });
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
                        onClick={() => setSelectedObituary(selectedObituary === obituary.id ? null : obituary.id)}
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
                          <form onSubmit={(e) => handleCondolenceSubmit(e, obituary.name)} className="space-y-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-foreground">Your Name</label>
                              <Input
                                value={condolence.name}
                                onChange={(e) => setCondolence({ ...condolence, name: e.target.value })}
                                placeholder="Enter your name"
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-foreground">Your Message</label>
                              <Textarea
                                value={condolence.message}
                                onChange={(e) => setCondolence({ ...condolence, message: e.target.value })}
                                placeholder="Share a memory or message of comfort..."
                                rows={4}
                                required
                              />
                            </div>
                            <Button type="submit">
                              Submit Condolence
                            </Button>
                          </form>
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
