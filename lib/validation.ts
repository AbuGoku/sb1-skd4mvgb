export function normalizePostcode(postcode: string): string {
  const normalized = postcode.toUpperCase().replace(/\s+/g, '');

  if (normalized.length < 5) return normalized;

  const inward = normalized.slice(-3);
  const outward = normalized.slice(0, -3);

  return `${outward} ${inward}`;
}

export function validatePostcode(postcode: string): boolean {
  const pattern = /^[A-Z]{1,2}[0-9][A-Z0-9]?\s?[0-9][A-Z]{2}$/i;
  return pattern.test(postcode);
}

export function validateEmail(email: string): boolean {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

export function validateUKPhone(phone: string): boolean {
  const cleaned = phone.replace(/\s+/g, '');
  const pattern = /^(\+44|0)[1-9]\d{9}$/;
  return pattern.test(cleaned);
}

export function formatUKPhone(phone: string): string {
  const cleaned = phone.replace(/\s+/g, '');

  if (cleaned.startsWith('+44')) {
    return cleaned;
  }

  if (cleaned.startsWith('0')) {
    return `+44${cleaned.slice(1)}`;
  }

  return `+44${cleaned}`;
}

export function isInEngland(lat: number, lng: number): boolean {
  if (lat < 49.9 || lat > 55.8) return false;
  if (lng < -6.4 || lng > 1.8) return false;

  if (lat > 54.0 && lng < -3.0) return false;
  if (lat > 53.5 && lng < -4.5) return false;

  return true;
}
