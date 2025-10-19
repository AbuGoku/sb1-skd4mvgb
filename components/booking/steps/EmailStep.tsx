'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';

interface EmailStepProps {
  initialValue?: string;
  onComplete: (email: string) => void;
}

export function EmailStep({ initialValue, onComplete }: EmailStepProps) {
  const [email, setEmail] = useState(initialValue || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      onComplete(email.trim());
    }
  };

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">Email address</h1>
        <p className="text-[--color-muted]">We'll send your confirmation here</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          ref={inputRef}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. john@example.com"
          className="text-lg py-6 bg-[--color-surface-elev] border-white/10 text-[--color-text] placeholder:text-[--color-muted]"
          autoComplete="email"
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
