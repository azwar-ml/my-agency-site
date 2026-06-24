'use client';

import { Search, PenTool, Code, Rocket, ArrowRight } from 'lucide-react';
import FadeIn from './FadeIn';

const steps = [
  {
    icon: Search,
    title: "Discovery & Strategy",
    description: "We analyze your requirements and define a clear roadmap for success."
  },
  {
    icon: PenTool,
    title: "Architecture & Design",
    description: "We design scalable systems and intuitive user interfaces."
  },
  {
    icon: Code,
    title: "Agile Development",
    description: "We build your product using clean, efficient, and maintainable code."
  },
  {
    icon: Rocket,
    title: "Deployment & Support",
    description: "We launch your product to the cloud and provide ongoing maintenance."
  }
];

export default function Process() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">How We Work</h2>
            <p className="mt-4 text-gray-600">From concept to code in 4 steps</p>
          </div>
        </FadeIn>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <FadeIn key={idx} delay={idx * 0.2}>
              <div className="relative group">
                
                {/* 1. THE CARD (With Hover Rise Effect) */}
                <div className="bg-white p-8 rounded-2xl border border-gray-100 h-full transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:border-blue-100 relative z-10">
                  
                  {/* Icon Bubble */}
                  <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* 2. THE CONNECTING LINE (Visible only on Desktop) */}
                {/* We only show this if it is NOT the last item */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-6 w-12 h-8 items-center justify-center z-0 -translate-y-1/2 transform translate-x-1/2">
                     {/* The Line Itself */}
                     <div className="w-full h-[2px] bg-gray-200 group-hover:bg-blue-200 transition-colors duration-300" />
                     {/* Little Arrow for style */}
                     <ArrowRight className="w-4 h-4 text-gray-300 absolute right-0 group-hover:text-blue-300 transition-colors" />
                  </div>
                )}
                
                {/* Mobile Connector (Vertical Line) */}
                {idx < steps.length - 1 && (
                  <div className="md:hidden absolute left-1/2 bottom-[-32px] w-[2px] h-8 bg-gray-200 -translate-x-1/2" />
                )}

              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}