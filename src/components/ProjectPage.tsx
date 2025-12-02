import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import type { Project } from "../data/projects";

interface ProjectPageProps {
  project: Project;
  onBack: () => void;
}

const imageMap: Record<string, string> = {
  "business consulting website": "https://images.unsplash.com/photo-1740818576358-7596eb883cf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjB3ZWJzaXRlfGVufDF8fHx8MTc2MzczNTg5OXww&ixlib=rb-4.1.0&q=80&w=1080",
  "luxury luggage ecommerce": "https://images.unsplash.com/photo-1639598003170-acfd39fcd7b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsdWdnYWdlJTIwZWNvbW1lcmNlfGVufDF8fHx8MTc2MzczNTkwMHww&ixlib=rb-4.1.0&q=80&w=1080",
  "education dashboard analytics": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzYzNzM1OTAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "modern business homepage": "https://images.unsplash.com/photo-1588601515608-6a6814976b50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMGhvbWVwYWdlfGVufDF8fHx8MTc2MzczNTkwMHww&ixlib=rb-4.1.0&q=80&w=1080",
  "services dashboard professional": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2aWNlcyUyMGRhc2hib2FyZCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjM3MzU5MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "case study portfolio layout": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXNlJTIwc3R1ZHklMjBwb3J0Zm9saW8lMjBsYXlvdXR8ZW58MXx8fHwxNzYzNzM1OTAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "contact form modern design": "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwZm9ybSUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NjM3MzU5MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "about team professional": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYm91dCUyMHRlYW0lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYzNzM1OTAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "blog articles design": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwYXJ0aWNsZXMlMjBkZXNpZ258ZW58MXx8fHwxNzYzNzM1OTA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "luxury ecommerce homepage": "https://images.unsplash.com/photo-1755514838747-adfd34197d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlY29tbWVyY2UlMjBob21lcGFnZXxlbnwxfHx8fDE3NjM3MzU5MDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "product grid ecommerce": "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZ3JpZCUyMGVjb21tZXJjZXxlbnwxfHx8fDE3NjM3MzU5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "product detail luxury": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV0YWlsJTIwbHV4dXJ5fGVufDF8fHx8MTc2MzczNTkwNXww&ixlib=rb-4.1.0&q=80&w=1080",
  "shopping cart checkout": "https://images.unsplash.com/photo-1557821552-17105176677c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMGNhcnQlMjBjaGVja291dHxlbnwxfHx8fDE3NjM3MzU5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "checkout form modern": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVja291dCUyMGZvcm0lMjBtb2Rlcm58ZW58MXx8fHwxNzYzNzM1OTA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "mobile shopping app": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBzaG9wcGluZyUyMGFwcHxlbnwxfHx8fDE3NjM3MzU5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "student dashboard analytics": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2MzczNTkwMXww&ixlib=rb-4.1.0&q=80&w=1080",
  "student profile data": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwcHJvZmlsZSUyMGRhdGF8ZW58MXx8fHwxNzYzNzM1OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "campaign management interface": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wYWlnbiUyMG1hbmFnZW1lbnQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYzNzM1OTA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "analytics report education": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjByZXBvcnQlMjBlZHVjYXRpb258ZW58MXx8fHwxNzYzNzM1OTA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "data visualization dashboard": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjM3MzU5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "communication tools education": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pY2F0aW9uJTIwdG9vbHMlMjBlZHVjYXRpb258ZW58MXx8fHwxNzYzNzM1OTA5fDA&ixlib=rb-4.1.0&q=80&w=1080"
};

export function ProjectPage({ project, onBack }: ProjectPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-neutral-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Button>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[60vh] bg-neutral-100">
        <ImageWithFallback
          src={imageMap[project.thumbnail]}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl md:text-6xl mb-4">{project.title}</h1>
            <p className="text-xl opacity-90">{project.client}</p>
          </div>
        </div>
      </div>

      {/* Project Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Project Summary */}
        <section className="mb-16">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-sm uppercase tracking-wide text-neutral-500 mb-2">Role</h3>
              <p>{project.role}</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wide text-neutral-500 mb-2">Duration</h3>
              <p>{project.duration}</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wide text-neutral-500 mb-2">Client</h3>
              <p>{project.client}</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl mb-4">Project Overview</h2>
            <p className="text-lg text-neutral-700 leading-relaxed">{project.overview}</p>
          </div>
        </section>

        <Separator className="my-16" />

        {/* Problem Statement */}
        <section className="mb-16">
          <h2 className="text-3xl mb-6">The Problem</h2>
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r">
            <p className="text-lg text-neutral-800 leading-relaxed">{project.problem}</p>
          </div>
        </section>

        {/* Solution */}
        <section className="mb-16">
          <h2 className="text-3xl mb-6">The Solution</h2>
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r mb-8">
            <p className="text-lg text-neutral-800 leading-relaxed">{project.solution}</p>
          </div>

          <h3 className="text-2xl mb-4">Key Features</h3>
          <div className="space-y-4">
            {project.keyFeatures.map((feature, index) => {
              const [title, description] = feature.split(' - ');
              return (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="mb-1">{title}</h4>
                    {description && <p className="text-neutral-600">{description}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <Separator className="my-16" />

        {/* Design Process */}
        <section className="mb-16">
          <h2 className="text-3xl mb-8">Design Process</h2>
          <p className="text-lg text-neutral-600 mb-12">
            Following the five stages of design thinking, here's how I approached this project:
          </p>

          {/* Empathize */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">01</Badge>
              <h3 className="text-2xl">Empathize</h3>
            </div>
            <p className="text-neutral-600 mb-4">Research & Discovery</p>
            
            <div className="bg-neutral-50 p-6 rounded-lg space-y-6">
              <div>
                <h4 className="mb-3 text-neutral-700">Activities</h4>
                <ul className="space-y-2">
                  {project.designProcess.empathize.activities.map((activity, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-purple-500">•</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-neutral-700">Deliverables</h4>
                <ul className="space-y-2">
                  {project.designProcess.empathize.deliverables.map((deliverable, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-purple-500">✓</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Define */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">02</Badge>
              <h3 className="text-2xl">Define</h3>
            </div>
            <p className="text-neutral-600 mb-4">Problem Statement Refinement</p>
            
            <div className="bg-neutral-50 p-6 rounded-lg space-y-6">
              <div>
                <h4 className="mb-3 text-neutral-700">Activities</h4>
                <ul className="space-y-2">
                  {project.designProcess.define.activities.map((activity, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-blue-500">•</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-neutral-700">Deliverables</h4>
                <ul className="space-y-2">
                  {project.designProcess.define.deliverables.map((deliverable, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-blue-500">✓</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Ideate */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">03</Badge>
              <h3 className="text-2xl">Ideate</h3>
            </div>
            <p className="text-neutral-600 mb-4">Information Architecture & Concept</p>
            
            <div className="bg-neutral-50 p-6 rounded-lg space-y-6">
              <div>
                <h4 className="mb-3 text-neutral-700">Activities</h4>
                <ul className="space-y-2">
                  {project.designProcess.ideate.activities.map((activity, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-green-500">•</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-neutral-700">Deliverables</h4>
                <ul className="space-y-2">
                  {project.designProcess.ideate.deliverables.map((deliverable, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-green-500">✓</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Prototype */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">04</Badge>
              <h3 className="text-2xl">Prototype</h3>
            </div>
            <p className="text-neutral-600 mb-4">Wireframing & Testing</p>
            
            <div className="bg-neutral-50 p-6 rounded-lg space-y-6">
              <div>
                <h4 className="mb-3 text-neutral-700">Activities</h4>
                <ul className="space-y-2">
                  {project.designProcess.prototype.activities.map((activity, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-orange-500">•</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-neutral-700">Deliverables</h4>
                <ul className="space-y-2">
                  {project.designProcess.prototype.deliverables.map((deliverable, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-orange-500">✓</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Test */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-red-100 text-red-700 hover:bg-red-100">05</Badge>
              <h3 className="text-2xl">Test</h3>
            </div>
            <p className="text-neutral-600 mb-4">Visual Design & Validation</p>
            
            <div className="bg-neutral-50 p-6 rounded-lg space-y-6">
              <div>
                <h4 className="mb-3 text-neutral-700">Activities</h4>
                <ul className="space-y-2">
                  {project.designProcess.test.activities.map((activity, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-red-500">•</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-neutral-700">Deliverables</h4>
                <ul className="space-y-2">
                  {project.designProcess.test.deliverables.map((deliverable, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-600">
                      <span className="text-red-500">✓</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-16" />

        {/* Visual Assets */}
        <section className="mb-16">
          <h2 className="text-3xl mb-8">Key Project Screens</h2>
          <div className="space-y-12">
            {project.visualAssets.map((asset, index) => (
              <div key={index} className="space-y-4">
                <div className="aspect-video bg-neutral-100 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={imageMap[asset.image]}
                    alt={asset.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-neutral-600 text-center">{asset.caption}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final Links */}
        <section className="mb-16">
          <div className="bg-neutral-900 text-white rounded-lg p-8">
            <h2 className="text-3xl mb-6">View the Project</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-white text-neutral-900 hover:bg-neutral-100"
                onClick={() => window.open(project.figmaUrl, '_blank')}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View Figma Design
              </Button>
              {project.liveUrl && (
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-neutral-900"
                  onClick={() => window.open(project.liveUrl, '_blank')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Visit Live Site
                </Button>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
