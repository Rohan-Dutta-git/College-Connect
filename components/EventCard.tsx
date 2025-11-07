import React from 'react';
import { Post, PostType } from '../types';

interface EventCardProps {
  post: Post;
}

// FIX: Moved SVG Icon components before their usage to resolve 'used before declaration' errors.
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
const CodeBracketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);
const MegaphoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.584C18.354 1.86 19.17 1 20 1v14c-1.144 0-1.68-.879-1.832-1.416C16.802 10.236 13.6 8 9.832 8H7a4 4 0 01-1.564 5.683z" />
  </svg>
);

// FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const typeStyles: Record<PostType, { bg: string; icon: React.ReactElement; label: string }> = {
  event: {
    bg: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300',
    icon: <CalendarIcon />,
    label: 'Event'
  },
  hackathon: {
    bg: 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300',
    icon: <CodeBracketIcon />,
    label: 'Hackathon'
  },
  notice: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300',
    icon: <MegaphoneIcon />,
    label: 'Notice'
  }
};

export const EventCard: React.FC<EventCardProps> = ({ post }) => {
  const { type, title, description, date, author, college } = post;
  const styles = typeStyles[type];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full group">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${styles.bg}`}>
            {styles.icon}
            <span className="ml-2">{styles.label}</span>
          </span>
          {college && (
             <span className="text-xs font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/50 px-2 py-1 rounded-md">{college}</span>
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-grow">{description}</p>
      </div>
      <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <p className="font-medium">
            By: <span className="text-gray-700 dark:text-gray-300">{author}</span>
          </p>
          <p className="font-semibold text-indigo-600 dark:text-indigo-400">{date}</p>
        </div>
      </div>
    </div>
  );
};
