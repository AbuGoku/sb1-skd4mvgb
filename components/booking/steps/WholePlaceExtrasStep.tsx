'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface WholePlaceExtrasStepProps {
  initialValue?: string[];
  onComplete: (extras: string[]) => void;
}

const EXTRAS = [
  { value: 'disassembly', label: 'Furniture disassembly' },
  { value: 'fragile', label: 'Fragile items' },
  { value: 'boxes', label: '20+ boxes' },
];

export function WholePlaceExtrasStep({ initialValue = [], onComplete }: WholePlaceExtrasStepProps) {
  const [selected, setSelected] = useState<string[]>(initialValue);
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
  }, []);

  const handleToggle = (value: string) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleSubmit = () => {
    onComplete(selected);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.target === e.currentTarget) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
      onKeyDown={handleKeyDown}
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">Any extras?</h1>
        <p className="text-[--color-muted]">Select all that apply (optional)</p>
      </div>

      <div className="space-y-3">
        {EXTRAS.map((extra, idx) => (
          <button
            key={extra.value}
            ref={idx === 0 ? firstButtonRef : null}
            onClick={() => handleToggle(extra.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggle(extra.value);
              }
            }}
            className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
              selected.includes(extra.value)
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-white/10 bg-[--color-surface-elev] text-[--color-text] hover:border-primary/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  selected.includes(extra.value)
                    ? 'bg-primary border-primary'
                    : 'border-white/20'
                }`}
              >
                {selected.includes(extra.value) && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span>{extra.label}</span>
            </div>
          </button>
        ))}
      </div>

      <Button
        onClick={handleSubmit}
        size="lg"
        className="w-full bg-gradient-accent text-white"
      >
        Continue
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );
}
