'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';

interface NameStepProps {
  initialValue?: string;
  onComplete: (name: string) => void;
}

export function NameStep({ initialValue, onComplete }: NameStepProps) {
  const [name, setName] = useState(initialValue || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length >= 2) {
      onComplete(name.trim());
    }
  };

  const isValid = name.trim().length >= 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">Your name</h1>
        <p className="text-[--color-muted]">So we know who to contact</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. John Smith"
          className="text-lg py-6 bg-[--color-surface-elev] border-white/10 text-[--color-text] placeholder:text-[--color-muted]"
          autoComplete="name"
          required
        />

        <Button
          type="submit"
          size="lg"
          disabled={!isValid}
          className="w-full bg-gradient-accent text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </form>
    </motion.div>
  );
}
