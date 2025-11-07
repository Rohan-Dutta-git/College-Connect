import React, { useState } from 'react';
import { Header } from './components/Header';
import { Section } from './components/Section';
import { EventCard } from './components/EventCard';
import { ongoingEvents, upcomingHackathons, noticeBoardItems, globalEvents } from './constants';
import { Post, UserRole, View } from './types';
import { Sidebar } from './components/Sidebar';
import { CreateEventForm } from './components/CreateEventForm';
import { RoleSelection } from './components/RoleSelection';
import { ApproveEvent } from './components/ApproveEvent';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  if (!userRole) {
    return <RoleSelection onSelectRole={setUserRole} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} userRole={userRole} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {(activeView === 'dashboard' || activeView === 'events') && (
              <Section title="Ongoing Events">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ongoingEvents.map((post: Post) => (
                    <EventCard key={post.id} post={post} />
                  ))}
                </div>
              </Section>
            )}

            {(activeView === 'dashboard' || activeView === 'hackathons') && (
              <Section title="Upcoming Hackathons">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingHackathons.map((post: Post) => (
                    <EventCard key={post.id} post={post} />
                  ))}
                </div>
              </Section>
            )}

            {(activeView === 'dashboard' || activeView === 'notices') && (
              <Section title="Notice Board">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {noticeBoardItems.map((post: Post) => (
                    <EventCard key={post.id} post={post} />
                  ))}
                </div>
              </Section>
            )}

            {(activeView === 'dashboard' || activeView === 'globalEvents') && (
              <Section title="Global Events">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {globalEvents.map((post: Post) => (
                    <EventCard key={post.id} post={post} />
                  ))}
                </div>
              </Section>
            )}
            
            {activeView === 'createEvent' && userRole === 'student' && (
              <Section title="Apply for a New Event">
                <CreateEventForm />
              </Section>
            )}

            {activeView === 'approveEvent' && userRole === 'teacher' && (
              <Section title="Approve Pending Events">
                <ApproveEvent />
              </Section>
            )}

            {activeView === 'profile' && (
              <Section title="Profile">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <p className="text-gray-600 dark:text-gray-400">This is where your user profile information would be displayed. You could include details like your name, college, major, and a list of events you've attended.</p>
                </div>
              </Section>
            )}

            {activeView === 'settings' && (
              <Section title="Settings">
                 <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <p className="text-gray-600 dark:text-gray-400">Here you could manage your account settings, notification preferences, and switch between light and dark mode.</p>
                </div>
              </Section>
            )}
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-transparent mt-12 py-6">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400">
      <p>&copy; 2024 College Connect. All rights reserved.</p>
      <p className="text-sm mt-1">Connecting Campuses, One Event at a Time.</p>
    </div>
  </footer>
);

export default App;