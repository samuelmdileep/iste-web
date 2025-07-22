import React from 'react';

const TeamCard = ({ member }) => {
  // Correctly destructure 'imageUrl' to match your backend model
  const { name, role, bio, imageUrl, email, linkedin } = member;

  // Define your default placeholder SVG path
  const DEFAULT_PROFILE_IMAGE = '/placeholder.svg'; // Points directly to your SVG in public/

  // Function to handle image loading errors
  const handleImageError = (e) => {
    e.target.onerror = null; // Prevents infinite loop if placeholder also fails
    e.target.src = DEFAULT_PROFILE_IMAGE; // Fallback to default SVG
    e.target.classList.add('p-2'); // Optional: Add padding if the SVG needs it to look centered in the circle
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6 text-center">
        <div className="mb-4">
          {/* Use imageUrl directly with fallback to DEFAULT_PROFILE_IMAGE and onError handler */}
          <img
            src={imageUrl || DEFAULT_PROFILE_IMAGE} // If imageUrl is falsy (null, undefined, empty string), use the default SVG
            alt={name}
            // Ensure these classes match your desired styling for the circular image
            className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-gray-100 shadow-md"
            onError={handleImageError} // Call the error handler if the image fails to load (e.g., broken URL)
          />
        </div>

        <h3 className="text-xl font-semibold text-gray-800 mb-1">{name}</h3>
        <p className="text-blue-600 font-medium mb-3">{role}</p>

        {bio && <p className="text-gray-600 text-sm mb-4 line-clamp-3">{bio}</p>}

        <div className="flex justify-center space-x-3">
          {email && (
            <a href={`mailto:${email}`} className="text-gray-400 hover:text-blue-500 transition-colors duration-200">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeamCard;