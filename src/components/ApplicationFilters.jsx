import { STATUS_OPTIONS } from '../utils/statuses'
import { SORT_OPTIONS } from '../utils/filterApplications'
import Icon from './Icon'

export default function ApplicationFilters({ filters, onChange }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <label className="relative sm:flex-1">
        <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
        <input
          type="search"
          className="input pl-9!"
          placeholder="Search company or position..."
          value={filters.search}
          onChange={(e) => onChange('search', e.target.value)}
          aria-label="Search applications"
        />
      </label>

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
