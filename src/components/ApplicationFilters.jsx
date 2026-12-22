import { STATUS_OPTIONS } from '../utils/statuses'
import { SORT_OPTIONS } from '../utils/filterApplications'

export default function ApplicationFilters({ filters, onChange }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <input
        type="search"
        className="input sm:flex-1"
        placeholder="Search company or position"
        value={filters.search}
        onChange={(e) => onChange('search', e.target.value)}
        aria-label="Search company or position"
      />

      <select
        className="input sm:w-44"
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
        className="input sm:w-48"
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
