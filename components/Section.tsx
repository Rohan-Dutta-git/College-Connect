import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 border-l-4 border-indigo-500 pl-4">
        {title}
      </h2>
      {children}
    </section>
  );
};