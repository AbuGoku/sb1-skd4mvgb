'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { ProgressBar } from './ProgressBar';
import { AddressStep } from './AddressStep';
import { AddressConfirmStep } from './AddressConfirmStep';
import { DateTimeStep } from './DateTimeStep';
import { ItemsStep } from './ItemsStep';
import { ContactStep } from './ContactStep';
import { ReviewStep } from './ReviewStep';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import {
  BookingState,
  saveBookingState,
  loadBookingState,
  clearBookingState,
  createInitialState,
} from '@/lib/store/booking-store';
import { Address, MoveDetails } from '@/lib/types';

const TOTAL_STEPS = 7;

export function BookingWizard() {
  const router = useRouter();
  const [state, setState] = useState<BookingState>(createInitialState());

  useEffect(() => {
    const saved = loadBookingState();
    if (saved) {
      setState(saved);
    }
  }, []);

  useEffect(() => {
    saveBookingState(state);
  }, [state]);

  const handleBack = () => {
    if (state.currentStep > 0) {
      setState({ ...state, currentStep: state.currentStep - 1 });
    }
  };

  const handlePickupComplete = (address: Address) => {
    setState({ ...state, pickup: address, currentStep: 1 });
  };

  const handleDropoffComplete = (address: Address) => {
    setState({ ...state, dropoff: address, currentStep: 2 });
  };

  const handleAddressConfirm = async () => {
    if (state.pickup && state.dropoff) {
      const { getDistanceService } = await import('@/lib/services/distance');
      const service = getDistanceService();
      try {
        const miles = await service.getDistanceMiles(
          { lat: state.pickup.lat, lng: state.pickup.lng },
          { lat: state.dropoff.lat, lng: state.dropoff.lng }
        );
        setState({ ...state, distanceMiles: Math.round(miles * 10) / 10, currentStep: 3 });
      } catch (err) {
        console.error('Distance calculation failed:', err);
        setState({ ...state, currentStep: 3 });
      }
    }
  };

  const handleDateTimeComplete = (date: string, time: string, asap: boolean) => {
    setState({ ...state, date, time, asap, currentStep: 4 });
  };

  const handleItemsComplete = (move: MoveDetails) => {
    setState({
      ...state,
      move,
      itemsCount: move.derived.volumeUnits,
      currentStep: 5
    });
  };

  const handleContactComplete = (name: string, email: string, phone: string) => {
    setState({
      ...state,
      contactName: name,
      contactEmail: email,
      contactPhone: phone,
      currentStep: 6,
    });
  };

  const handleSuccess = () => {
    clearBookingState();
    router.push('/success');
  };

  return (
    <div className="min-h-screen bg-[--color-surface]">
      <div className="max-w-2xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          {state.currentStep > 0 && (
            <Button
              variant="ghost"
              onClick={handleBack}
              className="mb-4 -ml-2"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </Button>
          )}

          <ProgressBar currentStep={state.currentStep} totalSteps={TOTAL_STEPS} />
        </div>

        <AnimatePresence mode="wait">
          {state.currentStep === 0 && (
            <AddressStep
              key="pickup"
              label="Pickup address"
              value={state.pickup}
              onComplete={handlePickupComplete}
            />
          )}

          {state.currentStep === 1 && (
            <AddressStep
              key="dropoff"
              label="Dropoff address"
              value={state.dropoff}
              onComplete={handleDropoffComplete}
            />
          )}

          {state.currentStep === 2 && state.pickup && state.dropoff && (
            <AddressConfirmStep
              key="confirm"
              pickup={state.pickup}
              dropoff={state.dropoff}
              onConfirm={handleAddressConfirm}
              onEditPickup={() => setState({ ...state, currentStep: 0 })}
              onEditDropoff={() => setState({ ...state, currentStep: 1 })}
            />
          )}

          {state.currentStep === 3 && (
            <DateTimeStep key="datetime" onComplete={handleDateTimeComplete} />
          )}

          {state.currentStep === 4 && (
            <ItemsStep
              key="items"
              initialMove={state.move}
              onComplete={handleItemsComplete}
            />
          )}

          {state.currentStep === 5 && (
            <ContactStep
              key="contact"
              initialName={state.contactName}
              initialEmail={state.contactEmail}
              initialPhone={state.contactPhone}
              onComplete={handleContactComplete}
            />
          )}

          {state.currentStep === 6 && (
            <ReviewStep key="review" state={state} onSuccess={handleSuccess} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
