import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { AuthContext } from '../hooks/useAuth'
import { DEMO_EMAIL, DEMO_PASSWORD } from '../utils/demo'
import { clearDrafts, keepDraftsOf } from '../utils/drafts'
import {
  clearSessionMarks,
  currentIdleStatus,
  markIdleLogout,
  markSignIn,
  wasIdleLogout,
} from '../utils/sessionMarks'

async function signOutIdle() {
  markIdleLogout()
  const { error } = await supabase.auth.signOut({ scope: 'local' })
  if (error) console.error('Error ending idle session:', error.message)
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadSession() {
      const { data, error } = await supabase.auth.getSession()
      if (error) console.error('Error loading session:', error.message)

      if (data.session && currentIdleStatus(data.session.user.last_sign_in_at).expired) {
        await signOutIdle()
        setSession(null)
      } else {
        setSession(data.session)
      }
      setLoading(false)
    }
    loadSession()

    const { data: listener } = supabase.auth.onAuthStateChange((event, newSession) => {
      if (newSession) keepDraftsOf(newSession.user.id)
      else if (event === 'SIGNED_OUT' && !wasIdleLogout()) clearDrafts()
      setSession(newSession)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  async function signUp(email, password) {
    markSignIn(false)
    const { data, error } = await supabase.auth.signUp({ email, password })
    return { data, error }
  }

  async function signIn(email, password, remember = false) {
    markSignIn(remember)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { data, error }
  }

  async function signInAsDemo() {
    return signIn(DEMO_EMAIL, DEMO_PASSWORD)
  }

  async function signInWithGoogle(remember = false) {
    markSignIn(remember)
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/login`,
        queryParams: { prompt: 'select_account' },
      },
    })
    return { data, error }
  }

  async function requestPasswordReset(email) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    return { data, error }
  }

  async function updatePassword(password) {
    const { data, error } = await supabase.auth.updateUser({ password })
    return { data, error }
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut()
    if (!error) clearSessionMarks()
    return { error }
  }

  const value = {
    session,
    user: session?.user ?? null,
    loading,
    signUp,
    signIn,
    signInAsDemo,
    signInWithGoogle,
    requestPasswordReset,
    updatePassword,
    signOut,
    signOutIdle,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
