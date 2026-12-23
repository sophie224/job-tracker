export function oauthErrorKey(hash) {
  const params = new URLSearchParams(hash.slice(1))
  if (!params.has('error')) return null
  return params.get('error') === 'access_denied' ? 'auth.googleCancelled' : 'auth.googleFailed'
}
