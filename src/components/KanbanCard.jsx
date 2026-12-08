import { Link } from 'react-router-dom'

export default function KanbanCard({ application, isOverlay = false }) {
  const { id, company, position, location } = application

  return (
    <div
      className={`rounded-lg border border-line bg-surface p-3 ${
        isOverlay ? 'rotate-2 cursor-grabbing shadow-xl ring-2 ring-accent/40' : 'hover:border-line-strong'
      }`}
    >
      <Link to={`/applications/${id}`} className="text-sm leading-snug font-semibold text-ink hover:text-accent">
        {position}
      </Link>
      <p className="mt-0.5 text-sm text-ink-soft">{company}</p>
      {location && <p className="mt-1 text-xs text-muted">{location}</p>}
    </div>
  )
}
