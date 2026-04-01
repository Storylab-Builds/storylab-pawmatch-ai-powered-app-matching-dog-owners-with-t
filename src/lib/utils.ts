// PawMatch - Utility Functions

/** Default user location (Manhattan, NYC) */
export const DEFAULT_USER_LAT = 40.7580;
export const DEFAULT_USER_LNG = -73.9855;

/**
 * Format a price in dollars to a display string.
 * Example: 35 => "$35.00"
 */
export function formatPrice(dollars: number): string {
  return `$${dollars.toFixed(2)}`;
}

/**
 * Format a price as dollars directly (no cents conversion).
 * Example: 35 => "$35"
 */
export function formatPricePerNight(dollars: number): string {
  return `$${dollars}`;
}

/**
 * Format an ISO date string to a human-readable format.
 * Example: "2026-04-15" => "Apr 15, 2026"
 */
export function formatDate(date: string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format a date range for display.
 * Example: ("2026-04-15", "2026-04-18") => "Apr 15 - Apr 18, 2026"
 */
export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const sameYear = start.getFullYear() === end.getFullYear();

  if (sameYear) {
    const startStr = start.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
    const endStr = end.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    return `${startStr} - ${endStr}`;
  }

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

/**
 * Get initials from a full name.
 * Example: "Sarah Johnson" => "SJ"
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
}

/**
 * Calculate the distance (in miles) between two coordinates using the Haversine formula.
 */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 3958.8; // Earth's radius in miles
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Pluralize a word based on count.
 * Example: pluralize(3, "review") => "3 reviews"
 */
export function pluralize(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

/**
 * Calculate the number of nights between two date strings.
 */
export function calculateNights(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diff = end.getTime() - start.getTime();
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

/**
 * Generate a simple unique ID.
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Truncate text to a maximum length with ellipsis.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Convert a rating number to a star display string.
 * Example: 4.5 => "4.5"
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}
