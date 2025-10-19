import { LatLng } from '../types';

export interface DistanceService {
  getDistanceMiles(origin: LatLng, destination: LatLng): Promise<number>;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function haversineDistance(origin: LatLng, destination: LatLng): number {
  const R = 3958.8;
  const dLat = toRadians(destination.lat - origin.lat);
  const dLng = toRadians(destination.lng - origin.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(origin.lat)) *
      Math.cos(toRadians(destination.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export class HaversineDistanceService implements DistanceService {
  async getDistanceMiles(origin: LatLng, destination: LatLng): Promise<number> {
    return haversineDistance(origin, destination);
  }
}

export class MockDistanceService implements DistanceService {
  async getDistanceMiles(origin: LatLng, destination: LatLng): Promise<number> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return haversineDistance(origin, destination);
  }
}

export function getDistanceService(): DistanceService {
  const provider = process.env.DISTANCE_PROVIDER || 'mock';

  if (provider === 'mock') {
    return new MockDistanceService();
  }

  return new HaversineDistanceService();
}
