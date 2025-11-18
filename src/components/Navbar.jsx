import { useState, useRef, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Navbar({ user, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  const handleClickOutside = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const avatarUrl =
    user?.photoURL ||
    "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff&bold=true";

  return (
    <nav className="bg-white border-b shadow-sm py-4 px-6 flex justify-between items-center">
      <img src="/echoforms.png" alt="" className="w-45" />
      <div className="relative" ref={dropdownRef}>
        <img
          src={avatarUrl}
          alt="User Avatar"
          referrerPolicy="no-referrer"
          className="w-10 h-10 rounded-full border-2 border-blue-500 cursor-pointer"
          onClick={toggleDropdown}
        />

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-md z-50">
            <button
              onClick={onLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
