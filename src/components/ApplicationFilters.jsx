import { STATUSES, statusLabel } from '../utils/statuses'
import { SORTS } from '../utils/filterApplications'
import { t } from '../i18n'

export default function ApplicationFilters({ filters, onChange }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <input
        type="search"
        className="input sm:flex-1"
        placeholder={t('applications.search')}
        value={filters.search}
        onChange={(e) => onChange('search', e.target.value)}
        aria-label={t('applications.search')}
      />

      <select
        className="input sm:w-44"
        value={filters.status}
        onChange={(e) => onChange('status', e.target.value)}
        aria-label={t('applications.filterStatus')}
      >
        <option value="all">{t('applications.allStatuses')}</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>{statusLabel(status)}</option>
        ))}
      </select>

      <select
        className="input sm:w-48"
        value={filters.sort}
        onChange={(e) => onChange('sort', e.target.value)}
        aria-label={t('applications.sort')}
      >
        {SORTS.map((sort) => (
          <option key={sort} value={sort}>{t(`sort.${sort}`)}</option>
        ))}
      </select>
    </div>
  )
}
