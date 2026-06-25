// src/pages/CardCreator.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const CardCreator = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    recipient: '',
    relationship: '',
    occasion: '',
    matter: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post(
        '/api/cards/generate',
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const { card } = res.data;
      navigate(`/card/${card._id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate card. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const occasions = ['Birthday', 'Anniversary', 'Graduation', 'Thank You', 'Get Well Soon', 'Holiday', 'Just Because'];

  return (
    <motion.div
      className="page-enter p-6 max-w-2xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mt-4 mb-8">
        <motion.h1
          className="text-3xl font-bold text-white mb-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Create a Memory Card
        </motion.h1>
        <motion.p
          className="text-gray-400"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Share the card matter and our AI agents will turn it into polished card text.
        </motion.p>
      </div>

      <motion.div
        className="glass p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        {/* Error */}
        {error && (
          <motion.div
            className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-red-400 text-sm">{error}</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Recipient */}
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-medium">
              Recipient Name
            </label>
            <input
              name="recipient"
              type="text"
              placeholder="Who is this card for?"
              className="input-glass"
              value={form.recipient}
              onChange={handleChange}
              required
            />
          </div>

          {/* Relationship */}
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-medium">
              Your Relationship
            </label>
            <input
              name="relationship"
              type="text"
              placeholder="e.g., best friend, mother, colleague"
              className="input-glass"
              value={form.relationship}
              onChange={handleChange}
              required
            />
          </div>

          {/* Occasion */}
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-medium">
              Occasion
            </label>
            <input
              name="occasion"
              type="text"
              placeholder="e.g., Birthday, Anniversary"
              className="input-glass"
              value={form.occasion}
              onChange={handleChange}
              required
              list="occasion-suggestions"
            />
            <datalist id="occasion-suggestions">
              {occasions.map((o) => (
                <option key={o} value={o} />
              ))}
            </datalist>
          </div>

          {/* Card matter */}
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-medium">
              Card Matter
            </label>
            <textarea
              name="matter"
              placeholder="Write the rough message, memories, notes, tone, or points you want included..."
              className="input-glass h-44 resize-none"
              value={form.matter}
              onChange={handleChange}
              required
            />
            <p className="text-xs text-gray-500 mt-1 ml-1">
              The agents will plan the tone, draft the card, then edit it into a final message.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-primary mt-2"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                AI agents are crafting your card...
              </span>
            ) : (
              'Generate Card with Agentic AI'
            )}
          </button>
        </form>
      </motion.div>

      {/* Back button */}
      <motion.div
        className="mt-4 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <button
          onClick={() => navigate('/dashboard')}
          className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
        >
          ← Back to Dashboard
        </button>
      </motion.div>
    </motion.div>
  );
};

export default CardCreator;
