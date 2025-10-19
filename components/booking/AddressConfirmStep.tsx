'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Edit2 } from 'lucide-react';
import { Address } from '@/lib/types';

interface AddressConfirmStepProps {
  pickup: Address;
  dropoff: Address;
  onConfirm: () => void;
  onEditPickup: () => void;
  onEditDropoff: () => void;
}

export function AddressConfirmStep({
  pickup,
  dropoff,
  onConfirm,
  onEditPickup,
  onEditDropoff,
}: AddressConfirmStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-semibold mb-2">Confirm your addresses</h2>
        <p className="text-muted-foreground">
          Double-check these details before continuing
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-[--color-surface-elev] border border-white/10 rounded-lg p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 flex-1">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pickup address</p>
                <p className="font-medium text-[--color-text]">
                  {pickup.address1}
                  {pickup.address2 && `, ${pickup.address2}`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {pickup.city}
                  {pickup.county && `, ${pickup.county}`} {pickup.postcode}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onEditPickup}
              className="flex-shrink-0"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="h-8 w-0.5 bg-gradient-to-b from-primary to-accent" />
        </div>

        <div className="bg-[--color-surface-elev] border border-white/10 rounded-lg p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 flex-1">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Drop-off address</p>
                <p className="font-medium text-[--color-text]">
                  {dropoff.address1}
                  {dropoff.address2 && `, ${dropoff.address2}`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {dropoff.city}
                  {dropoff.county && `, ${dropoff.county}`} {dropoff.postcode}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onEditDropoff}
              className="flex-shrink-0"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
        <p className="text-sm text-[--color-text]">
          Distance will be calculated automatically for your quote
        </p>
      </div>

      <Button onClick={onConfirm} size="lg" className="w-full bg-gradient-accent text-white">
        Confirm addresses
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );
}
