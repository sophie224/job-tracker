const OPEN_STAGES = ['wishlist', 'applied', 'interview']
const DAY = 86400000

function groupByApplication(changes) {
  const groups = new Map()
  for (const change of changes) {
    const group = groups.get(change.application_id) ?? []
    groups.set(change.application_id, [...group, change])
  }
  return [...groups.values()]
}

export function averageStageDays(changes, now = new Date()) {
  const totals = Object.fromEntries(OPEN_STAGES.map((status) => [status, { time: 0, visits: 0 }]))

  for (const group of groupByApplication(changes)) {
    const ordered = [...group].sort((a, b) => new Date(a.changed_at) - new Date(b.changed_at))
    ordered.forEach(({ to_status, changed_at }, index) => {
      const total = totals[to_status]
      if (!total) return
      const end = ordered[index + 1]?.changed_at ?? now
      total.time += Math.max(0, new Date(end) - new Date(changed_at))
      total.visits += 1
    })
  }

  return OPEN_STAGES.filter((status) => totals[status].visits > 0).map((status) => ({
    status,
    days: Math.round(totals[status].time / totals[status].visits / DAY),
  }))
}
