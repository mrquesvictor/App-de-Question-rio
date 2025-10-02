
import React from 'react';

interface SectionWrapperProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({ title, description, children }) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-8 shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      {description && <p className="text-gray-400 mb-6">{description}</p>}
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};
