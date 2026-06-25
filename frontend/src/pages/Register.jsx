// src/pages/Register.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      {/* Floating decorative orbs */}
      <div className="absolute top-32 right-32 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-16 left-16 w-72 h-72 bg-secondary-500/15 rounded-full blur-3xl animate-float-delayed pointer-events-none" />

      <motion.div
        className="glass p-10 w-full max-w-md relative"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.span
            className="text-4xl block mb-3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            🎨
          </motion.span>
          <h1 className="text-2xl font-bold text-white mb-1">Create Account</h1>
          <p className="text-gray-400 text-sm">Start creating personalized memory cards</p>
        </div>

        {/* Error */}
        {error && (
          <motion.div
            className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mb-5"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-red-400 text-sm text-center">{error}</p>
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-medium">Name</label>
            <input
              type="text"
              placeholder="Your full name"
              className="input-glass"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="input-glass"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-medium">Password</label>
            <input
              type="password"
              placeholder="Min. 6 characters"
              className="input-glass"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>
          <button
            type="submit"
            className="btn-primary mt-2"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating account...
              </span>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <span
            className="text-primary-300 cursor-pointer hover:text-primary-200 font-medium transition-colors"
            onClick={() => navigate('/login')}
          >
            Sign in
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
