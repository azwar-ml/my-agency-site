'use client';

import { useState } from 'react';
import FadeIn from '@/components/FadeIn';
import ProjectModal from '@/components/ProjectModal';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  isVisible: boolean;
  link?: string | null;
  color: string;
}

interface ProjectsDisplayProps {
  projects: Project[];
}

export default function ProjectsDisplay({ projects }: ProjectsDisplayProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      {/* Projects Section */}
      <section id="projects" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Featured Projects</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects && projects.length > 0 ? (
              projects.map((project, idx) => (
                <FadeIn key={project.id} delay={idx * 0.1}>
                  <div 
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="overflow-hidden h-56 w-full relative">
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.color || 'from-blue-500 to-purple-600'} group-hover:scale-110 transition-transform duration-700`} />
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-700 text-xs font-medium rounded-full border border-gray-100">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{project.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 group-hover:gap-2 transition-all"
                      >
                        View Case Study →
                      </button>
                    </div>
                  </div>
                </FadeIn>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <p className="text-gray-500 text-lg">No projects available yet.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <ProjectModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />
    </>
  );
}
