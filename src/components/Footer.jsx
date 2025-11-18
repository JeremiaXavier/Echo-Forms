export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-600 py-6 mt-16">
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
    </footer>
  );
}
