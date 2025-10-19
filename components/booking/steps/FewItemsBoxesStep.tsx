'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { BoxesBand } from '@/lib/types';

interface FewItemsBoxesStepProps {
  initialValue?: BoxesBand;
  onComplete: (boxBand: BoxesBand) => void;
}

const BOX_BANDS: BoxesBand[] = ['0-5', '6-10', '11-20', '21+'];

export function FewItemsBoxesStep({ initialValue, onComplete }: FewItemsBoxesStepProps) {
  const [selected, setSelected] = useState<BoxesBand | ''>(initialValue || '');
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
  }, []);

  const handleSelect = (band: BoxesBand) => {
    setSelected(band);
    setTimeout(() => onComplete(band), 150);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">Number of boxes</h1>
        <p className="text-[--color-muted]">Roughly how many boxes do you have?</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {BOX_BANDS.map((band, idx) => (
          <button
            key={band}
            ref={idx === 0 ? firstButtonRef : null}
            onClick={() => handleSelect(band)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelect(band);
              }
            }}
            className={`p-4 rounded-lg border-2 transition-all text-center font-medium text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
              selected === band
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-white/10 bg-[--color-surface-elev] text-[--color-text] hover:border-primary/50'
            }`}
          >
            {band === '0-5' ? '0-5 boxes' : `${band} boxes`}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
