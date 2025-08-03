import React from "react";
import { Button } from "./ui/button";

interface HeroSectionProps {
  tagline?: string;
  ctaText?: string;
  backgroundImage?: string;
  onCtaClick?: () => void;
}

const HeroSection = ({
  tagline = "When Bali calls, the soul answers",
  ctaText = "Begin Your Journey",
  backgroundImage = "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=1200&q=80",
  onCtaClick = () => console.log("CTA clicked"),
}: HeroSectionProps) => {
  return (
    <div className="relative h-screen w-full bg-background overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/30" /> {/* Dark overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 md:px-8 lg:px-16">
        <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-white mb-8 tracking-wide">
          {tagline}
        </h1>

        <Button
          variant="outline"
          className="mt-8 border-white text-white hover:bg-white/20 transition-all duration-300"
          onClick={onCtaClick}
        >
          {ctaText}
        </Button>
      </div>

      {/* Subtle scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/70 flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/70 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
