'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { ProgressBar } from './ProgressBar';
import { AddressStep } from './AddressStep';
import { AddressConfirmStep } from './AddressConfirmStep';
import { DateTimeStep } from './DateTimeStep';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import {
  BookingState,
  saveBookingState,
  loadBookingState,
  clearBookingState,
  createInitialState,
} from '@/lib/store/booking-store';
import { Address, MoveDetails, MoveProfile, ItemSize, BoxesBand } from '@/lib/types';
import { calculateDerivedMove } from '@/lib/move-calculator';

import { ProfileStep } from './steps/ProfileStep';
import { SingleItemTypeStep } from './steps/SingleItemTypeStep';
import { SingleItemSizeStep } from './steps/SingleItemSizeStep';
import { HelperStep } from './steps/HelperStep';
import { FewItemsLargeStep } from './steps/FewItemsLargeStep';
import { FewItemsBoxesStep } from './steps/FewItemsBoxesStep';
import { WholePlaceSizeStep } from './steps/WholePlaceSizeStep';
import { WholePlaceExtrasStep } from './steps/WholePlaceExtrasStep';
import { GroupPeopleStep } from './steps/GroupPeopleStep';
import { GroupSizeStep } from './steps/GroupSizeStep';
import { GroupDropoffsStep } from './steps/GroupDropoffsStep';
import { AccessStep } from './steps/AccessStep';
import { NameStep } from './steps/NameStep';
import { EmailStep } from './steps/EmailStep';
import { PhoneStep } from './steps/PhoneStep';
import { getWebhookService } from '@/lib/services/webhook';
import { BookingData } from '@/lib/types';

const BASE_STEPS = 7;

export function BookingWizardNew() {
  const router = useRouter();
  const [state, setState] = useState<BookingState>(createInitialState());
  const [currentMicroStep, setCurrentMicroStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [tempProfile, setTempProfile] = useState<MoveProfile | null>(null);
  const [tempSingleItemType, setTempSingleItemType] = useState('');
  const [tempSingleItemSize, setTempSingleItemSize] = useState<ItemSize | null>(null);
  const [tempSingleItemHelper, setTempSingleItemHelper] = useState(false);
  const [tempFewItemsLarge, setTempFewItemsLarge] = useState(0);
  const [tempFewItemsBoxes, setTempFewItemsBoxes] = useState<BoxesBand>('0-5');
  const [tempFewItemsHelper, setTempFewItemsHelper] = useState(false);
  const [tempWholePlaceSize, setTempWholePlaceSize] = useState('');
  const [tempWholePlaceExtras, setTempWholePlaceExtras] = useState<string[]>([]);
  const [tempWholePlaceHelper, setTempWholePlaceHelper] = useState(false);
  const [tempGroupPeople, setTempGroupPeople] = useState(2);
  const [tempGroupSize, setTempGroupSize] = useState('');
  const [tempGroupDropoffs, setTempGroupDropoffs] = useState(1);

  useEffect(() => {
    const saved = loadBookingState();
    if (saved) {
      setState(saved);
    }
  }, []);

  useEffect(() => {
    saveBookingState(state);
  }, [state]);

  const calculateTotalSteps = () => {
    let total = BASE_STEPS;
    if (state.currentStep === 4 && tempProfile) {
      if (tempProfile === 'single_item') {
        total += 4;
      } else if (tempProfile === 'few_items') {
        total += 4;
      } else if (tempProfile === 'whole_place') {
        total += 4;
      } else if (tempProfile === 'group') {
        total += 4;
      }
    }
    return total;
  };

  const handleBack = () => {
    if (state.currentStep === 4 && currentMicroStep > 0) {
      setCurrentMicroStep(currentMicroStep - 1);
    } else if (state.currentStep > 0) {
      setState({ ...state, currentStep: state.currentStep - 1 });
      setCurrentMicroStep(0);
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
    setCurrentMicroStep(0);
  };

  const handleProfileSelect = (profile: MoveProfile) => {
    setTempProfile(profile);
    setCurrentMicroStep(1);
  };

  const handleSingleItemTypeComplete = (itemType: string) => {
    setTempSingleItemType(itemType);
    setCurrentMicroStep(2);
  };

  const handleSingleItemSizeComplete = (size: ItemSize) => {
    setTempSingleItemSize(size);
    setCurrentMicroStep(3);
  };

  const handleSingleItemHelperComplete = (needsHelper: boolean) => {
    setTempSingleItemHelper(needsHelper);
    setCurrentMicroStep(4);
  };

  const handleFewItemsLargeComplete = (count: number) => {
    setTempFewItemsLarge(count);
    setCurrentMicroStep(2);
  };

  const handleFewItemsBoxesComplete = (boxes: BoxesBand) => {
    setTempFewItemsBoxes(boxes);
    setCurrentMicroStep(3);
  };

  const handleFewItemsHelperComplete = (needsHelper: boolean) => {
    setTempFewItemsHelper(needsHelper);
    setCurrentMicroStep(4);
  };

  const handleWholePlaceSizeComplete = (size: string) => {
    setTempWholePlaceSize(size);
    setCurrentMicroStep(2);
  };

  const handleWholePlaceExtrasComplete = (extras: string[]) => {
    setTempWholePlaceExtras(extras);
    setCurrentMicroStep(3);
  };

  const handleWholePlaceHelperComplete = (needsHelper: boolean) => {
    setTempWholePlaceHelper(needsHelper);
    setCurrentMicroStep(4);
  };

  const handleGroupPeopleComplete = (count: number) => {
    setTempGroupPeople(count);
    setCurrentMicroStep(2);
  };

  const handleGroupSizeComplete = (size: string) => {
    setTempGroupSize(size);
    setCurrentMicroStep(3);
  };

  const handleGroupDropoffsComplete = (count: number) => {
    setTempGroupDropoffs(count);
    setCurrentMicroStep(4);
  };

  const handleAccessComplete = (access: any) => {
    if (!tempProfile) return;

    const moveDetails: MoveDetails = {
      profile: tempProfile,
      access,
      derived: { volumeUnits: 0, laborFactor: 1.0, stopsCount: 1 },
    };

    if (tempProfile === 'single_item' && tempSingleItemType && tempSingleItemSize) {
      moveDetails.singleItem = {
        type: tempSingleItemType,
        size: tempSingleItemSize,
        needsHelper: tempSingleItemHelper,
      };
    } else if (tempProfile === 'few_items') {
      moveDetails.fewItems = {
        largeItems: tempFewItemsLarge,
        boxesBand: tempFewItemsBoxes,
        needsHelper: tempFewItemsHelper,
      };
    } else if (tempProfile === 'whole_place') {
      moveDetails.wholePlace = {
        property: tempWholePlaceSize as any,
        disassembly: tempWholePlaceExtras.includes('disassembly'),
        fragile: tempWholePlaceExtras.includes('fragile'),
        boxes20plus: tempWholePlaceExtras.includes('boxes'),
        helpers: tempWholePlaceHelper ? 1 : 0,
      };
    } else if (tempProfile === 'group') {
      moveDetails.group = {
        people: tempGroupPeople,
        avgProperty: tempGroupSize as any,
        dropoffs: tempGroupDropoffs,
      };
    }

    moveDetails.derived = calculateDerivedMove(
      tempProfile,
      access,
      moveDetails.singleItem,
      moveDetails.fewItems,
      moveDetails.wholePlace,
      moveDetails.group
    );

    setState({
      ...state,
      move: moveDetails,
      itemsCount: moveDetails.derived.volumeUnits,
      currentStep: 5,
    });
    setCurrentMicroStep(0);
  };

  const handleNameComplete = (name: string) => {
    setState({ ...state, contactName: name, currentStep: 5, });
    setCurrentMicroStep(1);
  };

  const handleEmailComplete = (email: string) => {
    setState({ ...state, contactEmail: email });
    setCurrentMicroStep(2);
  };

  const handlePhoneComplete = async (phone: string) => {
    const newState = { ...state, contactPhone: phone };
    setState(newState);

    await submitBooking({ ...newState, contactPhone: phone });
  };

  const submitBooking = async (finalState: BookingState) => {
    if (!finalState.pickup || !finalState.dropoff || !finalState.date || !finalState.time || !finalState.move) {
      setSubmitError('Missing required booking information');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const bookingData: BookingData = {
        pickup: finalState.pickup,
        dropoff: finalState.dropoff,
        distance_miles: finalState.distanceMiles || 0,
        when: {
          date: finalState.date,
          time: finalState.time,
          asap: finalState.asap,
        },
        items_count: finalState.itemsCount,
        notes: finalState.notes,
        move: finalState.move,
        contact: {
          name: finalState.contactName,
          email: finalState.contactEmail,
          phone: finalState.contactPhone,
        },
        meta: {
          source: 'ubookvan.com',
          ts: new Date().toISOString(),
        },
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem('ubookvan_last_booking', JSON.stringify(bookingData));
      }

      const webhookService = getWebhookService();
      await webhookService.submit(bookingData);

      clearBookingState();
      router.push('/thank-you');
    } catch (err) {
      setSubmitError('Failed to submit booking. Please try again.');
      console.error('Booking submission error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const getCurrentStepIndex = () => {
    if (state.currentStep < 4) {
      return state.currentStep;
    } else if (state.currentStep === 4) {
      return 4 + currentMicroStep;
    } else {
      let moveSteps = 1;
      if (tempProfile === 'single_item') moveSteps = 5;
      else if (tempProfile === 'few_items') moveSteps = 5;
      else if (tempProfile === 'whole_place') moveSteps = 5;
      else if (tempProfile === 'group') moveSteps = 5;
      return 4 + moveSteps + currentMicroStep;
    }
  };

  return (
    <div className="min-h-screen bg-[--color-surface]">
      <div className="max-w-2xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          {(state.currentStep > 0 || currentMicroStep > 0) && !submitting && (
            <Button
              variant="ghost"
              onClick={handleBack}
              className="mb-4 -ml-2 text-[--color-text]"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </Button>
          )}

          <ProgressBar currentStep={getCurrentStepIndex()} totalSteps={calculateTotalSteps()} />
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

          {state.currentStep === 4 && currentMicroStep === 0 && (
            <ProfileStep key="profile" onSelect={handleProfileSelect} />
          )}

          {state.currentStep === 4 && tempProfile === 'single_item' && currentMicroStep === 1 && (
            <SingleItemTypeStep
              key="item-type"
              initialValue={tempSingleItemType}
              onComplete={handleSingleItemTypeComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'single_item' && currentMicroStep === 2 && (
            <SingleItemSizeStep
              key="item-size"
              initialValue={tempSingleItemSize || undefined}
              onComplete={handleSingleItemSizeComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'single_item' && currentMicroStep === 3 && (
            <HelperStep
              key="item-helper"
              initialValue={tempSingleItemHelper}
              onComplete={handleSingleItemHelperComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'few_items' && currentMicroStep === 1 && (
            <FewItemsLargeStep
              key="few-large"
              initialValue={tempFewItemsLarge}
              onComplete={handleFewItemsLargeComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'few_items' && currentMicroStep === 2 && (
            <FewItemsBoxesStep
              key="few-boxes"
              initialValue={tempFewItemsBoxes}
              onComplete={handleFewItemsBoxesComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'few_items' && currentMicroStep === 3 && (
            <HelperStep
              key="few-helper"
              initialValue={tempFewItemsHelper}
              onComplete={handleFewItemsHelperComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'whole_place' && currentMicroStep === 1 && (
            <WholePlaceSizeStep
              key="whole-size"
              initialValue={tempWholePlaceSize}
              onComplete={handleWholePlaceSizeComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'whole_place' && currentMicroStep === 2 && (
            <WholePlaceExtrasStep
              key="whole-extras"
              initialValue={tempWholePlaceExtras}
              onComplete={handleWholePlaceExtrasComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'whole_place' && currentMicroStep === 3 && (
            <HelperStep
              key="whole-helper"
              title="Add 1 extra helper?"
              initialValue={tempWholePlaceHelper}
              onComplete={handleWholePlaceHelperComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'group' && currentMicroStep === 1 && (
            <GroupPeopleStep
              key="group-people"
              initialValue={tempGroupPeople}
              onComplete={handleGroupPeopleComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'group' && currentMicroStep === 2 && (
            <GroupSizeStep
              key="group-size"
              initialValue={tempGroupSize}
              onComplete={handleGroupSizeComplete}
            />
          )}

          {state.currentStep === 4 && tempProfile === 'group' && currentMicroStep === 3 && (
            <GroupDropoffsStep
              key="group-dropoffs"
              initialValue={tempGroupDropoffs}
              onComplete={handleGroupDropoffsComplete}
            />
          )}

          {state.currentStep === 4 && currentMicroStep === 4 && (
            <AccessStep
              key="access"
              initialValue={state.move?.access}
              onComplete={handleAccessComplete}
            />
          )}

          {state.currentStep === 5 && currentMicroStep === 0 && (
            <NameStep
              key="name"
              initialValue={state.contactName}
              onComplete={handleNameComplete}
            />
          )}

          {state.currentStep === 5 && currentMicroStep === 1 && (
            <EmailStep
              key="email"
              initialValue={state.contactEmail}
              onComplete={handleEmailComplete}
            />
          )}

          {state.currentStep === 5 && currentMicroStep === 2 && (
            <PhoneStep
              key="phone"
              initialValue={state.contactPhone}
              onComplete={handlePhoneComplete}
            />
          )}
        </AnimatePresence>

        {submitting && (
          <div className="text-center py-8">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="mt-4 text-[--color-muted]">Submitting your booking...</p>
          </div>
        )}

        {submitError && (
          <div className="mt-4 p-4 bg-destructive/10 border border-destructive rounded-lg">
            <p className="text-destructive">{submitError}</p>
          </div>
        )}
      </div>
    </div>
  );
}
