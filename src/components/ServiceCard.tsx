'use client';

import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function ServiceCard({ title, description, icon: Icon }: ServiceCardProps) {
  return (
   <div className="h-full flex flex-col p-8 rounded-2xl border border-gray-300 md:border-blue-100 bg-white md:bg-linear-to-br md:from-white md:to-blue-50/30 transition-all duration-300 hover:shadow-xl hover:border-blue-300 group shadow-md md:shadow-sm">
      
      {/* Icon Bubble */}
      <div className="w-14 h-14 bg-white border border-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300 shrink-0 shadow-sm">
        {Icon && (
          <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
        )}
      </div>
      
      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors min-h-14 flex items-center">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed grow">
        {description}
      </p>
    </div>
  );
}