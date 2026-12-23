import { useSearchParams } from 'react-router-dom'
import { STATUSES } from '../utils/statuses'
import { SORTS } from '../utils/filterApplications'

const DEFAULTS = { search: '', status: 'all', sort: 'newest' }

export function useApplicationFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const status = searchParams.get('status')
  const sort = searchParams.get('sort')
  const filters = {
    search: searchParams.get('q') ?? DEFAULTS.search,
    status: STATUSES.includes(status) ? status : DEFAULTS.status,
    sort: SORTS.includes(sort) ? sort : DEFAULTS.sort,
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
