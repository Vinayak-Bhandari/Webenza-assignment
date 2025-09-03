"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

interface Event {
  title: string;
  description: string;
  images: string[];
}

interface EventsCarouselProps {
  title: string;
  currentEvent: Event;
}

export default function EventsCarousel({
  title,
  currentEvent,
}: EventsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollPrev = () => {
    if (emblaApi) {
      emblaApi.scrollPrev();
      setCurrentIndex(Math.max(0, currentIndex - 1));
    }
  };

  const scrollNext = () => {
    if (emblaApi) {
      emblaApi.scrollNext();
      setCurrentIndex(
        Math.min(currentEvent.images.length - 1, currentIndex + 1)
      );
    }
  };

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-16">
          What's <span className="text-yellow-600">happening</span> at Bagmane
          <hr className="mt-5 w-1/2 border-gray-500" />
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - Content */}
          <div className="space-y-8">
            <h3 className="text-3xl lg:text-6xl font-light text-gray-900 leading-tight">
              {currentEvent.title}
              <hr className="mt-5 border-gray-500" />
            </h3>
            <p className="text-gray-600 lg:text-2xl leading-relaxed">
              {currentEvent.description}
            </p>

            {/* Navigation */}
            <div className="flex items-center space-x-4">
              <button
                onClick={scrollPrev}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <span className="text-gray-600">
                {currentIndex + 1} / {currentEvent.images.length}
              </span>
              <button
                onClick={scrollNext}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                disabled={currentIndex === currentEvent.images.length - 1}
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Right side - Carousel */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg" ref={emblaRef}>
              <div className="flex">
                {currentEvent.images.map((image, index) => (
                  <div key={index} className="flex-none w-full">
                    <img
                      src={image}
                      alt={`${currentEvent.title} ${index + 1}`}
                      className="w-full h-80 object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
