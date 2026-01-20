import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Church, 
  Flower2, 
  Heart, 
  Users, 
  Car, 
  ClipboardList,
  ArrowRight,
  Check
} from "lucide-react";
import chapelInterior01 from "@/assets/chapel-interior-01.jpeg";
import floralArrangements01 from "@/assets/floral-arrangements-01.jpeg";
import memorialSetup01 from "@/assets/memorial-setup-01.jpeg";
import receptionArea from "@/assets/reception-area.jpeg";
import serviceHall01 from "@/assets/service-hall-01.jpeg";
import gatheringSpace from "@/assets/gathering-space.jpeg";

const services = [
  {
    icon: Church,
    title: "Traditional Funerals",
    description: "A complete traditional funeral service honoring your loved one's life with dignity and respect.",
    image: chapelInterior01,
    imageAlt: "Beautiful chapel interior for traditional funerals",
    features: [
      "Professional funeral direction",
      "Chapel or church service",
      "Viewing and visitation",
      "Floral arrangements",
      "Memorial programs",
      "Grief support resources",
    ],
  },
  {
    icon: Flower2,
    title: "Memorial Services",
    description: "A personalized celebration of life tailored to reflect your loved one's unique personality and legacy.",
    image: floralArrangements01,
    imageAlt: "Elegant floral arrangements for memorial services",
    features: [
      "Customized ceremony planning",
      "Photo and video tributes",
      "Music and readings",
      "Reception coordination",
      "Memorial keepsakes",
      "Virtual attendance options",
    ],
  },
  {
    icon: Heart,
    title: "Cremation Services",
    description: "Respectful cremation options with various memorialization possibilities to honor your loved one.",
    image: memorialSetup01,
    imageAlt: "Peaceful memorial setup for cremation services",
    features: [
      "Direct cremation",
      "Cremation with memorial service",
      "Urn selection",
      "Scattering services",
      "Keepsake jewelry",
      "Memorial garden placement",
    ],
  },
  {
    icon: Users,
    title: "Burial Services",
    description: "Traditional burial arrangements handled with care, supporting your family through every detail.",
    image: receptionArea,
    imageAlt: "Reception area for family gatherings",
    features: [
      "Cemetery coordination",
      "Casket selection",
      "Graveside services",
      "Vault arrangements",
      "Monument assistance",
      "Perpetual care options",
    ],
  },
  {
    icon: Car,
    title: "Transportation Services",
    description: "Dignified transportation for your loved one, whether locally or across greater distances.",
    image: serviceHall01,
    imageAlt: "Professional service hall for arrangements",
    features: [
      "Local transportation",
      "Long-distance transfers",
      "Airport coordination",
      "International repatriation",
      "Family limousine service",
      "Procession coordination",
    ],
  },
  {
    icon: ClipboardList,
    title: "Pre-Planning Services",
    description: "Plan ahead to ensure your wishes are honored and to ease the burden on your family.",
    image: gatheringSpace,
    imageAlt: "Comfortable gathering space for consultations",
    features: [
      "Personal consultation",
      "Service customization",
      "Payment options",
      "Document preparation",
      "Family communication",
      "Flexible updates",
    ],
  },
];

const Services = () => {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-light rounded-full text-sm font-medium tracking-wide mb-6">
              What We Offer
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-primary-foreground mb-6">
              Our Services
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              We provide a comprehensive range of funeral and memorial services designed to meet your family's unique needs and honor your loved one's memory.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <Card 
                key={service.title} 
                className={`overflow-hidden border-border/50 ${index % 2 === 0 ? '' : 'bg-lavender-light/30'}`}
              >
                <CardContent className="p-0">
                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="w-14 h-14 rounded-lg bg-lavender flex items-center justify-center mb-6">
                        <service.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-gold shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div>
                        <Button asChild>
                          <Link to="/contact">
                            Learn More
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                    <div className={`bg-lavender/50 flex items-center justify-center min-h-[300px] lg:min-h-full ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <img 
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
              Personalized to Your Needs
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Every family is unique, and so is every service we provide. Our team works closely with you to create a meaningful tribute that reflects your loved one's life and honors your family's traditions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/contact">
                  Schedule a Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/pre-planning">
                  Explore Pre-Planning
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
