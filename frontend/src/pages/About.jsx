import React from 'react';
import TeamCard from '../components/TeamCard';

const About = () => {
  // Sample team data - replace with actual team information
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Faculty Advisor",
      bio: "Professor of Computer Science with 15+ years of experience in software engineering and student mentorship.",
      email: "sarah.johnson@mace.ac.in",
      linkedin: "https://linkedin.com/in/sarah-johnson"
    },
    {
      name: "Arjun Menon",
      role: "President",
      bio: "Final year CSE student passionate about technology leadership and organizing impactful tech events.",
      email: "arjun.menon@mace.ac.in",
      linkedin: "https://linkedin.com/in/arjun-menon",
      },
    {
      name: "Priya Nair",
      role: "Vice President",
      bio: "Third year IT student with expertise in web development and community building initiatives.",
      email: "priya.nair@mace.ac.in",
      linkedin: "https://linkedin.com/in/priya-nair"
    },
    {
      name: "Rohit Kumar",
      role: "Technical Lead",
      bio: "Enthusiastic developer specializing in full-stack development and emerging technologies.",
      email: "rohit.kumar@mace.ac.in",
      linkedin: "https://linkedin.com/in/rohit-kumar",
      },
    {
      name: "Sneha Pillai",
      role: "Events Coordinator",
      bio: "Creative organizer with a passion for planning engaging workshops and technical competitions.",
      email: "sneha.pillai@mace.ac.in",
      linkedin: "https://linkedin.com/in/sneha-pillai"
    },
    {
      name: "Karthik Raj",
      role: "Secretary",
      bio: "Detail-oriented student focused on maintaining chapter records and coordinating communications.",
      email: "karthik.raj@mace.ac.in",
      linkedin: "https://linkedin.com/in/karthik-raj"
    }
  ];

  return (
    <div id='about' className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Section */}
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

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Our Team</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Meet the dedicated individuals who drive our chapter's mission and organize impactful events for the student community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} member={member} />
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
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