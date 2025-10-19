'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';

interface PhoneStepProps {
  initialValue?: string;
  onComplete: (phone: string) => void;
}

function normalizeUKPhone(input: string): string {
  const cleaned = input.replace(/\D/g, '');

  if (cleaned.startsWith('44')) {
    return `+${cleaned}`;
  }

  if (cleaned.startsWith('0')) {
    return `+44${cleaned.slice(1)}`;
  }

  if (cleaned.length === 10) {
    return `+44${cleaned}`;
  }

  return `+${cleaned}`;
}

export function PhoneStep({ initialValue, onComplete }: PhoneStepProps) {
  const [phone, setPhone] = useState(initialValue || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      const normalized = normalizeUKPhone(phone);
      onComplete(normalized);
    }
  };

  const cleaned = phone.replace(/\D/g, '');
  const isValid = cleaned.length >= 10;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-semibold mb-2">Phone number</h1>
        <p className="text-[--color-muted]">So we can reach you about your booking</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Input
            ref={inputRef}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="07123 456789 or +44 7123 456789"
            className="text-lg py-6 bg-[--color-surface-elev] border-white/10 text-[--color-text] placeholder:text-[--color-muted]"
            autoComplete="tel"
            required
          />
          <p className="text-xs text-[--color-muted] mt-2">
            UK numbers only
          </p>
        </div>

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
