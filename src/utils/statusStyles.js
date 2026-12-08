export const STATUS_STYLES = {
  wishlist: {
    dot: 'bg-wishlist',
    text: 'text-wishlist',
    badge: 'bg-wishlist-soft text-ink-soft',
    stripe: 'before:bg-wishlist',
    border: 'border-t-wishlist',
  },
  applied: {
    dot: 'bg-applied',
    text: 'text-applied',
    badge: 'bg-applied-soft text-applied',
    stripe: 'before:bg-applied',
    border: 'border-t-applied',
  },
  interview: {
    dot: 'bg-interview',
    text: 'text-interview',
    badge: 'bg-interview-soft text-ink',
    stripe: 'before:bg-interview',
    border: 'border-t-interview',
  },
  offer: {
    dot: 'bg-offer',
    text: 'text-offer',
    badge: 'bg-offer-soft text-offer',
    stripe: 'before:bg-offer',
    border: 'border-t-offer',
  },
  rejected: {
    dot: 'bg-rejected',
    text: 'text-rejected',
    badge: 'bg-rejected-soft text-rejected',
    stripe: 'before:bg-rejected',
    border: 'border-t-rejected',
  },
}

export function statusStyle(status) {
  return STATUS_STYLES[status] ?? STATUS_STYLES.wishlist
}
