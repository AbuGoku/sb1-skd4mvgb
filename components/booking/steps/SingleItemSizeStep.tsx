'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ItemSize } from '@/lib/types';

interface SingleItemSizeStepProps {
  initialValue?: ItemSize;
  onComplete: (size: ItemSize) => void;
}

const SIZES: { value: ItemSize; label: string; description: string }[] = [
  { value: 'small', label: 'Small', description: 'Fits in a car' },
  { value: 'medium', label: 'Medium', description: 'Chair-sized' },
  { value: 'large', label: 'Large', description: 'Sofa or desk' },
  { value: 'bulky', label: 'Bulky', description: 'Large appliance' },
];

export function SingleItemSizeStep({ initialValue, onComplete }: SingleItemSizeStepProps) {
  const [selected, setSelected] = useState<ItemSize | ''>(initialValue || '');
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">How big is it?</h1>
        <p className="text-[--color-muted]">Select the size that best fits</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {SIZES.map((size, idx) => (
          <button
            key={size.value}
            ref={idx === 0 ? firstButtonRef : null}
            onClick={() => {
              setSelected(size.value);
              setTimeout(() => onComplete(size.value), 150);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(size.value);
                setTimeout(() => onComplete(size.value), 150);
              }
            }}
            className={`p-4 rounded-lg border-2 transition-all text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
              selected === size.value
                ? 'border-primary bg-primary/10'
                : 'border-white/10 bg-[--color-surface-elev] hover:border-primary/50'
            }`}
          >
            <div className="font-semibold text-lg mb-1 text-[--color-text]">{size.label}</div>
            <div className="text-sm text-[--color-muted]">{size.description}</div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
