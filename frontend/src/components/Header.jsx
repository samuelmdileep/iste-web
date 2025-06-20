import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" height={30} width={30} />
          <span className="text-lg font-semibold">ISTE MACE</span>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="flex space-x-6 text-sm font-medium">
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-400 transition-colors">About</Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-blue-400 transition-colors">Events</Link>
            </li>
           <li>
              <Link to="/certificate" className="hover:text-blue-400 transition-colors">Certificate</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
            </li>
            
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
