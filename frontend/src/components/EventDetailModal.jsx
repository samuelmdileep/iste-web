import React from 'react';
import { X } from 'lucide-react'; // Assuming you have lucide-react installed for icons

const EventDetailModal = ({ event, onClose }) => {
  if (!event) return null; // Don't render if no event is selected

  // Format date for display
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Define your default placeholder SVG path for events, now distinct
  const DEFAULT_EVENT_IMAGE = '/event-placeholder.svg'; // <--- CHANGED THIS PATH

  // Function to handle image loading errors
  const handleImageError = (e) => {
    e.target.onerror = null; // Prevent infinite loop if placeholder also fails
    e.target.src = DEFAULT_EVENT_IMAGE; // Fallback to default SVG
    // Optional: Add padding or other styles if the SVG placeholder needs adjustment
    // e.target.classList.add('p-4');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="Close"
        >
          <X size={24} />
        </button>

        {/* Event Image with placeholder logic and error handling */}
        <img
          src={event.imageURL || DEFAULT_EVENT_IMAGE} // Use event.imageURL, or the specified default if event.imageURL is falsy
          alt={event.title}
          className="w-full h-full object-cover rounded-md mb-6"
          onError={handleImageError} // Call the error handler if image fails to load (e.g., broken URL)
        />

        <h2 className="text-3xl font-bold text-gray-900 mb-3">{event.title}</h2>
        <p className="text-gray-600 text-sm mb-4">
          <span className="font-semibold">Date:</span> {formattedDate}
        </p>
        <p className="text-gray-700 leading-relaxed text-base">
          {event.description}
        </p>

        {/* Add more event details here if available in your event object (e.g., location, time, etc.) */}
        {/*
        <div className="mt-6 border-t border-gray-200 pt-4">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Additional Info</h3>
          <p className="text-gray-700">Location: {event.location}</p>
          <p className="text-gray-700">Time: {event.time}</p>
        </div>
        */}

        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-black text-white rounded-full text-base font-medium hover:bg-gray-800 transition-all duration-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetailModal;