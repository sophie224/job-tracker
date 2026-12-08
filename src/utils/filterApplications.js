export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'applied', label: 'Applied date' },
  { value: 'company', label: 'Company A–Z' },
]

const SORTERS = {
  newest: (a, b) => b.created_at.localeCompare(a.created_at),
  oldest: (a, b) => a.created_at.localeCompare(b.created_at),
  applied: (a, b) => (b.applied_at ?? '').localeCompare(a.applied_at ?? ''),
  company: (a, b) => a.company.localeCompare(b.company, undefined, { sensitivity: 'base' }),
}

export function filterApplications(applications, { search, status, sort }) {
  const query = search.trim().toLowerCase()

  const filtered = applications.filter((app) => {
    const matchesSearch =
      query === '' ||
      app.company.toLowerCase().includes(query) ||
      app.position.toLowerCase().includes(query)
    const matchesStatus = status === 'all' || app.status === status
    return matchesSearch && matchesStatus
  })

  return filtered.sort(SORTERS[sort] ?? SORTERS.newest)
}
