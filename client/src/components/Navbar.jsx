import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

function Navbar() {
  const location = useLocation();
  const { favorites } = useApp();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/mix', label: 'Create Mix' },
    { path: '/favorites', label: `Favorites ${favorites.length > 0 ? `(${favorites.length})` : ''}` },
    { path: '/about', label: 'About' },
  ];

  return (
    <nav className="bg-white/70 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b-2 border-orange-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img 
              src="/images/moodmix-logo.png" 
              alt="MoodMix Logo" 
              className="h-12 w-auto group-hover:scale-110 transition-transform drop-shadow-lg"
            />
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-gradient-to-r from-orange-600 to-yellow-500 text-white shadow-md border-2 border-orange-700'
                    : 'text-gray-700 hover:bg-orange-100 hover:text-orange-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
