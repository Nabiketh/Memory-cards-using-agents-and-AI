// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      {/* Floating decorative orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary-500/15 rounded-full blur-3xl animate-float-delayed pointer-events-none" />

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
            ✨
          </motion.span>
          <h1 className="text-2xl font-bold text-white mb-1">Welcome Back</h1>
          <p className="text-gray-400 text-sm">Sign in to your MemoryCards account</p>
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
              placeholder="••••••••"
              className="input-glass"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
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
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{' '}
          <span
            className="text-primary-300 cursor-pointer hover:text-primary-200 font-medium transition-colors"
            onClick={() => navigate('/register')}
          >
            Create one
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
