import React from 'react';

const EventCard = ({ event }) => {
    return (
        <div className="event-card">
            <h3>{event.title}</h3>
            <p>{event.date}</p>
            <p>{event.description}</p>
            <a href={event.link} className="event-link">Learn More</a>
        </div>
    );
};

export default EventCard;