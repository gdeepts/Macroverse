// components/dashboard/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const Navbar = ({ credits }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <span className="text-2xl">🥗</span>
            <span className="text-xl font-bold text-green-600">NutriScan</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/dashboard" 
              className="text-gray-700 hover:text-green-600 font-medium"
            >
              Dashboard
            </Link>
            <Link 
              to="/scan" 
              className="text-gray-700 hover:text-green-600 font-medium"
            >
              Scan Food
            </Link>
            <Link 
              to="/reports" 
              className="text-gray-700 hover:text-green-600 font-medium"
            >
              Reports
            </Link>

            {/* Credits Badge */}
            <div className="bg-green-100 px-4 py-2 rounded-full">
              <span className="text-green-700 font-semibold">
                {credits} Credits
              </span>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center space-x-2 text-gray-700 hover:text-green-600"
              >
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">
                  {user?.email?.[0].toUpperCase()}
                </div>
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowMenu(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="md:hidden text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className="md:hidden bg-white border-t">
          <Link to="/dashboard" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">
            Dashboard
          </Link>
          <Link to="/scan" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">
            Scan Food
          </Link>
          <Link to="/reports" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">
            Reports
          </Link>
          <Link to="/profile" className="block px-4 py-3 text-gray-700 hover:bg-gray-100">
            Profile
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 text-red-600 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;