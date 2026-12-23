import { supabase } from '../lib/supabaseClient'

const BUCKET = 'documents'
const PAGE_SIZE = 1000

async function listNames(folder) {
  const { data, error } = await supabase.storage.from(BUCKET).list(folder, { limit: PAGE_SIZE })
  return { names: data?.map((item) => item.name) ?? [], error }
}

async function removeAllFiles(userId) {
  const { names: folders, error } = await listNames(userId)
  if (error) return { error }

  for (const folder of folders) {
    const path = `${userId}/${folder}`
    const { names, error: listError } = await listNames(path)
    if (listError) return { error: listError }
    if (names.length === 0) continue

    const { error: removeError } = await supabase.storage
      .from(BUCKET)
      .remove(names.map((name) => `${path}/${name}`))
    if (removeError) return { error: removeError }
  }

  return { error: null }
}

export function useDeleteAccount() {
  async function deleteAccount(userId) {
    const { error: filesError } = await removeAllFiles(userId)
    if (filesError) return { error: filesError }

    const { error } = await supabase.rpc('delete_own_account')
    if (error) return { error }

    await supabase.auth.signOut({ scope: 'local' })
    return { error: null }
  }

  return { deleteAccount }
}
