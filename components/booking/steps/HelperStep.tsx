'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Users, User } from 'lucide-react';

interface HelperStepProps {
  initialValue?: boolean;
  onComplete: (needsHelper: boolean) => void;
  title?: string;
}

export function HelperStep({ initialValue, onComplete, title = 'Need an extra helper?' }: HelperStepProps) {
  const [selected, setSelected] = useState<boolean | null>(initialValue !== undefined ? initialValue : null);
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
  }, []);

  const handleSelect = (value: boolean) => {
    setSelected(value);
    setTimeout(() => onComplete(value), 150);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">{title}</h1>
        <p className="text-[--color-muted]">Extra hands help with heavy or awkward items</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          ref={firstButtonRef}
          onClick={() => handleSelect(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleSelect(false);
            }
          }}
          className={`p-6 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
            selected === false
              ? 'border-primary bg-primary/10'
              : 'border-white/10 bg-[--color-surface-elev] hover:border-primary/50'
          }`}
        >
          <User className="w-8 h-8 mb-3 text-[--color-muted] mx-auto" />
          <div className="font-semibold text-center text-[--color-text]">No, I'm good</div>
        </button>

        <button
          onClick={() => handleSelect(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleSelect(true);
            }
          }}
          className={`p-6 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
            selected === true
              ? 'border-primary bg-primary/10'
              : 'border-white/10 bg-[--color-surface-elev] hover:border-primary/50'
          }`}
        >
          <Users className="w-8 h-8 mb-3 text-[--color-muted] mx-auto" />
          <div className="font-semibold text-center text-[--color-text]">Yes, add helper</div>
        </button>
      </div>
    </motion.div>
  );
}
