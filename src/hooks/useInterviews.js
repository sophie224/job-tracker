import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export async function insertInterview(values) {
  const { data, error } = await supabase.from('interviews').insert(values).select().single()
  return { data, error }
}

export async function updateInterviewRow(id, changes) {
  const { data, error } = await supabase
    .from('interviews')
    .update(changes)
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

export async function deleteInterviewRow(id) {
  const { error } = await supabase.from('interviews').delete().eq('id', id)
  return { error }
}

async function fetchUpcomingInterviews(limit) {
  const { data, error } = await supabase
    .from('interviews')
    .select('id, type, scheduled_at, application:applications(id, company, position)')
    .gte('scheduled_at', new Date().toISOString())
    .order('scheduled_at', { ascending: true })
    .limit(limit)
  return { data, error }
}

export function useUpcomingInterviews(limit = 5) {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function load() {
      const { data, error } = await fetchUpcomingInterviews(limit)
      if (ignore) return
      if (error) setError(error.message)
      else setInterviews(data)
      setLoading(false)
    }
    load()

    return () => {
      ignore = true
    }
  }, [limit])

  return { interviews, loading, error }
}
