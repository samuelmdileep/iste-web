// src/pages/Events.jsx
import React from 'react';
import EventCard from '../components/EventCard';

const Events = () => {
  const eventsList = [
    {
      id: 1,
      title: 'Community Meetup',
      date: '2023-10-15',
      description: 'Join us for a community meetup to discuss upcoming projects and initiatives. Connect with like-minded individuals and share ideas.',
    },
    {
      id: 2,
      title: 'Annual Fundraiser',
      date: '2023-11-20',
      description: 'Help us raise funds for our annual charity event. Your support makes a difference in our community and beyond.',
    },
    {
      id: 3,
      title: 'Workshop on Web Development',
      date: '2023-12-05',
      description: 'A hands-on workshop to learn the latest in web development technologies. Perfect for beginners and experienced developers.',
    },
  ];

  return (
    <div id='events' className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-4 tracking-tight">
            Upcoming Events
          </h1>
          <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
            Discover amazing events designed to inspire, connect, and empower our community
          </p>
        </div>
        
        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {eventsList.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        
        {/* Call to action */}
        <div className="text-center mt-16 sm:mt-20">
          <button className="px-8 py-4 bg-black text-white rounded-full text-lg font-semibold hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl">
            View All Events
          </button>
        </div>
      </div>
    </div>
  );
};

export default Events;