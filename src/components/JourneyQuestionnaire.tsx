import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { motion } from "framer-motion";

interface JourneyQuestionnaireProps {
  onSubmit?: (formData: FormData) => void;
}

interface FormData {
  seeking: string;
  transformation: string;
  duration: string;
  interests: string;
}

const JourneyQuestionnaire = ({
  onSubmit = () => {},
}: JourneyQuestionnaireProps) => {
  const [formData, setFormData] = useState<FormData>({
    seeking: "",
    transformation: "",
    duration: "",
    interests: "",
  });

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-3xl mx-auto py-12 px-4 bg-white bg-opacity-95"
    >
      <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-serif text-amber-900">
            Your Reflective Journey
          </CardTitle>
          <CardDescription className="text-amber-700 mt-2">
            Bali calls to different souls in different ways. Share your
            intentions, and let the island guide your journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="seeking"
                className="block text-sm font-medium text-amber-800"
              >
                What are you seeking to discover in Bali?
              </label>
              <Textarea
                id="seeking"
                placeholder="Inner peace, cultural immersion, adventure..."
                className="min-h-[100px] border-amber-200 focus:border-amber-500"
                value={formData.seeking}
                onChange={(e) => handleChange("seeking", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="transformation"
                className="block text-sm font-medium text-amber-800"
              >
                How do you hope Bali will transform you?
              </label>
              <Textarea
                id="transformation"
                placeholder="Share your hopes for personal growth or transformation..."
                className="min-h-[100px] border-amber-200 focus:border-amber-500"
                value={formData.transformation}
                onChange={(e) => handleChange("transformation", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="duration"
                className="block text-sm font-medium text-amber-800"
              >
                How long do you feel called to stay?
              </label>
              <Select
                value={formData.duration}
                onValueChange={(value) => handleChange("duration", value)}
              >
                <SelectTrigger className="border-amber-200 focus:border-amber-500">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">
                    A brief encounter (1-3 days)
                  </SelectItem>
                  <SelectItem value="medium">
                    A deeper connection (4-7 days)
                  </SelectItem>
                  <SelectItem value="long">
                    A spiritual journey (8-14 days)
                  </SelectItem>
                  <SelectItem value="extended">
                    A transformative stay (15+ days)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="interests"
                className="block text-sm font-medium text-amber-800"
              >
                Which aspects of Bali resonate with your spirit?
              </label>
              <Input
                id="interests"
                placeholder="Temples, ocean, yoga, cuisine, art, nature..."
                className="border-amber-200 focus:border-amber-500"
                value={formData.interests}
                onChange={(e) => handleChange("interests", e.target.value)}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center pb-6">
          <Button
            type="submit"
            onClick={handleSubmit}
            className="bg-amber-700 hover:bg-amber-800 text-amber-50 px-8 py-2 rounded-full transition-all duration-300 ease-in-out"
          >
            Submit Your Reflections
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default JourneyQuestionnaire;
