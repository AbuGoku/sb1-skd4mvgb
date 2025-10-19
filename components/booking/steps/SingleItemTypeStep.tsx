'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const ITEM_TYPES = [
  'Box',
  'Chair',
  'Mattress',
  'Sofa',
  'Fridge/Freezer',
  'TV',
  'Desk',
  'Other',
];

interface SingleItemTypeStepProps {
  initialValue?: string;
  onComplete: (itemType: string) => void;
}

export function SingleItemTypeStep({ initialValue, onComplete }: SingleItemTypeStepProps) {
  const [selected, setSelected] = useState(initialValue || '');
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
        <h1 className="text-3xl font-semibold mb-2">What is it?</h1>
        <p className="text-[--color-muted]">Select the item you're moving</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {ITEM_TYPES.map((type, idx) => (
          <button
            key={type}
            ref={idx === 0 ? firstButtonRef : null}
            onClick={() => {
              setSelected(type);
              setTimeout(() => onComplete(type), 150);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(type);
                setTimeout(() => onComplete(type), 150);
              }
            }}
            className={`p-4 rounded-lg border-2 transition-all text-center font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
              selected === type
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-white/10 bg-[--color-surface-elev] text-[--color-text] hover:border-primary/50'
            }`}
          >
            {type}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
