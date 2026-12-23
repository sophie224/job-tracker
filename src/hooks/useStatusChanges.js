import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

async function fetchStatusChanges(applicationId) {
  const query = supabase
    .from('status_changes')
    .select('id, application_id, from_status, to_status, changed_at')
    .order('changed_at', { ascending: true })
    .order('id', { ascending: true })

  const { data, error } = await (applicationId ? query.eq('application_id', applicationId) : query)
  return { data, error }
}

export function useStatusChanges({ applicationId, currentStatus } = {}) {
  const [changes, setChanges] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function load() {
      const { data, error } = await fetchStatusChanges(applicationId)
      if (ignore) return
      if (error) {
        setError(error.message)
      } else {
        setChanges(data)
        setError(null)
      }
      setLoading(false)
    }
    load()

    return () => {
      ignore = true
    }
  }, [applicationId, currentStatus])

  return { changes, loading, error }
}
