import { Address, MoveDetails } from '../types';

export interface BookingState {
  currentStep: number;
  pickup?: Address;
  dropoff?: Address;
  distanceMiles?: number;
  date?: string;
  time?: string;
  asap: boolean;
  itemsCount: number;
  notes: string;
  move?: MoveDetails;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

const STORAGE_KEY = 'ubookvan_booking_state';

export function saveBookingState(state: BookingState): void {
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save booking state:', error);
    }
  }
}

export function loadBookingState(): BookingState | null {
  if (typeof window !== 'undefined') {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load booking state:', error);
    }
  }
  return null;
}

export function clearBookingState(): void {
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear booking state:', error);
    }
  }
}

export function createInitialState(): BookingState {
  return {
    currentStep: 0,
    asap: false,
    itemsCount: 1,
    notes: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  };
}
