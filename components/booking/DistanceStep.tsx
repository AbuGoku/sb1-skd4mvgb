'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Navigation } from 'lucide-react';
import { Address } from '@/lib/types';
import { getDistanceService } from '@/lib/services/distance';

interface DistanceStepProps {
  pickup: Address;
  dropoff: Address;
  onComplete: (distanceMiles: number) => void;
}

export function DistanceStep({ pickup, dropoff, onComplete }: DistanceStepProps) {
  const [distance, setDistance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    calculateDistance();
  }, [pickup, dropoff]);

  const calculateDistance = async () => {
    setLoading(true);
    setError('');

    try {
      const service = getDistanceService();
      const miles = await service.getDistanceMiles(
        { lat: pickup.lat, lng: pickup.lng },
        { lat: dropoff.lat, lng: dropoff.lng }
      );

      setDistance(Math.round(miles * 10) / 10);
    } catch (err) {
      setError('Failed to calculate distance. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-semibold mb-2">Journey distance</h2>
        <p className="text-muted-foreground">
          Calculated route between pickup and dropoff
        </p>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Navigation className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">From</p>
              <p className="font-medium">
                {pickup.address1}, {pickup.city} {pickup.postcode}
              </p>
            </div>

            <div className="h-px bg-border" />

            <div>
              <p className="text-sm text-muted-foreground">To</p>
              <p className="font-medium">
                {dropoff.address1}, {dropoff.city} {dropoff.postcode}
              </p>
            </div>
          </div>
        </div>

        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            <p className="text-sm text-muted-foreground mt-3">
              Calculating distance...
            </p>
          </div>
        )}

        {!loading && distance !== null && (
          <div className="text-center py-6">
            <div className="text-5xl font-bold text-primary">{distance}</div>
            <div className="text-xl text-muted-foreground mt-1">miles</div>
            <p className="text-sm text-muted-foreground mt-3">
              Estimated straight-line distance
            </p>
          </div>
        )}

        {error && (
          <div className="text-center py-6 text-destructive">
            <p>{error}</p>
            <Button variant="outline" onClick={calculateDistance} className="mt-3">
              Try again
            </Button>
          </div>
        )}
      </div>

      {!loading && distance !== null && (
        <Button
          onClick={() => onComplete(distance)}
          size="lg"
          className="w-full"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      )}
    </motion.div>
  );
}
