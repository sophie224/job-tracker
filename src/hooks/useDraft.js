import { useAuth } from './useAuth'
import { clearDraft, readDraft, saveDraft } from '../utils/drafts'

export function useDraft(name) {
  const { user } = useAuth()
  const userId = user?.id

  return {
    read: () => readDraft(userId, name),
    save: (values) => saveDraft(userId, name, values),
    clear: () => clearDraft(userId, name),
  }
}
