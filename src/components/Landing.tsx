import { Hero } from "./Hero";
import { FeaturedWork } from "./FeaturedWork";
import { Footer } from "./Footer";
import { Navigation } from "./Navigation";
import type { Project } from "../data/projects";

interface LandingProps {
  projects: Project[];
  onProjectClick: (id: string) => void;
}

export function Landing({ projects, onProjectClick }: LandingProps) {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero onViewProjects={scrollToWork} />
      <FeaturedWork projects={projects} onProjectClick={onProjectClick} />
      <Footer />
    </div>
  );
}
