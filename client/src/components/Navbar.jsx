// ============================================================
// components/Navbar.jsx — Top navigation bar
// ============================================================
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors
        ${location.pathname === to
          ? 'bg-brand-50 text-brand-700'
          : 'text-gray-600 hover:text-brand-700 hover:bg-brand-50'}`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-semibold text-gray-900">
            <span className="w-2 h-2 rounded-full bg-brand-500 inline-block"></span>
            TrendAI
          </Link>

          {/* Nav links (only when logged in) */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {navLink('/dashboard',   'Dashboard')}
              {navLink('/predictions', 'Predictions')}
              {navLink('/sentiment',   'Sentiment')}
              {navLink('/reports',     'Reports')}
            </div>
          )}

          {/* Auth buttons */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-gray-500 hidden sm:block">
                  Hi, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm px-3 py-1.5 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login"
                  className="text-sm text-gray-600 hover:text-brand-700 transition-colors">
                  Login
                </Link>
                <Link to="/register"
                  className="text-sm px-3 py-1.5 rounded-md bg-brand-500 text-white hover:bg-brand-700 transition-colors">
                  Sign up
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
