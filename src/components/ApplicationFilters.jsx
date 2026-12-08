import { STATUS_OPTIONS } from '../utils/statuses'
import { SORT_OPTIONS } from '../utils/filterApplications'
import './ApplicationFilters.css'

export default function ApplicationFilters({ filters, onChange }) {
  return (
    <div className="filters">
      <input
        type="search"
        className="filters-search"
        placeholder="Search company or position..."
        value={filters.search}
        onChange={(e) => onChange('search', e.target.value)}
        aria-label="Search applications"
      />

      <select
        value={filters.status}
        onChange={(e) => onChange('status', e.target.value)}
        aria-label="Filter by status"
      >
        <option value="all">All statuses</option>
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={(e) => onChange('sort', e.target.value)}
        aria-label="Sort applications"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}
