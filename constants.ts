import { Post, PendingEvent } from './types';

export const ongoingEvents: Post[] = [
  {
    id: 1,
    title: 'Annual Tech Fest "Innovate 2024"',
    description: 'Join us for a week of coding challenges, workshops, and guest lectures from industry experts.',
    date: 'October 25-30, 2024',
    type: 'event',
    author: 'Tech Club',
  },
  {
    id: 2,
    title: 'Guest Lecture on AI Ethics',
    description: 'Dr. Evelyn Reed will discuss the ethical implications of artificial intelligence in modern society.',
    date: 'October 28, 2024',
    type: 'event',
    author: 'Computer Science Dept.',
  },
  {
    id: 3,
    title: 'Inter-College Sports Meet',
    description: 'Represent our college in various sports and compete for the championship trophy.',
    date: 'November 5-7, 2024',
    type: 'event',
    author: 'Sports Committee',
  },
];

export const upcomingHackathons: Post[] = [
  {
    id: 5,
    title: 'Eco-Innovate Hackathon',
    description: 'Develop sustainable technology solutions to address pressing environmental issues.',
    date: 'November 19-21, 2024',
    type: 'hackathon',
    author: 'Green Initiative Club',
  },
];

export const globalEvents: Post[] = [
  {
    id: 4,
    title: 'Robotics Hackathon: Build the Future',
    description: 'A 48-hour challenge to design, build, and program a functional robot for a specific task.',
    date: 'November 12-14, 2024',
    type: 'hackathon',
    author: 'Robotics Club',
    college: 'Stanford University'
  },
  {
    id: 6,
    title: 'FinTech Challenge 2024',
    description: 'Create innovative solutions for the future of finance and banking. Prizes worth $10,000!',
    date: 'December 3-5, 2024',
    type: 'hackathon',
    author: 'Economics Department',
    college: 'MIT'
  },
  {
    id: 10,
    title: 'International Conference on Sustainable Energy',
    description: 'Join researchers and innovators from around the world to discuss the future of sustainable energy.',
    date: 'December 10-12, 2024',
    type: 'event',
    author: 'IEEE Student Chapter',
    college: 'Cambridge University'
  },
];

export const noticeBoardItems: Post[] = [
  {
    id: 7,
    title: 'Mid-Term Examination Schedule',
    description: 'The schedule for the upcoming mid-term exams has been published. Please check the college portal.',
    date: 'Posted on October 20, 2024',
    type: 'notice',
    author: 'Examination Office',
  },
  {
    id: 8,
    title: 'Library Closure for Maintenance',
    description: 'The central library will be closed from Nov 1st to Nov 3rd for annual maintenance.',
    date: 'Posted on October 18, 2024',
    type: 'notice',
    author: 'Library Administration',
  },
  {
    id: 9,
    title: 'Scholarship Application Deadline',
    description: 'The deadline to apply for the Merit-Based Scholarship for the next semester is Nov 15th.',
    date: 'Posted on October 15, 2024',
    type: 'notice',
    author: 'Admissions Office',
  },
];

export const pendingEvents: PendingEvent[] = [
  {
    id: 101,
    title: 'Photography Club Annual Exhibition',
    description: 'Showcasing the best clicks from our talented student photographers over the past year. Themes include campus life, nature, and portraits.',
    department: 'Photography Club',
    date: '2024-11-20',
    time: '10:00',
    venue: 'Main Auditorium',
    contactName: 'Jane Doe',
    contactEmail: 'jane.doe@example.com',
    posterUrl: 'https://images.unsplash.com/photo-1520390138845-fd2d229dd553?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 102,
    title: 'Startup Idea Pitching Competition',
    description: 'An opportunity for budding entrepreneurs to pitch their business ideas to a panel of investors and industry leaders. Win seed funding and mentorship.',
    department: 'Entrepreneurship Cell',
    date: '2024-11-25',
    time: '14:00',
    venue: 'Seminar Hall B',
    contactName: 'John Smith',
    contactEmail: 'john.smith@example.com',
    posterUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1974&auto=format&fit=crop',
  },
];