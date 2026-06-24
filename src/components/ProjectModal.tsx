'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: any; // In a real app, define a proper interface
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          
          {/* 1. The Dark Backdrop (Click to close) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* 2. The Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            
            {/* Header Image */}
            <div className={`h-48 w-full bg-gradient-to-br ${project.color || 'from-blue-500 to-purple-600'} relative shrink-0`}>
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full transition-colors backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content (Scrollable) */}
            <div className="p-8 overflow-y-auto">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{project.title}</h3>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-6 text-gray-600">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">The Challenge</h4>
                  <p>{project.description} We noticed a gap in the market for a solution that could handle high-throughput data processing without compromising on latency.</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">The Solution</h4>
                  <p>We engineered a custom architecture using {project.tags[0]} and {project.tags[1]}. This allowed for real-time processing and a 40% reduction in server costs.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4 pt-6 border-t border-gray-100">
                <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </button>
                <button className="flex items-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
                  <Github className="w-4 h-4" />
                  View Code
                </button>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}