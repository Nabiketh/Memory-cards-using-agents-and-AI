// src/pages/CardViewer.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const CardViewer = () => {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const res = await axios.get(`/api/cards/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCard(res.data.card);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load card');
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchCard();
  }, [id, token]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await axios.get(`/api/cards/${id}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${card.recipient || 'card'}-${card.occasion || 'memory'}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('PDF download failed', err);
      alert('Failed to download PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="spinner" />
        <p className="text-gray-400 text-sm">Loading your card...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <span className="text-4xl">😔</span>
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-secondary"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <motion.div
      className="page-enter p-6 max-w-3xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Card Display */}
      <motion.div
        className="mt-4 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        {/* Card Header */}
        <div className="glass p-8 mb-1 rounded-b-none border-b-0">
          <div className="flex items-start justify-between mb-4">
            <div>
              <motion.h1
                className="text-2xl font-bold text-white mb-1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {card.title || 'Your Card'}
              </motion.h1>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <span>To: <span className="text-primary-300 font-medium">{card.recipient}</span></span>
                {card.occasion && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span>{card.occasion}</span>
                  </>
                )}
                {card.relationship && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span>{card.relationship}</span>
                  </>
                )}
              </div>
            </div>
            <span className="text-3xl">💌</span>
          </div>
        </div>

        {/* Card Body — the actual message */}
        <div className="glass rounded-t-none border-t-0">
          <div className="p-8 pt-6">
            {/* Message */}
            <div className="bg-white/[0.03] rounded-2xl p-6 border border-white/[0.06]">
              <p className="text-gray-200 leading-relaxed whitespace-pre-wrap text-[0.95rem]">
                {card.message || 'No message generated.'}
              </p>
              {card.closing && (
                <p className="text-primary-300 mt-4 italic text-right text-sm">
                  {card.closing}
                </p>
              )}
            </div>

            {/* Image if exists */}
            {card.imageUrl && (
              <motion.img
                src={card.imageUrl}
                alt="Card visual"
                className="w-full rounded-xl mt-6 border border-white/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              />
            )}

            {/* Meta */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/[0.06]">
              <p className="text-xs text-gray-500">
                Created {new Date(card.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              <p className="text-xs text-gray-600">
                MemoryCards AI ✨
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="flex flex-wrap gap-3 mt-6 justify-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={handleDownload}
          className="btn-accent flex items-center gap-2"
          disabled={downloading}
        >
          {downloading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>📥 Download PDF</>
          )}
        </button>
        <button
          onClick={() => navigate('/create')}
          className="btn-primary w-auto px-6"
        >
          ✨ Create Another
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-secondary"
        >
          ← Dashboard
        </button>
      </motion.div>
    </motion.div>
  );
};

export default CardViewer;
