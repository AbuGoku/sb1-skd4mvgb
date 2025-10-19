export interface Address {
  postcode: string;
  address1: string;
  address2?: string;
  city: string;
  county?: string;
  lat: number;
  lng: number;
}

export interface LatLng {
  lat: number;
  lng: number;
}

export type MoveProfile = 'single_item' | 'few_items' | 'whole_place' | 'group';
export type ItemSize = 'small' | 'medium' | 'large' | 'bulky';
export type BoxesBand = '0-5' | '6-10' | '11-20' | '21+';
export type PropertySize = 'room_studio' | '1bed' | '2bed' | '3plus';
export type StairsLevel = 'lift' | '0-1' | '2+';
export type ParkingDistance = '<10' | '10-30' | '>30';

export interface SingleItemMove {
  type: string;
  size: ItemSize;
  needsHelper: boolean;
}

export interface FewItemsMove {
  largeItems: number;
  boxesBand: BoxesBand;
  needsHelper: boolean;
}

export interface WholePlaceMove {
  property: PropertySize;
  disassembly: boolean;
  fragile: boolean;
  boxes20plus: boolean;
  helpers: 0 | 1;
}

export interface GroupMove {
  people: number;
  avgProperty: 'room_studio' | '1bed';
  dropoffs: number;
}

export interface AccessDetails {
  stairsPickup: StairsLevel;
  stairsDropoff: StairsLevel;
  parkingDistance: ParkingDistance;
}

export interface DerivedMove {
  volumeUnits: number;
  laborFactor: number;
  stopsCount: number;
}

export interface MoveDetails {
  profile: MoveProfile;
  singleItem?: SingleItemMove;
  fewItems?: FewItemsMove;
  wholePlace?: WholePlaceMove;
  group?: GroupMove;
  access: AccessDetails;
  derived: DerivedMove;
}

export interface BookingData {
  pickup: Address;
  dropoff: Address;
  distance_miles: number;
  when: {
    date: string;
    time: string;
    asap: boolean;
  };
  items_count: number;
  notes: string;
  move: MoveDetails;
  contact: {
    name: string;
    email: string;
    phone: string;
  };
  meta: {
    source: string;
    ts: string;
  };
}
