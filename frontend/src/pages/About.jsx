import React, { useState, useEffect } from 'react';
import TeamCard from '../components/TeamCard';

const About = () => {
  const [coreTeam, setCoreTeam] = useState([]);
  const [subcommittee, setSubcommittee] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch Core Team members
        const coreResponse = await fetch('https://iste-mace-backend.onrender.com/api/team-members?memberType=core-team&sortBy=orderAsc');
        if (!coreResponse.ok) {
          throw new Error(`HTTP error! status: ${coreResponse.status}`);
        }
        const coreData = await coreResponse.json();
        setCoreTeam(coreData.teamMembers || []);

        // Fetch Subcommittee Members
        const subcomResponse = await fetch('https://iste-mace-backend.onrender.com/api/team-members?memberType=subcommittee&sortBy=orderAsc');
        if (!subcomResponse.ok) {
          throw new Error(`HTTP error! status: ${subcomResponse.status}`);
        }
        const subcomData = await subcomResponse.json();
        setSubcommittee(subcomData.teamMembers || []);

        // Fetch Faculty Advisors
        const facultyResponse = await fetch('https://iste-mace-backend.onrender.com/api/team-members?memberType=faculty&sortBy=orderAsc');
        if (!facultyResponse.ok) {
          throw new Error(`HTTP error! status: ${facultyResponse.status}`);
        }
        const facultyData = await facultyResponse.json();
        setFaculty(facultyData.teamMembers || []);

      } catch (err) {
        console.error("Error fetching team members:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  return (
    <div id='about' className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* About Section (remains same) */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-8">About Us</h1>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-8 md:p-12 shadow-sm border border-gray-200">
              <h2 className="text-2xl md:text-3xl font-semibold text-black mb-6">
                ISTE MACE Student Chapter
              </h2>
              <div className="text-gray-700 text-lg leading-relaxed space-y-4 text-justify">
                <p>
                  The Indian Society for Technical Education (ISTE) Student Chapter at Mar Athanasius College of Engineering (MACE)
                  is a vibrant community of technology enthusiasts dedicated to fostering innovation, learning, and professional growth
                  among engineering students.
                </p>
                <p>
                  Established with the mission to bridge the gap between academic learning and industry requirements, our chapter
                  serves as a platform for students to explore cutting-edge technologies, participate in hands-on workshops,
                  and engage with industry professionals.
                </p>
                <p>
                  We organize various technical events, seminars, coding competitions, and skill development programs throughout
                  the academic year. Our initiatives focus on emerging technologies like Artificial Intelligence, Machine Learning,
                  Web Development, Mobile App Development, and Internet of Things.
                </p>
                <p>
                  Through our activities, we aim to enhance the technical competencies of our members, encourage innovation,
                  and prepare them for successful careers in the rapidly evolving technology landscape.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section - Now with categories */}
        {loading ? (
            <div className="text-center text-xl mb-16">Loading team members...</div>
        ) : error ? (
            <div className="text-center text-red-600 text-xl mb-16">Error: {error}</div>
        ) : (
            <>
                {/* Core Team Section */}
                {coreTeam.length > 0 && (
                    <div className="mb-16">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Core Team</h2>
                            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                Meet the dedicated individuals who drive our chapter's mission.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {coreTeam.map((member) => (
                                <TeamCard key={member._id} member={member} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Subcommittee Members Section */}
                {subcommittee.length > 0 && (
                    <div className="mb-16">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Subcommittee Members</h2>
                            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                The backbone of our operations, working diligently behind the scenes.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {subcommittee.map((member) => (
                                <TeamCard key={member._id} member={member} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Faculty Advisors Section */}
                {faculty.length > 0 && (
                    <div className="mb-16">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Faculty Advisors</h2>
                            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                Our esteemed mentors guiding us with their valuable expertise.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {faculty.map((member) => (
                                <TeamCard key={member._id} member={member} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Fallback if no members found in any category */}
                {coreTeam.length === 0 && subcommittee.length === 0 && faculty.length === 0 && !loading && !error && (
                    <p className="text-center text-gray-700 text-xl mb-16">No team members found at the moment.</p>
                )}
            </>
        )}

        {/* Mission & Vision (remains same) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-black text-white rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-200 leading-relaxed">
              To create a dynamic learning environment that empowers engineering students with the latest technical knowledge,
              practical skills, and industry insights necessary to excel in their careers and contribute meaningfully to
              technological advancement.
            </p>
          </div>
          <div className="bg-gray-100 text-black rounded-lg p-8 shadow-md border border-gray-200">
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be the premier student technical organization that bridges academia and industry, fostering innovation,
              research excellence, and leadership qualities among future engineers while contributing to the technological
              growth of our nation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
