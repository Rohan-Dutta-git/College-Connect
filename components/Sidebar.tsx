import React from 'react';
import { UserRole, View } from '../types';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
  userRole: UserRole;
}

const NavLink: React.FC<{ onClick: () => void; children: React.ReactNode; active?: boolean }> = ({ onClick, children, active }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full text-left px-4 py-2.5 text-sm font-medium rounded-md transition-colors duration-200 ${
      active
        ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300'
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
    }`}
  >
    {children}
  </button>
);

// Icons
const HomeIcon = () => (
    <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);
const CalendarIcon = () => (
  <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
const CodeBracketIcon = () => (
  <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);
const MegaphoneIcon = () => (
  <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.584C18.354 1.86 19.17 1 20 1v14c-1.144 0-1.68-.879-1.832-1.416C16.802 10.236 13.6 8 9.832 8H7a4 4 0 01-1.564 5.683z" />
  </svg>
);
const GlobeAltIcon = () => (
    <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9" />
    </svg>
);

const PlusCircleIcon = () => (
    <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const CheckBadgeIcon = () => (
    <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const UserIcon = () => (
    <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const CogIcon = () => (
    <svg className="h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, userRole }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="h-16 flex items-center px-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <svg className="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white ml-3">College Connect</h1>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        <NavLink onClick={() => setActiveView('dashboard')} active={activeView === 'dashboard'}>
          <HomeIcon />
          Dashboard
        </NavLink>
        <NavLink onClick={() => setActiveView('events')} active={activeView === 'events'}>
          <CalendarIcon />
          Events
        </NavLink>
        <NavLink onClick={() => setActiveView('hackathons')} active={activeView === 'hackathons'}>
          <CodeBracketIcon />
          Hackathons
        </NavLink>
        <NavLink onClick={() => setActiveView('notices')} active={activeView === 'notices'}>
          <MegaphoneIcon />
          Notices
        </NavLink>
        <NavLink onClick={() => setActiveView('globalEvents')} active={activeView === 'globalEvents'}>
          <GlobeAltIcon />
          Global Events
        </NavLink>
        
        {userRole === 'student' && (
          <NavLink onClick={() => setActiveView('createEvent')} active={activeView === 'createEvent'}>
            <PlusCircleIcon />
            Create Event
          </NavLink>
        )}

        {userRole === 'teacher' && (
            <NavLink onClick={() => setActiveView('approveEvent')} active={activeView === 'approveEvent'}>
                <CheckBadgeIcon />
                Approve Event
            </NavLink>
        )}
        
        <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
            <NavLink onClick={() => setActiveView('profile')} active={activeView === 'profile'}>
                <UserIcon />
                Profile
            </NavLink>
            <NavLink onClick={() => setActiveView('settings')} active={activeView === 'settings'}>
                <CogIcon />
                Settings
            </NavLink>
        </div>
      </nav>
    </aside>
  );
};