import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';


const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

  }, []);

  return (
    <div id='home' className="relative h-screen w-full overflow-hidden bg-black text-white font-sans">

      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 z-5 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.08),rgba(0,0,0,0.2))]" />

      {/* Background Geometric Elements */}
      <div className="absolute inset-0 z-5">
        {/* Large Typography Background */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white opacity-[0.02] select-none whitespace-nowrap">
          INNOVATION
        </div>

        {/* Geometric Shapes */}
        <div className="absolute top-16 right-16 w-40 h-40 border border-white opacity-[0.08] rotate-45" />
        <div className="absolute bottom-20 left-12 w-32 h-32 border border-white opacity-[0.05] rounded-full" />
        <div className="absolute top-1/3 left-4 w-1 h-40 bg-white opacity-15" />
        <div className="absolute top-20 left-1/4 w-48 h-48 border border-white opacity-[0.03] rounded-full" />
        <div className="absolute bottom-32 right-1/4 w-2 h-60 bg-white opacity-10 transform rotate-12" />

        {/* Grid Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02]"
             style={{
               backgroundImage: `
                 linear-gradient(white 1px, transparent 1px),
                 linear-gradient(90deg, white 1px, transparent 1px)
               `,
               backgroundSize: '80px 80px'
             }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        {/* Main Headline */}
        <div className="mb-16">
          <h1 className={`text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <span className="block bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              INNOVATE
            </span>
            <span className="block font-black">
              COLLABORATE
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className={`mb-12 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-lg md:text-xl font-light tracking-wide text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Welcome to the official hub for the Indian Society for Technical Education chapter at
            <br />
            <span className="font-medium">Mar Athanasius College of Engineering, Kothamangalam</span> {/* <-- MODIFIED HERE */}
          </p>
        </div>

        {/* Stats Section */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-black">150+</div>
            <div className="text-xs opacity-60 tracking-wider font-mono">MEMBERS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-black">50+</div>
            <div className="text-xs opacity-60 tracking-wider font-mono">PROJECTS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-black">25+</div>
            <div className="text-xs opacity-60 tracking-wider font-mono">EVENTS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-black">5+</div>
            <div className="text-xs opacity-60 tracking-wider font-mono">AWARDS</div>
          </div>
        </div>
      </div>

      {/* Side Elements */}
      <div className="absolute top-2/3 left-0 md:left-6 md:top-1/2 transform -translate-y-1/2">
        <div className={`w-px h-20 bg-white opacity-20 transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-20 scale-y-100' : 'opacity-0 scale-y-0'}`}></div>
        <div className={`text-xs tracking-wider opacity-60 transform -rotate-90 origin-center w-32 text-center mt-4 font-mono transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-60 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
          EST. 2023
        </div>
      </div>

      <div className="absolute right-0 top-2/3 md:right-6 md:top-1/2 transform -translate-y-1/2">
        <div className={`w-px h-20 bg-white opacity-20 transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-20 scale-y-100' : 'opacity-0 scale-y-0'}`}></div>
        <div className={`text-xs tracking-wider opacity-60 transform rotate-90 origin-center w-32 text-center mt-4 font-mono transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-60 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          KERALA, INDIA
        </div>
      </div>
    </div>
  );
};

export default Home;