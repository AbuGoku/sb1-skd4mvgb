'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface WholePlaceSizeStepProps {
  initialValue?: string;
  onComplete: (size: string) => void;
}

const PROPERTY_SIZES = [
  { value: 'room', label: 'Room / Studio' },
  { value: '1bed', label: '1-bedroom' },
  { value: '2bed', label: '2-bedroom' },
  { value: '3bed+', label: '3+ bedroom' },
];

export function WholePlaceSizeStep({ initialValue, onComplete }: WholePlaceSizeStepProps) {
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
        <h1 className="text-3xl font-semibold mb-2">Property size</h1>
        <p className="text-[--color-muted]">What size is your place?</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {PROPERTY_SIZES.map((size, idx) => (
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
