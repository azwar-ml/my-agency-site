'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import TechStack from '@/components/TechStack';
import Process from '@/components/Process';
import ContactForm from '@/components/ContactForm';
import FadeIn from '@/components/FadeIn';
import ProjectModal from '@/components/ProjectModal';
import CountUp from '@/components/CountUp';
// import WhatsAppBtn from '@/components/WhatsAppBtn';
import HeroBackground from '@/components/HeroBackground';
import { SITE_DATA } from '@/lib/data';
import ServiceCard from '@/components/ServiceCard';




export default function Home() {
  const [selectedProject, setSelectedProject] = useState<unknown>(null);

  return (
    <main className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <Navbar />

   {/* HERO SECTION */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 px-4 sm:px-6 lg:px-8 min-h-[85vh] flex items-center justify-center overflow-hidden">
        
        <div className="absolute inset-0 z-0">
          <HeroBackground />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto -mt-5">
          <FadeIn>
            {/* FIXED: Text is 4xl on mobile, 7xl on desktop */}
            <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight mb-6 md:mb-8 leading-tight drop-shadow-2xl">
              {SITE_DATA.hero.title}
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            {/* FIXED: Smaller text on mobile */}
            <p className="text-lg md:text-xl text-blue-100 mb-8 md:mb-10 max-w-2xl mx-auto drop-shadow-md font-medium px-2">
              {SITE_DATA.hero.subtitle}
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            {/* FIXED: Buttons are smaller and tighter on mobile */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12 md:mb-16 px-6">
              <Link 
                href="#projects" 
                className="bg-blue-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-500/50"
              >
                View Work
              </Link>
              <Link 
                href="#contact" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-3 md:px-8 md:py-4 rounded-full font-bold hover:bg-white/20 transition"
              >
                Contact Us
              </Link>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            {/* Stats container */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-24 border-t border-white/10 pt-8 md:pt-10">
              {/* Stats code remains the same... */}
               <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 flex justify-center">
                  <CountUp value={20} duration={3} />+
                </div>
                <div className="text-blue-200 uppercase tracking-wide text-[10px] md:text-xs mt-1">Projects Delivered</div>
              </div>

              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 flex justify-center">
                  <CountUp value={100} duration={3} />%
                </div>
                <div className="text-blue-200 uppercase tracking-wide text-[10px] md:text-xs mt-1">Happy Clients</div>
              </div>

              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 flex justify-center">
                  <CountUp value={3} duration={3} />+
                </div>
                <div className="text-blue-200 uppercase tracking-wide text-[10px] md:text-xs mt-1">Years Experience</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      
      {/* Tech Stack */}
      <TechStack />

      {/* Services Section - NOW A GRID */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900">Our Expertise</h2>
              <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive software & AI solutions designed to scale with your business.
              </p>
            </div>
          </FadeIn>
          
         {/* THE NEW GRID LAYOUT */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SITE_DATA.services.map((service, idx) => (
              // FIX: Add 'h-full' to the FadeIn wrapper (if your FadeIn supports className)
              // If FadeIn doesn't accept className, wrapping it in a div won't help unless that div is h-full.
              // We will wrap the card in a div that forces height:
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="h-full">
                  <ServiceCard {...service} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <Process />

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Featured Projects</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SITE_DATA.projects.map((project, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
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
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to start your project?</h2>
                  <p className="text-xl text-gray-600 mb-8">
                    Contact us today and let's discuss how we can help you scale your business.
                  </p>
                  <div className="space-y-4 text-gray-600">
                    <p>📧 {SITE_DATA.navbar.email}</p>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <ContactForm />
              </FadeIn>
            </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Left Side */}
            <div className="text-center md:text-left">
              <div className="font-bold text-gray-900 mb-2">
                {SITE_DATA.navbar.namePart1}<span className="text-gray-700">{SITE_DATA.navbar.namePart2}</span>
              </div>
              <p className="text-sm text-gray-500">© 2026 SyntrivoSystems. All rights reserved.</p>
            </div>

            {/* Right Side */}
            <div className="flex gap-6 md:gap-8 text-sm text-gray-500">
              <a href="#privacy" className="hover:text-blue-600 transition">Privacy Policy</a>
              <a href="#terms" className="hover:text-blue-600 transition">Terms of Service</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>

      <ProjectModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />

    </main>
  );
}