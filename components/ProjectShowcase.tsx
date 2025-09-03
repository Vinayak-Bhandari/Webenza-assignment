import React from "react";

interface ShowcaseProject {
  id: string;
  title: string;
  description: string;
  image: string;
  brand?: string;
  brands?: string[];
}

interface ProjectShowcaseProps {
  projects: ShowcaseProject[];
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  return (
    <section className="bg-white py-20">
      {projects.map((project, index) => (
        <div key={project.id} className="mb-20 last:mb-0">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Content */}
              <div
                className={`space-y-6 ${
                  project.id === "retail" ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <h3 className="text-3xl lg:text-6xl font-light text-gray-900">
                  {project.title}
                </h3>
                <p className="text-gray-600 lg:text-2xl leading-relaxed">
                  {project.description}
                </p>

                {/* Brand logos */}
                {project.brand && (
                  <div className="flex items-center justify-center space-y-4">
                    {/* <span className="text-2xl font-bold text-gray-900">
                      {project.brand}
                    </span> */}
                    <img
                      src="https://www.pngmart.com/files/23/Marriott-Logo-PNG-Image.png"
                      alt={`${project.brand} logo`}
                      className="w-[150px] h-20"
                    />
                  </div>
                )}

                {project.brands && (
                  <div className="grid grid-cols-3 gap-6 pt-6">
                    {project.brands.map((brand, brandIndex) => (
                      <div
                        key={brandIndex}
                        className="flex items-center justify-center"
                      >
                        <img
                          src={brand}
                          alt={`${project.brand} logo`}
                          className="w-[150px] h-20"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Image */}
              <div
                className={`${
                  project.id === "retail" ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
