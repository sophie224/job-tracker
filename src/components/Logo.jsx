export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-band-ink ${className}`}>
      <svg className="size-11 shrink-0" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="22" className="fill-brand" />
        <path d="M26 11V25a7 7 0 0 1-7 7h-5" fill="none" className="stroke-band-ink" strokeWidth="5.5" />
        <circle cx="13" cy="32" r="4.5" className="fill-band-ink" />
      </svg>
      Job Tracker
    </span>
  )
}
