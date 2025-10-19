import {
  MoveProfile,
  ItemSize,
  BoxesBand,
  PropertySize,
  StairsLevel,
  ParkingDistance,
  SingleItemMove,
  FewItemsMove,
  WholePlaceMove,
  GroupMove,
  AccessDetails,
  DerivedMove,
} from './types';

const ITEM_SIZE_UNITS: Record<ItemSize, number> = {
  small: 1,
  medium: 2,
  large: 6,
  bulky: 12,
};

const BOXES_BAND_UNITS: Record<BoxesBand, number> = {
  '0-5': 2,
  '6-10': 4,
  '11-20': 8,
  '21+': 14,
};

const PROPERTY_UNITS: Record<PropertySize, number> = {
  room_studio: 20,
  '1bed': 35,
  '2bed': 55,
  '3plus': 80,
};

const STAIRS_MULTIPLIER: Record<StairsLevel, number> = {
  lift: 1.0,
  '0-1': 1.1,
  '2+': 1.25,
};

const PARKING_MULTIPLIER: Record<ParkingDistance, number> = {
  '<10': 1.0,
  '10-30': 1.1,
  '>30': 1.25,
};

export function calculateVolumeUnits(
  profile: MoveProfile,
  singleItem?: SingleItemMove,
  fewItems?: FewItemsMove,
  wholePlace?: WholePlaceMove,
  group?: GroupMove
): number {
  switch (profile) {
    case 'single_item':
      if (!singleItem) return 0;
      return ITEM_SIZE_UNITS[singleItem.size];

    case 'few_items':
      if (!fewItems) return 0;
      return fewItems.largeItems * 6 + BOXES_BAND_UNITS[fewItems.boxesBand];

    case 'whole_place':
      if (!wholePlace) return 0;
      return PROPERTY_UNITS[wholePlace.property];

    case 'group':
      if (!group) return 0;
      const perPersonUnits = group.avgProperty === 'room_studio' ? 20 : 35;
      return group.people * perPersonUnits;

    default:
      return 0;
  }
}

export function calculateLaborFactor(
  profile: MoveProfile,
  access: AccessDetails,
  singleItem?: SingleItemMove,
  fewItems?: FewItemsMove,
  wholePlace?: WholePlaceMove
): number {
  let factor = 1.0;

  factor *= STAIRS_MULTIPLIER[access.stairsPickup];
  factor *= STAIRS_MULTIPLIER[access.stairsDropoff];
  factor *= PARKING_MULTIPLIER[access.parkingDistance];

  if (profile === 'single_item' && singleItem?.needsHelper) {
    factor *= 1.0;
  } else if (profile === 'few_items' && fewItems?.needsHelper) {
    factor *= 1.0;
  } else if (profile === 'whole_place' && wholePlace?.helpers === 1) {
    factor *= 0.85;
  }

  return Math.round(factor * 100) / 100;
}

export function calculateStopsCount(group?: GroupMove): number {
  return group?.dropoffs ?? 1;
}

export function calculateDerivedMove(
  profile: MoveProfile,
  access: AccessDetails,
  singleItem?: SingleItemMove,
  fewItems?: FewItemsMove,
  wholePlace?: WholePlaceMove,
  group?: GroupMove
): DerivedMove {
  return {
    volumeUnits: calculateVolumeUnits(profile, singleItem, fewItems, wholePlace, group),
    laborFactor: calculateLaborFactor(profile, access, singleItem, fewItems, wholePlace),
    stopsCount: calculateStopsCount(group),
  };
}
