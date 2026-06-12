// src/components/EventCard.jsx
import React from 'react';

// Add onLearnMoreClick prop
const EventCard = ({ event, onLearnMoreClick }) => {
  const { title, date, description, imageURL } = event; // Destructure all necessary event properties

  // Format date for display
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-black/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer">
      {/* Gradient overlay that appears on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Event Poster Image */}
      {imageURL && (
        <div className="relative overflow-hidden bg-gray-200">
          <img
            src={imageURL}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Dark overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
        </div>
      )}

      {/* Content */}
      <div className="relative p-6 sm:p-8">
        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 group-hover:text-gray-800 transition-colors duration-300 line-clamp-2">
          {title}
        </h3>

        {/* Date section */}
        <div className="flex items-center text-gray-600 mb-4 group-hover:text-black transition-colors duration-300">
          <svg className="w-5 h-5 mr-3 text-black/60 group-hover:text-black transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-sm sm:text-base font-medium">{formattedDate}</span>
        </div>

        {/* Action button */}
        <div className="flex justify-end">
          <button
            onClick={() => onLearnMoreClick(event)} // Pass the entire event object to the handler
            className="px-6 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-all duration-300 group-hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-black to-gray-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
};

export default EventCard;
