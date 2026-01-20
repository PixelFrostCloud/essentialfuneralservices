import { useState } from "react";
import africanCeremony from "@/assets/african-ceremony.jpg";
import africanSunset from "@/assets/african-sunset.jpg";
import africanLandscape from "@/assets/african-landscape.jpg";
import africanFlowers from "@/assets/african-flowers.jpg";
import africanNature from "@/assets/african-nature.jpg";
import heroImage from "@/assets/hero-chapel.jpg";
import chapelInterior01 from "@/assets/chapel-interior-01.jpeg";
import chapelInterior02 from "@/assets/chapel-interior-02.jpeg";
import floralArrangements01 from "@/assets/floral-arrangements-01.jpeg";
import floralArrangements02 from "@/assets/floral-arrangements-02.jpeg";
import serviceHall01 from "@/assets/service-hall-01.jpeg";
import serviceHall02 from "@/assets/service-hall-02.jpeg";
import memorialSetup01 from "@/assets/memorial-setup-01.jpeg";
import memorialSetup02 from "@/assets/memorial-setup-02.jpeg";
import chapelSeating from "@/assets/chapel-seating.jpeg";
import floralEntrance from "@/assets/floral-entrance.jpeg";
import memorialGardenSetup from "@/assets/memorial-garden-setup.jpeg";
import chapelExterior from "@/assets/chapel-exterior.jpeg";
import gatheringSpace from "@/assets/gathering-space.jpeg";
import lightingSetup from "@/assets/lighting-setup.jpeg";
import receptionArea from "@/assets/reception-area.jpeg";
import servicePreparation from "@/assets/service-preparation.jpeg";

const galleryImages = [
  {
    src: chapelInterior01,
    alt: "Beautiful chapel interior",
    category: "Chapel",
  },
  {
    src: chapelInterior02,
    alt: "Chapel interior with seating",
    category: "Chapel",
  },
  {
    src: floralArrangements01,
    alt: "Elegant floral arrangements",
    category: "Flowers",
  },
  {
    src: floralArrangements02,
    alt: "Premium floral decorations",
    category: "Flowers",
  },
  {
    src: serviceHall01,
    alt: "Spacious service hall",
    category: "Facilities",
  },
  {
    src: serviceHall02,
    alt: "Service hall prepared for gathering",
    category: "Facilities",
  },
  {
    src: memorialSetup01,
    alt: "Memorial setup and arrangement",
    category: "Ceremonies",
  },
  {
    src: memorialSetup02,
    alt: "Peaceful memorial setting",
    category: "Ceremonies",
  },
  {
    src: chapelSeating,
    alt: "Comfortable chapel seating",
    category: "Chapel",
  },
  {
    src: floralEntrance,
    alt: "Welcoming floral entrance",
    category: "Flowers",
  },
  {
    src: memorialGardenSetup,
    alt: "Memorial garden arrangement",
    category: "Nature",
  },
  {
    src: chapelExterior,
    alt: "Chapel exterior view",
    category: "Chapel",
  },
  {
    src: gatheringSpace,
    alt: "Family gathering space",
    category: "Facilities",
  },
  {
    src: lightingSetup,
    alt: "Ambient lighting arrangement",
    category: "Facilities",
  },
  {
    src: receptionArea,
    alt: "Reception and greeting area",
    category: "Facilities",
  },
  {
    src: servicePreparation,
    alt: "Service area preparation",
    category: "Ceremonies",
  },
  {
    src: africanCeremony,
    alt: "Traditional African ceremony",
    category: "Ceremonies",
  },
  {
    src: africanSunset,
    alt: "Beautiful African sunset",
    category: "Nature",
  },
  {
    src: africanLandscape,
    alt: "Serene African landscape",
    category: "Nature",
  },
  {
    src: africanFlowers,
    alt: "Vibrant African flowers",
    category: "Flowers",
  },
  {
    src: africanNature,
    alt: "Peaceful African wildlife",
    category: "Nature",
  },
  {
    src: heroImage,
    alt: "Our memorial chapel",
    category: "Chapel",
  },
];

const categories = ["All", "Chapel", "Ceremonies", "Flowers", "Facilities", "Nature"];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-light rounded-full text-sm font-medium tracking-wide mb-6">
              Our Facilities
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-primary-foreground mb-6">
              Photo Gallery
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Take a virtual tour of our peaceful facilities, beautiful gardens, and the serene spaces where families gather to honor their loved ones.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-lavender text-foreground hover:bg-lavender/70"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer shadow-soft hover:shadow-medium transition-all duration-300"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-gold-light text-xs font-medium tracking-widest uppercase">
                      {image.category}
                    </span>
                    <p className="text-primary-foreground font-serif text-lg mt-1">
                      {image.alt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-primary/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-primary-foreground/80 hover:text-primary-foreground text-4xl font-light"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-[85vh] rounded-lg shadow-medium"
          />
        </div>
      )}
    </main>
  );
};

export default Gallery;
