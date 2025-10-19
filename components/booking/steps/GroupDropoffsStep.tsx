'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Plus, Minus } from 'lucide-react';

interface GroupDropoffsStepProps {
  initialValue?: number;
  onComplete: (count: number) => void;
}

export function GroupDropoffsStep({ initialValue = 1, onComplete }: GroupDropoffsStepProps) {
  const [count, setCount] = useState(initialValue);
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    onComplete(count);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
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
        <h1 className="text-3xl font-semibold mb-2">Number of drop-offs</h1>
        <p className="text-[--color-muted]">How many different destinations?</p>
      </div>

      <div className="flex items-center justify-center gap-6">
        <button
          onClick={() => setCount(Math.max(1, count - 1))}
          className="w-14 h-14 rounded-full border-2 border-white/10 bg-[--color-surface-elev] hover:border-primary/50 transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface]"
          disabled={count === 1}
        >
          <Minus className="w-6 h-6 text-[--color-text]" />
        </button>

        <div className="text-6xl font-bold text-[--color-text] min-w-[100px] text-center">
          {count}
        </div>

        <button
          ref={firstButtonRef}
          onClick={() => setCount(Math.min(5, count + 1))}
          className="w-14 h-14 rounded-full border-2 border-white/10 bg-[--color-surface-elev] hover:border-primary/50 transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface]"
          disabled={count === 5}
        >
          <Plus className="w-6 h-6 text-[--color-text]" />
        </button>
      </div>

      <p className="text-center text-sm text-[--color-muted]">1 to 5 destinations</p>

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
