import { Link } from 'react-router-dom'
import './KanbanCard.css'

export default function KanbanCard({ application, isOverlay = false }) {
  const { id, company, position, location } = application

  return (
    <div className={`kanban-card${isOverlay ? ' kanban-card-overlay' : ''}`}>
      <Link to={`/applications/${id}`} className="kanban-card-title">
        {position}
      </Link>
      <p className="kanban-card-company">{company}</p>
      {location && <p className="kanban-card-meta">📍 {location}</p>}
    </div>
  )
}
