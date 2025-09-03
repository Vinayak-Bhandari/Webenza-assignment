import React from "react";

interface HeroProps {
  title: string;
  description: string;
  subtitle: string;
}

export default function Hero({ title, description, subtitle }: HeroProps) {
  return (
    <section className="relative bg-white py-20 px-6">
      {/* Geometric background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-gray-200 transform rotate-12"></div>
        <div className="absolute top-20 right-20 w-24 h-24 border-2 border-gray-200 transform -rotate-12"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border-2 border-gray-200"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid items-start">
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-6xl font-light leading-tight text-gray-900">
              {title}
            </h1>
            <p className="text-lg lg:text-3xl text-yellow-600 leading-relaxed">
              {description}
            </p>
          </div>
          <div className="lg:mt-12">
            <p className="text-base lg:text-3xl text-yellow-600 leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
