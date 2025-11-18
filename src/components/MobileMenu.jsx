import React from 'react';
import { Link } from 'react-router-dom';

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <div
      className={`fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out
                  ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                  bg-white md:hidden flex flex-col`}
    >
      {/* Menu Header with Logo and Close Button */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        {/* EchoForms Logo Image */}
        <div className="flex items-center">
            <img
              src="/echoforms.png" // Use the same path as your main header logo
              alt="EchoForms Logo"
              className="h-12 w-auto" // Adjust height as needed, e.g., h-10, h-14
            />
        </div>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="text-gray-700 hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 rounded p-2"
        >
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col items-center justify-center flex-grow space-y-8 text-2xl font-semibold">
      <a
          href="#about"
          onClick={onClose}
          className="text-gray-800 hover:text-green-600 transition duration-300 py-2"
        >
          About
        </a>
        <a
          href="#features"
          onClick={onClose}
          className="text-gray-800 hover:text-green-600 transition duration-300 py-2"
        >
          Features
        </a>
        
        <Link
          to="/login"
          onClick={onClose}
          className="text-green-600 border border-green-600 px-8 py-3 rounded-full hover:bg-green-600 hover:text-white transition duration-300 shadow-md"
        >
          Sign In
        </Link>
      </nav>

      {/* Optional: Footer or branding at the bottom of the mobile menu */}
      <div className="p-6 text-center text-gray-500 text-sm border-t border-gray-100">
        &copy; {new Date().getFullYear()} EchoForms.
      </div>
    </div>
  );
};

export default MobileMenu;