// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import CardItem from '../components/CardItem';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { token, user } = useAuth();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await axios.get('/api/cards', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCards(res.data.cards || []);
      } catch (err) {
        console.error('Failed to fetch cards', err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchCards();
  }, [token]);

  const handleDelete = async (cardId) => {
    if (!window.confirm('Are you sure you want to delete this card?')) return;
    try {
      await axios.delete(`/api/cards/${cardId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCards((prev) => prev.filter((c) => c._id !== cardId));
    } catch (err) {
      console.error('Failed to delete card', err);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="page-enter p-6 max-w-6xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero Section */}
      <div className="mb-8 mt-4">
        <motion.h1
          className="text-3xl font-bold text-white mb-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Your Memory Cards
        </motion.h1>
        <motion.p
          className="text-gray-400"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {cards.length > 0
            ? `You have ${cards.length} card${cards.length > 1 ? 's' : ''}. Click on one to view it.`
            : 'Create your first AI-powered memory card.'}
        </motion.p>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="spinner" />
          <p className="text-gray-400 text-sm">Loading your cards...</p>
        </div>
      ) : cards.length === 0 ? (
        /* Empty State */
        <motion.div
          className="glass text-center py-20 px-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-6xl block mb-4">🎴</span>
          <h2 className="text-xl font-semibold text-white mb-2">No cards yet</h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Create your first personalized memory card powered by AI. Share your memories and we'll craft something beautiful.
          </p>
          <button
            onClick={() => navigate('/create')}
            className="btn-primary inline-block w-auto px-8"
          >
            ✨ Create Your First Card
          </button>
        </motion.div>
      ) : (
        /* Card Grid */
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {cards.map((card) => (
            <motion.div key={card._id} variants={itemVariants}>
              <CardItem card={card} onDelete={handleDelete} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;
