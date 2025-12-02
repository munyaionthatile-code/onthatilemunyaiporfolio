import { Button } from "./ui/button";

export function Navigation() {
  return (
    <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-neutral-200 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-xl">Onthatile Munyai</div>
        <div className="flex items-center gap-6">
          <a href="#work" className="text-neutral-600 hover:text-neutral-900 transition-colors">
            Work
          </a>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => window.open('mailto:relomrelo@gmail.com', '_blank')}
          >
            Contact
          </Button>
        </div>
      </div>
    </nav>
  );
}