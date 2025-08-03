import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

interface ExperienceGalleryProps {
  experiences?: ExperienceItem[];
}

const ExperienceGallery: React.FC<ExperienceGalleryProps> = ({
  experiences = defaultExperiences,
}) => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4">
            Spiritual Journeys Await
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover transformative experiences that connect your soul to the
            sacred energy of Bali.
          </p>
        </motion.div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {experiences.map((experience) => (
              <CarouselItem
                key={experience.id}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-2">
                  <Card className="overflow-hidden border-none shadow-md">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={experience.imageUrl}
                        alt={experience.title}
                        className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-6 bg-white">
                      <h3 className="text-xl font-medium text-gray-800 mb-2">
                        {experience.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {experience.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:flex justify-center mt-8 gap-4">
            <CarouselPrevious className="relative inset-0 translate-y-0 left-0 h-10 w-10 rounded-full border border-gray-200 bg-white hover:bg-gray-50" />
            <CarouselNext className="relative inset-0 translate-y-0 right-0 h-10 w-10 rounded-full border border-gray-200 bg-white hover:bg-gray-50" />
          </div>
        </Carousel>

        <div className="flex justify-center mt-10">
          <Button
            variant="outline"
            className="border-amber-700 text-amber-700 hover:bg-amber-50 font-medium"
          >
            Explore All Experiences
          </Button>
        </div>
      </div>
    </section>
  );
};

const defaultExperiences: ExperienceItem[] = [
  {
    id: "1",
    title: "Sacred Water Temple Cleansing",
    description:
      "Purify your spirit in the ancient waters of Tirta Empul, where locals have sought spiritual cleansing for centuries.",
    imageUrl:
      "https://images.unsplash.com/photo-1604841956658-6e7b6c1d5789?w=800&q=80",
  },
  {
    id: "2",
    title: "Sunrise Yoga at Mount Batur",
    description:
      "Connect with your inner self as the first light of day illuminates the volcanic landscape around you.",
    imageUrl:
      "https://images.unsplash.com/photo-1592364395653-83e648b20cc2?w=800&q=80",
  },
  {
    id: "3",
    title: "Traditional Balinese Healing",
    description:
      "Experience the ancient wisdom of Balinese healers who channel energy to restore balance to your mind and body.",
    imageUrl:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
  },
  {
    id: "4",
    title: "Silent Retreat in Ubud",
    description:
      "Discover the power of silence in a guided retreat surrounded by the lush rice terraces of Ubud.",
    imageUrl:
      "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?w=800&q=80",
  },
  {
    id: "5",
    title: "Full Moon Ceremony",
    description:
      "Participate in a traditional Balinese full moon ceremony, connecting with ancient rituals under the night sky.",
    imageUrl:
      "https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=800&q=80",
  },
  {
    id: "6",
    title: "Ocean Meditation",
    description:
      "Let the rhythmic sounds of the waves guide your meditation on Bali's pristine southern beaches.",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  },
];

export default ExperienceGallery;
