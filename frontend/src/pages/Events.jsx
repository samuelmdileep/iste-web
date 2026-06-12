// src/pages/Events.jsx
import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import EventDetailModal from '../components/EventDetailModal';

const Events = () => {
  const [eventsList, setEventsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoadLimit] = useState(3);
  const [loadMoreLimit] = useState(6);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Function to fetch events
  const fetchEvents = async (pageToLoad, currentEvents) => {
    setLoading(true);
    setError(null);
    try {
      const limit = pageToLoad === 1 ? initialLoadLimit : loadMoreLimit;
      const skip = pageToLoad === 1 ? 0 : currentEvents.length;

      const response = await fetch(`https://iste-mace-website.onrender.com/api/events?limit=${limit}&skip=${skip}&sortBy=dateDesc`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      setEventsList(prevEvents => {
        const newEvents = pageToLoad === 1 ? data.events : [...prevEvents, ...data.events];
        return newEvents.sort((a, b) => new Date(b.date) - new Date(a.date));
      });
      setHasMore(data.hasMore);
    } catch (err) {
      console.error("Failed to fetch events:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial load on component mount
  useEffect(() => {
    fetchEvents(1, []); // Load initial events on component mount
  }, []);

  // Handler for "View All Events" button
  const handleViewAllEvents = () => {
    setPage(prevPage => prevPage + 1);
    fetchEvents(page + 1, eventsList);
  };

  // NEW: Handler for "Show Less" button
  const handleShowLess = () => {
    setPage(1); // Reset to page 1
    fetchEvents(1, []); // Re-fetch only the initial set of events
    setHasMore(true); // Assume there might be more events if we're showing less
  };

  // Handler for "Learn More" on EventCard
  const handleLearnMoreClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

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
        {loading && eventsList.length === 0 ? (
            <div className="text-center text-lg">Loading events...</div>
        ) : error ? (
            <div className="text-center text-red-600 text-lg">Error: {error}</div>
        ) : eventsList.length > 0 ? (
            <div className={`grid gap-6 sm:gap-8 lg:gap-10 ${
              eventsList.length === 1 
                ? 'justify-items-center' 
                : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
            }`}>
                {eventsList.map(event => (
                    <div key={event._id} className={eventsList.length === 1 ? 'w-full max-w-sm' : ''}>
                      <EventCard event={event} onLearnMoreClick={handleLearnMoreClick} />
                    </div>
                ))}
            </div>
        ) : (
            <p className="col-span-full text-center text-gray-700 text-xl">No events found at the moment. Check back later!</p>
        )}


        {/* Call to action buttons */}
        <div className="text-center mt-16 sm:mt-20 flex justify-center gap-4">
            {hasMore && ( // Only show "View All Events" button if there are more events to load
                <button
                    onClick={handleViewAllEvents}
                    disabled={loading}
                    className="px-8 py-4 bg-black text-white rounded-full text-lg font-semibold hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading && page > 1 ? 'Loading More...' : 'View All Events'}
                </button>
            )}

            {/* NEW: Show Less button */}
            {eventsList.length > initialLoadLimit && ( // Show only if more than initial events are displayed
                <button
                    onClick={handleShowLess}
                    disabled={loading}
                    className="px-8 py-4 bg-gray-200 text-gray-800 rounded-full text-lg font-semibold hover:bg-gray-300 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Show Less
                </button>
            )}
        </div>
      </div>

      {/* Event Detail Modal */}
      {isModalOpen && <EventDetailModal event={selectedEvent} onClose={handleCloseModal} />}
    </div>
  );
};
export default Events;
