import React from "react";

interface Project {
  id: number;
  image: string;
  title: string;
}

interface PortfolioProps {
  title: string;
  projects: Project[];
}

export default function Portfolio({ title, projects }: PortfolioProps) {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl lg:text-6xl font-light leading-tight text-gray-900 text-center mb-16">
          {title}
        </h2>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => {
            // Create different sized grid items for visual interest
            const isLarge =
              index === 0 || index === 3 || index === 6 || index === 7;
            const gridClass = isLarge ? "lg:col-span-2 lg:row-span-2" : "";
            const heightClass = isLarge ? "h-80 lg:h-full" : "h-40 lg:h-48";

            return (
              <div
                key={project.id}
                className={`group relative overflow-hidden rounded-lg ${gridClass}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full ${heightClass} object-cover group-hover:scale-110 transition-transform duration-500`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
                  <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm font-medium">{project.title}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
