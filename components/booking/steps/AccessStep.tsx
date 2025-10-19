'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { AccessDetails, StairsLevel, ParkingDistance } from '@/lib/types';

interface AccessStepProps {
  initialValue?: AccessDetails;
  onComplete: (access: AccessDetails) => void;
}

export function AccessStep({ initialValue, onComplete }: AccessStepProps) {
  const [stairsPickup, setStairsPickup] = useState<StairsLevel>(
    initialValue?.stairsPickup || 'lift'
  );
  const [stairsDropoff, setStairsDropoff] = useState<StairsLevel>(
    initialValue?.stairsDropoff || 'lift'
  );
  const [parkingDistance, setParkingDistance] = useState<ParkingDistance>(
    initialValue?.parkingDistance || '<10'
  );

  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
  }, []);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    onComplete({
      stairsPickup,
      stairsDropoff,
      parkingDistance,
    });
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
        <h1 className="text-3xl font-semibold mb-2">Access details</h1>
        <p className="text-[--color-muted]">Help us prepare the right equipment</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-3 text-[--color-text]">
            Pickup stairs
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: 'lift' as StairsLevel, label: 'Lift' },
              { value: '0-1' as StairsLevel, label: '0-1' },
              { value: '2+' as StairsLevel, label: '2+' },
            ].map((item, idx) => (
              <button
                key={item.value}
                ref={idx === 0 ? firstButtonRef : null}
                type="button"
                onClick={() => setStairsPickup(item.value)}
                className={`p-3 rounded-lg border-2 transition-all font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
                  stairsPickup === item.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-white/10 bg-[--color-surface-elev] text-[--color-text] hover:border-primary/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-3 text-[--color-text]">
            Drop-off stairs
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: 'lift' as StairsLevel, label: 'Lift' },
              { value: '0-1' as StairsLevel, label: '0-1' },
              { value: '2+' as StairsLevel, label: '2+' },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setStairsDropoff(item.value)}
                className={`p-3 rounded-lg border-2 transition-all font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
                  stairsDropoff === item.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-white/10 bg-[--color-surface-elev] text-[--color-text] hover:border-primary/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-3 text-[--color-text]">
            Parking distance
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: '<10' as ParkingDistance, label: '<10m' },
              { value: '10-30' as ParkingDistance, label: '10-30m' },
              { value: '>30' as ParkingDistance, label: '>30m' },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setParkingDistance(item.value)}
                className={`p-3 rounded-lg border-2 transition-all font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[--color-surface] ${
                  parkingDistance === item.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-white/10 bg-[--color-surface-elev] text-[--color-text] hover:border-primary/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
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
