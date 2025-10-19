'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { MapPin, Search, AlertCircle } from 'lucide-react';
import { Address } from '@/lib/types';
import { normalizePostcode, validatePostcode, isInEngland } from '@/lib/validation';
import { getAddressProvider } from '@/lib/services/address';

interface AddressStepProps {
  label: string;
  value?: Address;
  onComplete: (address: Address) => void;
}

export function AddressStep({ label, value, onComplete }: AddressStepProps) {
  const [postcode, setPostcode] = useState(value?.postcode || '');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showManual, setShowManual] = useState(false);
  const [manualAddress, setManualAddress] = useState<Partial<Address>>(
    value || { postcode: '' }
  );

  const handleSearch = async () => {
    if (!validatePostcode(postcode)) {
      setError('Please enter a valid UK postcode');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const normalized = normalizePostcode(postcode);
      const provider = getAddressProvider();
      const results = await provider.lookupPostcode(normalized);

      if (results.length === 0) {
        setError('No addresses found. Enter manually?');
        setShowManual(true);
      } else {
        const validResults = results.filter((addr) =>
          isInEngland(addr.lat, addr.lng)
        );

        if (validResults.length === 0) {
          setError('We currently operate in England only.');
          setAddresses([]);
        } else {
          setAddresses(validResults);
        }
      }
    } catch (err) {
      setError('Failed to lookup postcode. Please try again or enter manually.');
      setShowManual(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAddress = (address: Address) => {
    if (!isInEngland(address.lat, address.lng)) {
      setError('We currently operate in England only.');
      return;
    }
    onComplete(address);
  };

  const handleManualSubmit = async () => {
    if (
      !manualAddress.postcode ||
      !manualAddress.address1 ||
      !manualAddress.city
    ) {
      setError('Please fill in all required fields');
      return;
    }

    if (!validatePostcode(manualAddress.postcode)) {
      setError('Please enter a valid UK postcode');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const provider = getAddressProvider();
      const coords = await provider.geocode(manualAddress);

      if (!isInEngland(coords.lat, coords.lng)) {
        setError('We currently operate in England only.');
        setLoading(false);
        return;
      }

      const fullAddress: Address = {
        postcode: normalizePostcode(manualAddress.postcode),
        address1: manualAddress.address1,
        address2: manualAddress.address2,
        city: manualAddress.city,
        county: manualAddress.county,
        lat: coords.lat,
        lng: coords.lng,
      };

      onComplete(fullAddress);
    } catch (err) {
      setError('Failed to validate address. Please try again.');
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
        <h2 className="text-3xl font-semibold mb-2">{label}</h2>
        <p className="text-muted-foreground">
          Enter the postcode and select an address
        </p>
      </div>

      {!showManual && addresses.length === 0 && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="postcode">Postcode</Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="postcode"
                type="text"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="e.g., SW1A 1AA"
                className="flex-1 text-lg py-6"
                disabled={loading}
              />
              <Button
                onClick={handleSearch}
                disabled={loading || !postcode}
                size="lg"
                className="px-8"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            variant="ghost"
            onClick={() => setShowManual(true)}
            className="w-full"
          >
            Enter address manually
          </Button>
        </div>
      )}

      {addresses.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Select an address from the list:
          </p>
          {addresses.map((addr, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectAddress(addr)}
              className="w-full text-left p-4 rounded-lg border border-border bg-card hover:bg-accent/10 transition-colors"
            >
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">{addr.address1}</p>
                  {addr.address2 && (
                    <p className="text-sm text-muted-foreground">{addr.address2}</p>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {addr.city}
                    {addr.county && `, ${addr.county}`} {addr.postcode}
                  </p>
                </div>
              </div>
            </button>
          ))}

          <Button
            variant="ghost"
            onClick={() => {
              setAddresses([]);
              setPostcode('');
            }}
            className="w-full"
          >
            Search again
          </Button>
        </div>
      )}

      {showManual && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="manual-postcode">Postcode *</Label>
            <Input
              id="manual-postcode"
              value={manualAddress.postcode || ''}
              onChange={(e) =>
                setManualAddress({ ...manualAddress, postcode: e.target.value })
              }
              placeholder="SW1A 1AA"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="address1">Address line 1 *</Label>
            <Input
              id="address1"
              value={manualAddress.address1 || ''}
              onChange={(e) =>
                setManualAddress({ ...manualAddress, address1: e.target.value })
              }
              placeholder="10 Downing Street"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="address2">Address line 2</Label>
            <Input
              id="address2"
              value={manualAddress.address2 || ''}
              onChange={(e) =>
                setManualAddress({ ...manualAddress, address2: e.target.value })
              }
              placeholder="Optional"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              value={manualAddress.city || ''}
              onChange={(e) =>
                setManualAddress({ ...manualAddress, city: e.target.value })
              }
              placeholder="London"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="county">County</Label>
            <Input
              id="county"
              value={manualAddress.county || ''}
              onChange={(e) =>
                setManualAddress({ ...manualAddress, county: e.target.value })
              }
              placeholder="Optional"
              className="mt-2"
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3">
            <Button
              variant="ghost"
              onClick={() => {
                setShowManual(false);
                setManualAddress({ postcode: '' });
              }}
              className="flex-1"
            >
              Back to search
            </Button>
            <Button
              onClick={handleManualSubmit}
              disabled={loading}
              className="flex-1"
              size="lg"
            >
              Continue
            </Button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
