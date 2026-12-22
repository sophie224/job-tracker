export const STATUS_OPTIONS = [
  { value: 'wishlist', label: 'Wishlist' },
  { value: 'applied', label: 'Applied' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
]

export function statusLabel(status) {
  return STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status
}

export const STAGES = ['wishlist', 'applied', 'interview', 'offer']
