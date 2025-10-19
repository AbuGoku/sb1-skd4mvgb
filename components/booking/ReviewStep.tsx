'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { MapPin, Calendar, Package, User, Mail, Phone, Navigation, AlertCircle, CheckCircle } from 'lucide-react';
import { BookingState } from '@/lib/store/booking-store';
import { BookingData } from '@/lib/types';
import { getWebhookService } from '@/lib/services/webhook';
import { format } from 'date-fns';

interface ReviewStepProps {
  state: BookingState;
  onSuccess: () => void;
}

export function ReviewStep({ state, onSuccess }: ReviewStepProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!state.pickup || !state.dropoff || !state.date || !state.time || state.distanceMiles === undefined || !state.move) {
      setError('Missing required booking information');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const bookingData: BookingData = {
        pickup: state.pickup,
        dropoff: state.dropoff,
        distance_miles: state.distanceMiles,
        when: {
          date: state.date,
          time: state.time,
          asap: state.asap,
        },
        items_count: state.itemsCount,
        notes: state.notes,
        move: state.move,
        contact: {
          name: state.contactName,
          email: state.contactEmail,
          phone: state.contactPhone,
        },
        meta: {
          source: 'ubookvan.com',
          ts: new Date().toISOString(),
        },
      };

      const webhookService = getWebhookService();
      await webhookService.submit(bookingData);

      onSuccess();
    } catch (err) {
      setError('Failed to submit booking. Please try again.');
      console.error('Booking submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!state.pickup || !state.dropoff) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-semibold mb-2">Review your booking</h2>
        <p className="text-muted-foreground">
          Check everything looks correct before submitting
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-start gap-3 mb-4">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">Pickup</p>
              <p className="font-medium">
                {state.pickup.address1}
                {state.pickup.address2 && `, ${state.pickup.address2}`}
              </p>
              <p className="text-sm text-muted-foreground">
                {state.pickup.city}, {state.pickup.postcode}
              </p>
            </div>
          </div>

          <div className="h-px bg-border my-4" />

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">Dropoff</p>
              <p className="font-medium">
                {state.dropoff.address1}
                {state.dropoff.address2 && `, ${state.dropoff.address2}`}
              </p>
              <p className="text-sm text-muted-foreground">
                {state.dropoff.city}, {state.dropoff.postcode}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">Distance</p>
              <p className="font-medium text-lg">{state.distanceMiles} miles</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground mb-1">When</p>
              {state.asap ? (
                <p className="font-medium">ASAP (next available)</p>
              ) : (
                <>
                  <p className="font-medium">
                    {state.date && format(new Date(state.date), 'EEEE, MMMM d, yyyy')}
                  </p>
                  <p className="text-sm text-muted-foreground">at {state.time}</p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-start gap-3">
            <Package className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">Move details</p>
              {state.move && (
                <div className="space-y-2">
                  <p className="font-medium capitalize">
                    {state.move.profile.replace('_', ' ')}
                  </p>

                  {state.move.profile === 'single_item' && state.move.singleItem && (
                    <div className="text-sm text-muted-foreground">
                      <p>{state.move.singleItem.type} - {state.move.singleItem.size}</p>
                      {state.move.singleItem.needsHelper && <p>Extra helper required</p>}
                    </div>
                  )}

                  {state.move.profile === 'few_items' && state.move.fewItems && (
                    <div className="text-sm text-muted-foreground">
                      <p>{state.move.fewItems.largeItems} large items, {state.move.fewItems.boxesBand} boxes</p>
                      {state.move.fewItems.needsHelper && <p>Extra helper required</p>}
                    </div>
                  )}

                  {state.move.profile === 'whole_place' && state.move.wholePlace && (
                    <div className="text-sm text-muted-foreground">
                      <p className="capitalize">{state.move.wholePlace.property.replace('_', ' ')}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {state.move.wholePlace.disassembly && <span className="text-xs px-2 py-0.5 bg-primary/10 rounded">Disassembly</span>}
                        {state.move.wholePlace.fragile && <span className="text-xs px-2 py-0.5 bg-primary/10 rounded">Fragile</span>}
                        {state.move.wholePlace.boxes20plus && <span className="text-xs px-2 py-0.5 bg-primary/10 rounded">20+ boxes</span>}
                        {state.move.wholePlace.helpers === 1 && <span className="text-xs px-2 py-0.5 bg-primary/10 rounded">+1 helper</span>}
                      </div>
                    </div>
                  )}

                  {state.move.profile === 'group' && state.move.group && (
                    <div className="text-sm text-muted-foreground">
                      <p>{state.move.group.people} people, {state.move.group.dropoffs} drop-off{state.move.group.dropoffs > 1 ? 's' : ''}</p>
                      <p className="capitalize">{state.move.group.avgProperty.replace('_', ' ')} per person</p>
                    </div>
                  )}

                  <div className="pt-2 mt-2 border-t border-border text-sm">
                    <p className="text-muted-foreground">Access:</p>
                    <div className="grid grid-cols-3 gap-2 mt-1">
                      <div>
                        <p className="text-xs text-muted-foreground">Pickup</p>
                        <p className="font-medium">{state.move.access.stairsPickup}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Drop-off</p>
                        <p className="font-medium">{state.move.access.stairsDropoff}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Parking</p>
                        <p className="font-medium">{state.move.access.parkingDistance}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 mt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      Volume units: {state.move.derived.volumeUnits} | Labor factor: {state.move.derived.laborFactor}x
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-5 space-y-3">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{state.contactName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{state.contactEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{state.contactPhone}</p>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button
        onClick={handleSubmit}
        disabled={loading}
        size="lg"
        className="w-full"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
            Submitting...
          </>
        ) : (
          <>
            <CheckCircle className="w-5 h-5 mr-2" />
            Confirm booking
          </>
        )}
      </Button>
    </motion.div>
  );
}
