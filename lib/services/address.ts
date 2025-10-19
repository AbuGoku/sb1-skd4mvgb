import { Address, LatLng } from '../types';

export interface AddressProvider {
  lookupPostcode(postcode: string): Promise<Address[]>;
  geocode(address: Partial<Address>): Promise<LatLng>;
}

export class MockAddressProvider implements AddressProvider {
  async lookupPostcode(postcode: string): Promise<Address[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const normalized = postcode.toUpperCase().replace(/\s+/g, ' ').trim();

    const mockAddresses: Record<string, Address[]> = {
      'SW1A 1AA': [
        {
          postcode: 'SW1A 1AA',
          address1: '10 Downing Street',
          city: 'London',
          county: 'Greater London',
          lat: 51.5034,
          lng: -0.1276,
        },
      ],
      'M1 1AE': [
        {
          postcode: 'M1 1AE',
          address1: '1 Piccadilly Gardens',
          city: 'Manchester',
          county: 'Greater Manchester',
          lat: 53.4808,
          lng: -2.2426,
        },
        {
          postcode: 'M1 1AE',
          address1: '2 Piccadilly Gardens',
          city: 'Manchester',
          county: 'Greater Manchester',
          lat: 53.4808,
          lng: -2.2426,
        },
      ],
      'B1 1AA': [
        {
          postcode: 'B1 1AA',
          address1: '1 Victoria Square',
          city: 'Birmingham',
          county: 'West Midlands',
          lat: 52.4797,
          lng: -1.9026,
        },
      ],
    };

    if (mockAddresses[normalized]) {
      return mockAddresses[normalized];
    }

    return [
      {
        postcode: normalized,
        address1: '123 Sample Street',
        city: 'Sample City',
        county: 'Sample County',
        lat: 51.5074 + Math.random() * 2 - 1,
        lng: -0.1278 + Math.random() * 2 - 1,
      },
    ];
  }

  async geocode(address: Partial<Address>): Promise<LatLng> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    if (address.lat && address.lng) {
      return { lat: address.lat, lng: address.lng };
    }

    return {
      lat: 51.5074 + Math.random() * 2 - 1,
      lng: -0.1278 + Math.random() * 2 - 1,
    };
  }
}

export function getAddressProvider(): AddressProvider {
  const provider = process.env.ADDRESS_PROVIDER || 'mock';

  if (provider === 'mock') {
    return new MockAddressProvider();
  }

  return new MockAddressProvider();
}
