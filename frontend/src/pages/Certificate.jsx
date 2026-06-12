"use client";

import React, { useState } from "react";

const Certificate = () => {
  const [email, setEmail] = useState("");
  const [certificatesFound, setCertificatesFound] = useState([]); // All certificates for the email 
  const [activeCertificate, setActiveCertificate] = useState(null); // The currently displayed certificate
  const [error, setError] = useState(""); // 
  const [loading, setLoading] = useState(false); // 

  const handleSubmit = async (e) => {
    e.preventDefault(); // 
    setError(""); // 
    setCertificatesFound([]); // Clear previous results 
    setActiveCertificate(null); // Clear active certificate
    setLoading(true); // 

    try {
      const response = await fetch("https://iste-mace-website.onrender.com/api/certificates?email=" + encodeURIComponent(email), { // 
        method: "GET", // 
        headers: { "Content-Type": "application/json" }, // 
      });

      const data = await response.json(); // 

      if (response.ok && data.success) { // 
        // Sort certificates by issuedDate in descending order (most recent first)
        const sortedCertificates = data.certificates.sort((a, b) => 
            new Date(b.issuedDate) - new Date(a.issuedDate)
        );
        setCertificatesFound(sortedCertificates);
        setActiveCertificate(sortedCertificates[0]); // Set the most recent as active by default
      } else {
        setError(data.message || "No certificates found. Please check your email or try again later."); // 
        setCertificatesFound([]); // 
        setActiveCertificate(null);
      }
    } catch (err) {
      console.error(err); // 
      setError("Something went wrong. Please try again later."); // 
    } finally {
      setLoading(false); // 
    }
  };

  return (
    <div id="certificate" className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center px-4 py-8">
      <div className="max-w-lg w-full">
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-black to-gray-800 px-8 py-10 text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>

            {/* Certificate Icon */}
            <div className="relative mb-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl backdrop-blur-sm">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Download Certificate(s)
            </h1>
            <p className="text-white/80 text-lg">
              Enter your email to retrieve your certificate(s)
            </p>
          </div>

          {/* Form Section */}
          <div className="px-8 py-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="relative">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your Gmail address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:border-black focus:ring-0 focus:outline-none transition-all duration-300 bg-gray-50 focus:bg-white"
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white px-6 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 focus:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] focus:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Fetching Certificate(s)...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span>Get My Certificate(s)</span>
                  </div>
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            )}

            {/* Success Message and Certificate Display */}
            {activeCertificate && ( // Render only if an active certificate is selected
              <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-xl text-center">
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-3">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">
                    🎉 Certificate Found!
                  </h3>
                  <p className="text-green-700 mb-4">
                    Your certificate is ready for download
                  </p>
                </div>

                {/* Display active certificate details */}
                <div className="space-y-4">
                    <div className="pb-4"> {/* Removed border-t from here */}
                        <p className="text-gray-800 font-semibold mb-2 text-lg">{activeCertificate.eventName} Certificate</p>
                        <a
                          href={activeCertificate.certificateURL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          <span>Download Certificate</span>
                        </a>
                        {activeCertificate.verificationCode && <p className="text-sm text-gray-500 mt-2">Verification Code: {activeCertificate.verificationCode}</p>}
                        {activeCertificate.issuedDate && <p className="text-sm text-gray-500 mt-1">Issued: {new Date(activeCertificate.issuedDate).toLocaleDateString()}</p>}
                    </div>
                </div>

                {/* Navigation for other certificates (if more than one) */}
                {certificatesFound.length > 1 && (
                    <div className="mt-6 border-t pt-6 border-gray-200">
                        <p className="text-gray-700 font-semibold mb-3">Other Certificates:</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {certificatesFound.map((cert) => (
                                // Render a button for each certificate
                                <button
                                    key={cert._id} // Use MongoDB _id for unique key
                                    onClick={() => setActiveCertificate(cert)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                                        ${activeCertificate && activeCertificate._id === cert._id
                                            ? 'bg-black text-white shadow-md'
                                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                        }`}
                                >
                                    {cert.eventName}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Having trouble? Contact our support team for assistance.
          </p>
        </div>
      </div>
    </div>
  );
};
export default Certificate;