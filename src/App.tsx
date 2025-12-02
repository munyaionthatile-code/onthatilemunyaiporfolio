import { useState, useEffect } from "react";
import { Landing } from "./components/Landing";
import { ProjectPage } from "./components/ProjectPage";
import { projects } from "./data/projects";

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'project'>('landing');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedProject = selectedProjectId 
    ? projects.find(p => p.id === selectedProjectId) 
    : null;

  const handleProjectClick = (id: string) => {
    setSelectedProjectId(id);
    setCurrentView('project');
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentView('landing');
    setSelectedProjectId(null);
    window.scrollTo(0, 0);
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state?.view === 'project' && event.state?.projectId) {
        setCurrentView('project');
        setSelectedProjectId(event.state.projectId);
      } else {
        setCurrentView('landing');
        setSelectedProjectId(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update URL when view changes
  useEffect(() => {
    if (currentView === 'project' && selectedProjectId) {
      window.history.pushState(
        { view: 'project', projectId: selectedProjectId },
        '',
        `#project/${selectedProjectId}`
      );
    } else if (currentView === 'landing') {
      window.history.pushState({ view: 'landing' }, '', '#');
    }
  }, [currentView, selectedProjectId]);

  if (currentView === 'project' && selectedProject) {
    return <ProjectPage project={selectedProject} onBack={handleBack} />;
  }

  return <Landing projects={projects} onProjectClick={handleProjectClick} />;
}
