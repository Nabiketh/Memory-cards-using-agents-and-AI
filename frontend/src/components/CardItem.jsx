// src/components/CardItem.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

/**
 * Card preview component with glassmorphism and hover glow effect.
 * Props:
 *   - card: { _id, title, recipient, occasion, relationship, createdAt }
 *   - onDelete: optional delete handler
 */
const CardItem = ({ card, onDelete }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/card/${card._id}`);
  };

  const occasionEmojis = {
    birthday: '🎂',
    anniversary: '💍',
    graduation: '🎓',
    'thank you': '🙏',
    'get well soon': '💐',
    holiday: '🎄',
    'just because': '💝',
  };

  const emoji = occasionEmojis[card.occasion?.toLowerCase()] || '💌';

  return (
    <motion.div
      className="glass card-glow p-5 cursor-pointer group relative"
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      layout
    >
      {/* Delete button */}
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card._id);
          }}
          className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg bg-white/5 text-gray-500 hover:bg-red-500/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200 text-xs"
          title="Delete card"
        >
          ✕
        </button>
      )}

      {/* Emoji & Occasion tag */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{emoji}</span>
        {card.occasion && (
          <span className="text-[0.65rem] uppercase tracking-wider font-semibold text-primary-300/70 bg-primary-500/10 px-2.5 py-1 rounded-full">
            {card.occasion}
          </span>
        )}
      </div>

      {/* Title */}
      <h2 className="text-base font-semibold text-white mb-1 truncate group-hover:text-primary-200 transition-colors">
        {card.title || 'Untitled Card'}
      </h2>

      {/* Recipient */}
      <p className="text-sm text-gray-400 mb-3">
        To: <span className="text-gray-300">{card.recipient}</span>
        {card.relationship && (
          <span className="text-gray-500"> · {card.relationship}</span>
        )}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
        <p className="text-xs text-gray-500">
          {new Date(card.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>
        <span className="text-xs text-gray-500 group-hover:text-primary-400 transition-colors">
          View →
        </span>
      </div>
    </motion.div>
  );
};

export default CardItem;
