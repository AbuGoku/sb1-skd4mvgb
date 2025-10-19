'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface GroupSizeStepProps {
  initialValue?: string;
  onComplete: (size: string) => void;
}

const SIZES = [
  { value: 'room', label: 'Room / Studio' },
  { value: '1bed', label: '1-bedroom' },
];

export function GroupSizeStep({ initialValue, onComplete }: GroupSizeStepProps) {
  const [selected, setSelected] = useState(initialValue || '');
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
  }, []);

  const handleSelect = (size: string) => {
    setSelected(size);
    setTimeout(() => onComplete(size), 150);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">Average size per person</h1>
        <p className="text-[--color-muted]">Typical amount each person is moving</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {SIZES.map((size, idx) => (
          <button
            key={size.value}
            ref={idx === 0 ? firstButtonRef : null}
            onClick={() => handleSelect(size.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelect(size.value);
              }
            }}
            className={`p-4 rounded-lg border-2 transition-all text-center font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
              selected === size.value
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-white/10 bg-[--color-surface-elev] text-[--color-text] hover:border-primary/50'
            }`}
          >
            {size.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
