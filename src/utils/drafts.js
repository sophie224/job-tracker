const PREFIX = 'job-tracker-draft:'

function draftKey(userId, name) {
  return `${PREFIX}${userId}:${name}`
}

function removeKeys(shouldRemove) {
  const keys = Array.from({ length: sessionStorage.length }, (_, index) => sessionStorage.key(index))
  for (const key of keys) {
    if (key.startsWith(PREFIX) && shouldRemove(key)) sessionStorage.removeItem(key)
  }
}

export function readDraft(userId, name) {
  try {
    return JSON.parse(sessionStorage.getItem(draftKey(userId, name)))
  } catch {
    return null
  }
}

export function saveDraft(userId, name, values) {
  sessionStorage.setItem(draftKey(userId, name), JSON.stringify(values))
}

export function clearDraft(userId, name) {
  sessionStorage.removeItem(draftKey(userId, name))
}

export function clearDrafts() {
  removeKeys(() => true)
}

export function keepDraftsOf(userId) {
  removeKeys((key) => !key.startsWith(draftKey(userId, '')))
}
