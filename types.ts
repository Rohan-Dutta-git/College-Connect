export type PostType = 'event' | 'hackathon' | 'notice';

export interface Post {
  id: number;
  title: string;
  description: string;
  date: string;
  type: PostType;
  college?: string;
  author: string;
}

export interface PendingEvent {
  id: number;
  title: string;
  description: string;
  department: string;
  date: string;
  time: string;
  venue: string;
  contactName: string;
  contactEmail: string;
  posterUrl: string;
}


export type View = 'dashboard' | 'events' | 'hackathons' | 'notices' | 'createEvent' | 'approveEvent' | 'profile' | 'settings' | 'globalEvents';

export type UserRole = 'student' | 'teacher';