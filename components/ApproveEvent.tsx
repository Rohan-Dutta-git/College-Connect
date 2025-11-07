import React, { useState } from 'react';
import { pendingEvents as initialPendingEvents } from '../constants';
import { PendingEvent } from '../types';

const PendingEventCard: React.FC<{ event: PendingEvent, onApprove: (id: number) => void, onReject: (id: number) => void }> = ({ event, onApprove, onReject }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden flex flex-col lg:flex-row group">
            <div className="lg:w-1/3">
                <img src={event.posterUrl} alt={`${event.title} Poster`} className="w-full h-48 lg:h-full object-cover"/>
            </div>
            <div className="p-6 flex flex-col flex-1">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">{event.title}</h3>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4">By: {event.department}</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{event.description}</p>
                </div>
                <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3 text-sm">
                    <InfoRow icon={<CalendarIcon />} label="Date & Time" value={`${event.date} at ${event.time}`} />
                    <InfoRow icon={<LocationIcon />} label="Venue" value={event.venue} />
                    <InfoRow icon={<UserIcon />} label="Contact" value={`${event.contactName} (${event.contactEmail})`} />
                </div>
                <div className="mt-6 flex gap-4">
                    <button onClick={() => onApprove(event.id)} className="flex-1 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 focus:ring-green-500 transition-colors">
                        Approve
                    </button>
                    <button onClick={() => onReject(event.id)} className="flex-1 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 focus:ring-red-500 transition-colors">
                        Reject
                    </button>
                </div>
            </div>
        </div>
    );
};

const InfoRow: React.FC<{icon: React.ReactElement, label: string, value: string}> = ({icon, label, value}) => (
    <div className="flex items-center text-gray-600 dark:text-gray-400">
        <div className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500">{icon}</div>
        <span className="font-semibold w-24">{label}:</span>
        <span className="text-gray-800 dark:text-gray-200">{value}</span>
    </div>
)

const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>);
const LocationIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
const UserIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>);

export const ApproveEvent: React.FC = () => {
    const [pendingEvents, setPendingEvents] = useState<PendingEvent[]>(initialPendingEvents);

    const handleApprove = (id: number) => {
        alert(`Event with ID: ${id} has been approved.`);
        setPendingEvents(prev => prev.filter(event => event.id !== id));
    };

    const handleReject = (id: number) => {
        alert(`Event with ID: ${id} has been rejected.`);
        setPendingEvents(prev => prev.filter(event => event.id !== id));
    };

    if(pendingEvents.length === 0) {
        return (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                 <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No pending events</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">All event applications have been reviewed.</p>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {pendingEvents.map(event => (
                <PendingEventCard key={event.id} event={event} onApprove={handleApprove} onReject={handleReject} />
            ))}
        </div>
    );
};