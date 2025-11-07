import React, { useState, FormEvent, ChangeEvent } from 'react';
import { BillingForm } from './BillingForm';

const FormInput: React.FC<{ id: string; label: string; type?: string; value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void; required?: boolean; }> = 
({ id, label, type = 'text', value, onChange, required = false }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      id={id}
      value={value}
      onChange={onChange}
      required={required}
      className="block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    />
  </div>
);

const FormTextarea: React.FC<{ id: string; label: string; value: string; onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void; required?: boolean; rows?: number; }> = 
({ id, label, value, onChange, required = false, rows = 4 }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      required={required}
      rows={rows}
      className="block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    />
  </div>
);

const GlobeIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-2 -ml-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l.586-.586a2 2 0 012.828 0l2 2a2 2 0 010 2.828l-2 2a2 2 0 01-2.828 0l-.586-.586M12 22a10 10 0 110-20 10 10 0 010 20z" />
    </svg>
);


export const CreateEventForm: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    department: '',
    date: '',
    time: '',
    venue: '',
    contactName: '',
    contactEmail: '',
  });
  const [posterPreview, setPosterPreview] = useState<string | null>(null);
  const [isBillingModalOpen, setIsBillingModalOpen] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const handlePosterChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPosterPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPosterPreview(null);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '', description: '', department: '', date: '', time: '', venue: '', contactName: '', contactEmail: ''
    });
    setPosterPreview(null);
    const fileInput = document.getElementById('poster') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log({ ...formData, poster: posterPreview ? 'poster-data-url' : null });
    alert('Event application sent to admin for approval!');
    resetForm();
  };

  const handleGlobalPost = (e: FormEvent) => {
    e.preventDefault();
    setIsBillingModalOpen(true);
  };

  const handlePaymentSuccess = () => {
    console.log('Global Event Posted:', { ...formData });
    alert('Payment successful! Your event has been posted globally.');
    setIsBillingModalOpen(false);
    resetForm();
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 lg:p-8 max-w-4xl mx-auto">
      {isBillingModalOpen && (
        <BillingForm 
            onClose={() => setIsBillingModalOpen(false)} 
            onPaymentSuccess={handlePaymentSuccess}
            eventName={formData.title}
        />
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput id="title" label="Event Title" value={formData.title} onChange={handleChange} required />
            <FormInput id="department" label="Organizing Department / Club" value={formData.department} onChange={handleChange} required />
        </div>

        <FormTextarea id="description" label="Event Description" value={formData.description} onChange={handleChange} required />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormInput id="date" label="Event Date" type="date" value={formData.date} onChange={handleChange} required />
            <FormInput id="time" label="Event Time" type="time" value={formData.time} onChange={handleChange} required />
            <FormInput id="venue" label="Venue" value={formData.venue} onChange={handleChange} required />
        </div>
        
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <FormInput id="contactName" label="Contact Person Name" value={formData.contactName} onChange={handleChange} required />
                <FormInput id="contactEmail" label="Contact Person Email" type="email" value={formData.contactEmail} onChange={handleChange} required />
            </div>
        </div>

        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
            <label htmlFor="poster" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Event Poster {posterPreview ? '' : <span className="text-red-500">*</span>}
            </label>
            <div className="mt-2 flex items-center justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    {posterPreview ? (
                        <div>
                            <img src={posterPreview} alt="Poster Preview" className="mx-auto h-48 w-auto rounded-md shadow-lg" />
                            <button type="button" onClick={() => setPosterPreview(null)} className="mt-4 text-sm text-red-600 dark:text-red-400 hover:text-red-500">Remove Poster</button>
                        </div>
                    ) : (
                        <>
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <div className="flex text-sm text-gray-600 dark:text-gray-400">
                                <label htmlFor="poster" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 dark:focus-within:ring-offset-gray-800 focus-within:ring-indigo-500">
                                    <span>Upload a file</span>
                                    <input id="poster" name="poster" type="file" className="sr-only" onChange={handlePosterChange} accept="image/png, image/jpeg, image/webp" required={!posterPreview} />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-500">PNG, JPG, WEBP up to 10MB</p>
                        </>
                    )}
                </div>
            </div>
        </div>
        
        <div className="flex flex-wrap justify-end pt-5 gap-4">
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors duration-200 disabled:bg-indigo-400 disabled:cursor-not-allowed"
            >
              Send to Admin for Approval
            </button>
            <button
              type="button"
              onClick={handleGlobalPost}
              className="group inline-flex items-center justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 focus:ring-green-500 transition-colors duration-200 disabled:bg-green-400 disabled:cursor-not-allowed"
            >
              <GlobeIcon />
              Post Globally
            </button>
        </div>
      </form>
    </div>
  );
};