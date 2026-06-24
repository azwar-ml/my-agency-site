'use client';
import { SITE_DATA } from '@/lib/data';
import { motion } from 'framer-motion';

export default function TechStack() {
  return (
    <section className="py-10 bg-gray-900 overflow-hidden">
      <div className="flex w-[200%]">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...SITE_DATA.techStack, ...SITE_DATA.techStack].map((tech, idx) => (
            <span key={idx} className="text-gray-400 text-2xl font-bold mx-8 uppercase tracking-wider">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}