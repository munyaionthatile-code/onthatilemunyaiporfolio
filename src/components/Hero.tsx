import { Button } from "./ui/button";
import { ArrowRight, Download } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onViewProjects: () => void;
}

export function Hero({ onViewProjects }: HeroProps) {
  return (
    <section className="min-h-[90vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="flex justify-center mb-6">
          <div className="relative w-40 h-40 rounded-full overflow-hidden ring-4 ring-neutral-200 shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1675277714353-376f525d935a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHBsYWNlaG9sZGVyfGVufDF8fHx8MTc2NDY4OTU4Nnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Onthatile Munyai - Product Designer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="space-y-4">
          <div className="inline-block px-4 py-2 bg-white rounded-full text-neutral-700 mb-4 shadow-sm">
            Product Designer | UX/UI Specialist
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tight">
            Hi, I'm Onthatile Munyai
          </h1>
          <p className="text-xl md:text-2xl text-neutral-600 max-w-2xl mx-auto">
            I design user-centered solutions that balance business goals with human needs, 
            backed by research and validated through testing.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button 
            size="lg" 
            className="group"
            onClick={onViewProjects}
          >
            View My Work
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => window.open('mailto:relomrelo@gmail.com', '_blank')}
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
}