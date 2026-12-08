import { useSearchParams } from 'react-router-dom'
import { STATUS_OPTIONS } from '../utils/statuses'
import { SORT_OPTIONS } from '../utils/filterApplications'

const DEFAULTS = { search: '', status: 'all', sort: 'newest' }

export function useApplicationFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const status = searchParams.get('status')
  const sort = searchParams.get('sort')
  const filters = {
    search: searchParams.get('q') ?? DEFAULTS.search,
    status: STATUS_OPTIONS.some((o) => o.value === status) ? status : DEFAULTS.status,
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? sort : DEFAULTS.sort,
  }

  function setFilter(name, value) {
    const key = name === 'search' ? 'q' : name
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value === DEFAULTS[name]) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true },
    )
  }

  function clearFilters() {
    setSearchParams({}, { replace: true })
  }

  const isFiltered = filters.search.trim() !== '' || filters.status !== DEFAULTS.status

  return { filters, setFilter, clearFilters, isFiltered }
}
