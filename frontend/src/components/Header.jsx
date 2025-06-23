import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link'; // ✅ important
import isteLogo from '/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navItems = [
    { name: 'Home', type: 'hash', href: '/#home' },
    { name: 'About', type: 'hash', href: '/#about' },
    { name: 'Events', type: 'hash', href: '/#events' },
    { name: 'Certificate', type: 'link', href: '/certificate' },
    { name: 'Contact', type: 'hash', href: '/#contact' }
  ];

  const renderNavLink = (item) => {
    const commonClass =
      "text-white px-3 py-1 text-sm md:text-base font-medium transition-colors duration-200 hover:bg-white hover:text-black rounded-md";

    return item.type === 'hash' ? (
      <HashLink
        key={item.name}
        smooth
        to={item.href}
        className={commonClass}
        onClick={() => setIsMenuOpen(false)}
      >
        {item.name}
      </HashLink>
    ) : (
      <Link
        key={item.name}
        to={item.href}
        className={commonClass}
        onClick={() => setIsMenuOpen(false)}
      >
        {item.name}
      </Link>
    );
  };

  return (
    <header className="bg-black text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src={isteLogo} alt="ISTE Logo" className="h-8 w-auto" />
            <span className="text-2xl font-bold tracking-wide">ISTE MACE</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map(renderNavLink)}
          </nav>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-gray-300 focus:outline-none transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <nav className="flex flex-col space-y-2">
            {navItems.map(renderNavLink)}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
