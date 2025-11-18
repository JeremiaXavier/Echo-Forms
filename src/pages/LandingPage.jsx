import React from "react";
import { Link } from "react-router-dom"; // Assuming you are using React Router for navigation
import MobileMenu from "../components/MobileMenu";

// If you don't have React Router, you can just use a regular <a> tag:
// <a href="/your-form-path" className="...">Fill Out Form</a>

const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-100 font-sans text-gray-800 antialiased overflow-hidden">
      {/* Header */}
      <header className="relative z-20 p-6">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo - Always visible */}
          <div className="flex items-center">
            <img
              src="/echoforms.png"
              alt="EchoForms Logo"
              className="h-16 w-auto" // Logo height
            />
          </div>

          
          <div className="md:hidden">
            <button
              aria-label="Toggle navigation"
              className="text-gray-700 hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 rounded p-2"
              onClick={() => setIsMobileMenuOpen(true)} // Open menu on click
            >
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          <div className="hidden md:flex md:space-x-8 items-center">
            {" "}
            {/* Added items-center here */}
            <a
              href="#about"
              className="text-lg font-medium text-gray-700 hover:text-green-600 transition duration-300"
            >
              About
            </a>
            <a
              href="#features"
              className="text-lg font-medium text-gray-700 hover:text-green-600 transition duration-300"
            >
              Features
            </a>
            <Link
              to="/login"
              className="text-lg font-medium text-green-600 border border-green-600 px-6 py-2 rounded-lg hover:bg-green-600 hover:text-white transition duration-300 shadow-md"
            >
              Sign In
            </Link>
          </div>
        </nav>
      </header>
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)} // Close menu function
      />

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col md:flex-row items-center justify-center min-h-[calc(100vh-80px)] px-4 py-10 sm:px-6 lg:px-8 max-w-7xl mx-auto gap-12">
        {/* Abstract Background Shapes (green themed) */}
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-lime-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

        {/* Left Content Column */}
        <div className="md:w-1/2 text-center md:text-left relative z-10 p-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
            Collect Data. Export with Ease.{" "}
            <span className="text-green-600 block">With EchoForms.</span>{" "}
            {/* Green accent text */}
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-10 max-w-xl md:max-w-none mx-auto md:mx-0">
            Create stunning, intuitive online forms for surveys, registrations,
            and feedback. Collect text data and export all submissions to CSV
            effortlessly.
          </p>

          {/* Call to Action Button: Vibrant Green */}
          <Link
            to="/my-forms" // CRUCIAL: Update this path to your actual form
            className="inline-flex items-center px-10 py-5 border border-transparent text-xl font-semibold rounded-full shadow-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105 active:scale-95 group"
          >
            Start Your Form Now
            <svg
              className="ml-3 -mr-1 h-6 w-6 transform transition-transform duration-300 group-hover:translate-x-2"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>

        {/* Right Visual Column */}
        <div className="md:w-1/2 flex justify-center items-center relative z-10 p-4">
          {/* Placeholder for an attractive, creative illustration or a device mockup */}
          <div className="relative w-full max-w-lg aspect-video bg-white rounded-3xl shadow-2xl p-6 border border-gray-100 transform rotate-3 hover:rotate-0 transition-transform duration-500 ease-in-out">
            <img
              src="/hero.png" // Placeholder image hint: green background
              alt="EchoForms Preview"
              className="rounded-xl w-full h-full object-cover shadow-lg"
            />
            {/* Some floating elements for extra creativity (green themed) */}
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-lime-400 rounded-full opacity-70 animate-float"></div>
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-teal-400 rounded-full opacity-70 animate-float animation-delay-1000"></div>
          </div>
        </div>
      </main>
      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50 relative z-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
            About EchoForms
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            EchoForms is your straightforward solution for **collecting
            text-based information** effortlessly. Designed with simplicity in
            mind, our platform empowers you to create **small feedback forms,
            quick surveys, and simple registration pages** without any technical
            hassle.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed">
            Focus purely on gathering the data you need. All submissions are
            automatically saved and can be **exported as a clean CSV file** for
            easy analysis in your preferred tools. Please note, EchoForms is
            built specifically for text data and **does not support file
            uploads**, ensuring a streamlined and focused data collection
            experience.
          </p>
        </div>
      </section>
      {/* Optional: Features Section (Example) */}
      <section id="features" className="py-20 bg-white relative z-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
            Why Choose EchoForms?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Feature 1: Intuitive Builder (Green gradient) */}
            <div className="bg-gradient-to-br from-green-50 to-lime-50 p-8 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl text-green-600 mb-4">🌱</div>{" "}
              {/* Plant-themed icon placeholder */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Intuitive Builder
              </h3>
              <p className="text-gray-600">
                Effortlessly create beautiful text-based forms by adding and configuring fields in minutes, no coding required.
              </p>
            </div>
            {/* Feature 2: Effortless Data Export (Green gradient) */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-8 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl text-teal-600 mb-4">🌳</div>{" "}
              {/* Tree-themed icon placeholder for growth/data */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Effortless Export
              </h3>
              <p className="text-gray-600">
                Get all your collected text submissions organized into a single,
                downloadable CSV file.
              </p>
            </div>
            {/* Feature 3: Simple Data Collection (Green gradient) */}
            <div className="bg-gradient-to-br from-lime-50 to-green-50 p-8 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl text-lime-600 mb-4">🌿</div>{" "}
              {/* Leaf-themed icon placeholder */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Simple Data Collection
              </h3>
              <p className="text-gray-600">
                Streamline your data gathering process, perfect for surveys,
                contacts, and quick feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-transparent py-8 px-6 text-center text-gray-800 text-sm">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Branding Section */}
        <div className="flex items-center space-x-3">
          
          <a href="https://jeremiaxavier.web.app" target="_blank" rel="noopener noreferrer">
            <img
              src="/logo.png"
              alt="EchoForms Logo"
              className="h-3 "
            />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs mt-4 md:mt-0">
          &copy; {new Date().getFullYear()} EchoForms. All rights reserved.
        </p>
      </div>
        {/* You can add footer links here */}
      </footer>

      {/* --- Inline CSS for simple animations (unchanged from previous) --- */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite cubic-bezier(0.6, 0.2, 0.4, 0.8);
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        /* Delay utilities for blob animation */
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animation-delay-1000 { animation-delay: 1s; } /* For float */
      `}</style>
    </div>
  );
};

export default LandingPage;
