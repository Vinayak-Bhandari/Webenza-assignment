import React from "react";
import { Play } from "lucide-react";

interface Stat {
  number: string;
  label: string;
  description?: string;
}

interface StatisticsProps {
  title: string;
  subtitle: string;
  stats: Stat[];
}

export default function Statistics({
  title,
  subtitle,
  stats,
}: StatisticsProps) {
  return (
    <section className="relative bg-gray-900 py-20 px-6">
      {/* Background architectural image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg"
          alt="Architecture background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gray-900/80"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Video play button */}
          <div className="flex justify-center lg:justify-start">
            <button className="group relative">
              <div className="w-32 h-32 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-white/50 transition-colors">
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </button>
          </div>

          {/* Right side - Title and stats */}
          <div className="text-white space-y-12">
            <div>
              <h2 className="text-3xl lg:text-5xl font-light mb-2">{title}</h2>
              <h3 className="text-3xl lg:text-5xl font-light">{subtitle}</h3>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-3xl lg:text-5xl font-light">
                    {stat.number}
                  </div>
                  <div className="text-2xl uppercase tracking-wider font-medium">
                    {stat.label}
                  </div>
                  {stat.description && (
                    <div className="text-2xl text-gray-400">
                      {stat.description}
                    </div>
                  )}
                  {index < stats.length - 1 && index % 2 === 1 && (
                    <div className="col-span-2 border-b border-white/20 mt-6"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
