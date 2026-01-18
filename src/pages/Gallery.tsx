import { useState } from "react";
import africanCeremony from "@/assets/african-ceremony.jpg";
import africanSunset from "@/assets/african-sunset.jpg";
import africanLandscape from "@/assets/african-landscape.jpg";
import africanFlowers from "@/assets/african-flowers.jpg";
import africanNature from "@/assets/african-nature.jpg";
import heroImage from "@/assets/hero-chapel.jpg";

const galleryImages = [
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

const categories = ["All", "Ceremonies", "Nature", "Flowers", "Chapel"];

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
