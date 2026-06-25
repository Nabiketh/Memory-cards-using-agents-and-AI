// src/components/Navbar.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      className="glass-light sticky top-0 z-50 px-6 py-3 mx-4 mt-4 flex items-center justify-between"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate('/dashboard')}
      >
        <span className="text-2xl">✨</span>
        <span className="text-lg font-bold bg-gradient-to-r from-primary-300 to-secondary-300 bg-clip-text text-transparent">
          MemoryCards AI
        </span>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/dashboard')}
          className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            isActive('/dashboard')
              ? 'bg-white/10 text-white'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          My Cards
        </button>
        <button
          onClick={() => navigate('/create')}
          className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            isActive('/create')
              ? 'bg-white/10 text-white'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          + Create
        </button>
      </div>

      {/* User section */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-400">
          Hey, <span className="text-white font-medium">{user?.name || 'User'}</span>
        </span>
        <button
          onClick={handleLogout}
          className="btn-secondary text-xs py-1.5 px-3"
        >
          Logout
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
