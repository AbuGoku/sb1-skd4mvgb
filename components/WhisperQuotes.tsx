'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
  "Why hire a van when you can book a man with a van for the exact time you need — and pay less?",
  "Skip van hire: no deposits, no liability, no hassle.",
  "Pay only for the time you need — we handle the rest.",
  "Moving doesn't have to mean renting. Book a pro instead.",
  "No fuel costs, no return trips — just your move, done right.",
];

export function WhisperQuotes() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-8 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={currentIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="text-sm italic text-[--color-muted] max-w-2xl text-center px-4"
          style={{ opacity: 0.5 }}
        >
          {quotes[currentIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
