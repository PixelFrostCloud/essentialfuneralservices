import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Amelia Kiprotich",
    relation: "Daughter",
    quote: "The team at Essential Funeral Services helped us through the most difficult time in our lives with such compassion and professionalism. They truly honored my father's memory.",
    rating: 5,
  },
  {
    name: "Okello David",
    relation: "Son",
    quote: "From the first phone call to the final service, every detail was handled with care. They made a painful process as bearable as possible.",
    rating: 5,
  },
  {
    name: "Namugwanya Grace",
    relation: "Wife",
    quote: "The memorial service they arranged for my husband was beautiful beyond words. Thank you for helping us say goodbye with such grace.",
    rating: 5,
  },
  {
    name: "Kimani Joseph",
    relation: "Brother",
    quote: "During our most vulnerable moment, their team showed incredible empathy and guidance. Every detail was handled with the utmost respect.",
    rating: 5,
  },
  {
    name: "Fatima Nakajja",
    relation: "Daughter",
    quote: "The personalized service they provided made my mother's farewell truly special. We couldn't have asked for a more caring team.",
    rating: 5,
  },
];

const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const navigate = (newDirection: number) => {
    setDirection(newDirection);
    if (newDirection === 1) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    } else {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden px-4">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
          >
            <Card className="bg-card border-border/50 shadow-medium">
              <CardContent className="p-8 md:p-12 text-center">
                <Quote className="w-12 h-12 text-gold/30 mx-auto mb-6" />
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 italic">
                  "{currentTestimonial.quote}"
                </p>
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <div className="border-t border-border pt-6">
                  <p className="font-serif text-xl font-semibold text-foreground">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-muted-foreground">{currentTestimonial.relation}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate(-1)}
          className="rounded-full"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        {/* Dots Indicator */}
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-primary w-8"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate(1)}
          className="rounded-full"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default TestimonialsCarousel;
