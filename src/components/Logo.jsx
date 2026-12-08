const SEGMENTS = ['bg-wishlist', 'bg-applied', 'bg-interview', 'bg-offer']

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight ${className}`}>
      <span className="flex h-5 items-end gap-0.5" aria-hidden="true">
        {SEGMENTS.map((color, index) => (
          <span key={color} className={`w-1.5 rounded-sm ${color}`} style={{ height: `${40 + index * 20}%` }} />
        ))}
      </span>
      Job Tracker
    </span>
  )
}
