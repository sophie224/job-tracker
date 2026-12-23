import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { deleteApplicationRow, updateApplicationRow } from './useApplications'
import { deleteInterviewRow, insertInterview, updateInterviewRow } from './useInterviews'
import { removeCvFile } from './useCv'
import { withAppliedDate } from '../utils/appliedDate'

async function fetchApplicationById(id) {
  if (!/^\d+$/.test(id)) return { data: null, error: null }

  const { data, error } = await supabase
    .from('applications')
    .select('*, interviews(*)')
    .eq('id', id)
    .order('scheduled_at', { referencedTable: 'interviews', ascending: true })
    .maybeSingle()
  return { data, error }
}

function byDate(a, b) {
  return a.scheduled_at.localeCompare(b.scheduled_at)
}

export function useApplication(id) {
  const [result, setResult] = useState({ loadedId: null, application: null, error: null })

  const loading = result.loadedId !== id

  useEffect(() => {
    let ignore = false

    async function load() {
      const { data, error } = await fetchApplicationById(id)
      if (!ignore) {
        setResult({ loadedId: id, application: data, error: error?.message ?? null })
      }
    }
    load()

    return () => {
      ignore = true
    }
  }, [id])

  async function refetch() {
    setResult({ loadedId: null, application: null, error: null })
    const { data, error } = await fetchApplicationById(id)
    setResult({ loadedId: id, application: data, error: error?.message ?? null })
  }

  async function updateApplication(changes) {
    const { data, error } = await updateApplicationRow(
      result.application.id,
      withAppliedDate(result.application, changes),
    )
    if (error) return { data: null, error }

    setResult((prev) => ({
      ...prev,
      application: { ...data, interviews: prev.application.interviews },
    }))
    return { data, error: null }
  }

  async function deleteApplication() {
    const { cv_path } = result.application
    const { error } = await deleteApplicationRow(result.application.id)
    if (error) return { error }

    if (cv_path) await removeCvFile(cv_path)
    return { error: null }
  }

  function changeInterviews(update) {
    setResult((prev) => ({
      ...prev,
      application: {
        ...prev.application,
        interviews: update(prev.application.interviews).sort(byDate),
      },
    }))
  }

  async function addInterview(values) {
    const { data, error } = await insertInterview({
      ...values,
      application_id: result.application.id,
    })
    if (error) return { error }

    changeInterviews((list) => [...list, data])
    return { error: null }
  }

  async function updateInterview(interviewId, changes) {
    const { data, error } = await updateInterviewRow(interviewId, changes)
    if (error) return { error }

    changeInterviews((list) => list.map((item) => (item.id === interviewId ? data : item)))
    return { error: null }
  }

  async function deleteInterview(interviewId) {
    const { error } = await deleteInterviewRow(interviewId)
    if (error) return { error }

    changeInterviews((list) => list.filter((item) => item.id !== interviewId))
    return { error: null }
  }

  return {
    application: result.application,
    loading,
    error: result.error,
    updateApplication,
    deleteApplication,
    refetch,
    addInterview,
    updateInterview,
    deleteInterview,
  }
}
