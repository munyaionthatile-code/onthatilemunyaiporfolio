import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Project {
  id: string;
  title: string;
  client: string;
  summary: string;
  thumbnail: string;
}

interface FeaturedWorkProps {
  projects: Project[];
  onProjectClick: (id: string) => void;
}

export function FeaturedWork({ projects, onProjectClick }: FeaturedWorkProps) {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="work" className="py-20 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Featured Work</h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            A selection of projects that showcase my approach to solving complex design challenges
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              onClick={() => onProjectClick(project.id)}
            >
              <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-neutral-500 mb-2">{project.client}</div>
                <h3 className="text-2xl mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-600 mb-4">{project.summary}</p>
                <div className="flex items-center text-blue-600 group-hover:gap-2 transition-all">
                  View Case Study
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
