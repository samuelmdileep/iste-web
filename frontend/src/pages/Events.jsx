import React from 'react';
import EventCard from '../components/EventCard';

const Events = () => {
    const eventsList = [
        {
            id: 1,
            title: 'Community Meetup',
            date: '2023-10-15',
            description: 'Join us for a community meetup to discuss upcoming projects and initiatives.',
        },
        {
            id: 2,
            title: 'Annual Fundraiser',
            date: '2023-11-20',
            description: 'Help us raise funds for our annual charity event. Your support makes a difference!',
        },
        {
            id: 3,
            title: 'Workshop on Web Development',
            date: '2023-12-05',
            description: 'A hands-on workshop to learn the latest in web development technologies.',
        },
    ];

    return (
        <div>
            <h1>Upcoming Events</h1>
            <div>
                {eventsList.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default Events;