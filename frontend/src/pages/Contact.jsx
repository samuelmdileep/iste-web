"use client";

const Contact = () => {
  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      title: "Phone",
      // Changed 'details' to an array of objects with 'text' and 'href'
      details: [{ text: "+91 99454 67635", href: "tel:+919945467635" }],
      subtitle: "Call us anytime",
    },
    {
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Email",
      // Changed 'details' to an array of objects with 'text' and 'href'
      details: [{ text: "istemace@gmail.com", href: "mailto:istemace@gmail.com" }],
      subtitle: "Drop us a line",
    },
    {
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Response Time",
      // Changed 'details' to an array of objects with 'text' and null 'href'
      details: [{ text: "Within 24 hours", href: null }], // No href for response time
      subtitle: "We're quick to respond",
    },
  ];

  return (
    <div id="contact" className="min-h-screen flex flex-col items-center justify-center bg-white px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black text-center mb-4">
        Contact Us
      </h1>
      <p className="text-gray-600 text-center text-base sm:text-lg mb-10 max-w-2xl">
        Reach out to us through the details below. We’re happy to connect!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {contactInfo.map((info, index) => (
          <div
            key={index}
            className="bg-gray-50 border border-gray-200 p-6 rounded-xl flex flex-col items-center text-center shadow-sm hover:shadow transition"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black text-white flex items-center justify-center rounded-full mb-3">
              {info.icon}
            </div>
            <h3 className="font-semibold text-lg text-gray-800 mb-1">{info.title}</h3>
            <p className="text-sm text-gray-500 mb-1">{info.subtitle}</p>
            {/* Conditional rendering of <a> tag based on detail.href */}
            {info.details.map((detail, idx) => (
              detail.href ? ( // Conditionally render as link if href exists
                <a
                  key={idx}
                  href={detail.href}
                  className="text-gray-700 font-medium text-sm sm:text-base hover:underline hover:text-black transition-colors duration-200"
                  // Open external http links in new tab, mailto/tel in same window
                  target={detail.href.startsWith('http') ? '_blank' : '_self'}
                  rel={detail.href.startsWith('http') ? 'noopener noreferrer' : ''}
                >
                  {detail.text}
                </a>
              ) : (
                <p key={idx} className="text-gray-700 font-medium text-sm sm:text-base">
                  {detail.text}
                </p>
              )
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contact;