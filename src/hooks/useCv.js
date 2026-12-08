import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

const BUCKET = 'documents'
const MAX_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

function safeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, '-')
}

export function cvFileName(path) {
  return path.split('/').pop().replace(/^\d+-/, '')
}

export async function removeCvFile(path) {
  const { error } = await supabase.storage.from(BUCKET).remove([path])
  return { error }
}

export function useCv(application, updateApplication) {
  const [busy, setBusy] = useState(null)
  const [error, setError] = useState(null)

  async function upload(file) {
    setError(null)
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Please choose a PDF or Word file.')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('The file is too big. The limit is 5 MB.')
      return
    }

    setBusy('uploading')
    const path = `${application.user_id}/${application.id}/${Date.now()}-${safeFileName(file.name)}`
    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file)

    if (uploadError) {
      setError(uploadError.message)
      setBusy(null)
      return
    }

    const oldPath = application.cv_path
    const { error: saveError } = await updateApplication({ cv_path: path })

    if (saveError) {
      await removeCvFile(path)
      setError(saveError.message)
    } else if (oldPath) {
      await removeCvFile(oldPath)
    }
    setBusy(null)
  }

  async function download() {
    setError(null)
    setBusy('downloading')
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(application.cv_path, 60, { download: cvFileName(application.cv_path) })
    setBusy(null)

    if (error) {
      setError(error.message)
      return
    }
    window.location.assign(data.signedUrl)
  }

  async function remove() {
    setError(null)
    setBusy('removing')
    const { error: removeError } = await removeCvFile(application.cv_path)
    if (removeError) {
      setBusy(null)
      return { error: removeError }
    }

    const { error: saveError } = await updateApplication({ cv_path: null })
    setBusy(null)
    return { error: saveError }
  }

  return { upload, download, remove, busy, error }
}
