export interface ParkingLocation {
  id: string
  name: string
  type: 'garage' | 'parking_lot'
  free_spaces: number
  updated_at: string
}

export type FilterType = 'all' | 'garage' | 'parking_lot'

export type AvailabilityStatus = 'available' | 'almost_full' | 'full'

// Adjust these thresholds as needed
const ALMOST_FULL_THRESHOLD = 20

export function getAvailabilityStatus(freeSpaces: number): AvailabilityStatus {
  if (freeSpaces === 0) return 'full'
  if (freeSpaces <= ALMOST_FULL_THRESHOLD) return 'almost_full'
  return 'available'
}

export const STATUS_CONFIG: Record<AvailabilityStatus, { label: string; color: string; bg: string; dot: string }> = {
  available: {
    label: 'Dostupno',
    color: '#166534',
    bg: '#DCFCE7',
    dot: '#16A34A',
  },
  almost_full: {
    label: 'Skoro puno',
    color: '#92400E',
    bg: '#FEF3C7',
    dot: '#D97706',
  },
  full: {
    label: 'Popunjeno',
    color: '#991B1B',
    bg: '#FEE2E2',
    dot: '#DC2626',
  },
}

export const TYPE_CONFIG: Record<'garage' | 'parking_lot', { label: string; color: string; bg: string }> = {
  garage: {
    label: 'Garaža',
    color: '#1D4ED8',
    bg: '#DBEAFE',
  },
  parking_lot: {
    label: 'Parkiralište',
    color: '#5B21B6',
    bg: '#EDE9FE',
  },
}
