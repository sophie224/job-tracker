import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { withAppliedDate } from '../utils/appliedDate'

async function fetchApplications() {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function updateApplicationRow(id, changes) {
  const { data, error } = await supabase
    .from('applications')
    .update(changes)
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

export async function deleteApplicationRow(id) {
  const { error } = await supabase.from('applications').delete().eq('id', id)
  return { error }
}

export function useApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  function applyResult({ data, error }) {
    if (error) {
      setError(error.message)
    } else {
      setApplications(data)
      setError(null)
    }
    setLoading(false)
  }

  useEffect(() => {
    let ignore = false

    async function load() {
      const result = await fetchApplications()
      if (!ignore) applyResult(result)
    }
    load()

    return () => {
      ignore = true
    }
  }, [])

  async function refetch() {
    setLoading(true)
    applyResult(await fetchApplications())
  }

  async function addApplication(values) {
    const { data, error } = await supabase
      .from('applications')
      .insert(values)
      .select()
      .single()

    if (error) return { data: null, error }

    setApplications((prev) => [data, ...prev])
    return { data, error: null }
  }

  async function updateApplication(id, changes) {
    const current = applications.find((app) => app.id === id)
    const { data, error } = await updateApplicationRow(id, withAppliedDate(current, changes))
    if (error) return { data: null, error }

    setApplications((prev) => prev.map((app) => (app.id === id ? data : app)))
    return { data, error: null }
  }

  async function updateApplicationOptimistic(id, requested) {
    const previous = applications.find((app) => app.id === id)
    const changes = withAppliedDate(previous, requested)

    setApplications((prev) => prev.map((app) => (app.id === id ? { ...app, ...changes } : app)))

    const { data, error } = await updateApplicationRow(id, changes)

    if (error) {
      setApplications((prev) => prev.map((app) => (app.id === id ? previous : app)))
      return { data: null, error }
    }

    setApplications((prev) => prev.map((app) => (app.id === id ? data : app)))
    return { data, error: null }
  }

  async function deleteApplication(id) {
    const { error } = await deleteApplicationRow(id)
    if (error) return { error }

    setApplications((prev) => prev.filter((app) => app.id !== id))
    return { error: null }
  }

  return {
    applications,
    loading,
    error,
    addApplication,
    updateApplication,
    updateApplicationOptimistic,
    deleteApplication,
    refetch,
  }
}
