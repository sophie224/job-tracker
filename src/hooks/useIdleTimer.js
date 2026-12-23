import { useEffect, useEffectEvent, useState } from 'react'
import { currentIdleStatus, markUsed } from '../utils/sessionMarks'

const USE_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']
const CHECK_MS = 1000
const SAVE_MS = 5000

export function useIdleTimer(signedInAt, onExpired) {
  const [secondsLeft, setSecondsLeft] = useState(null)
  const expire = useEffectEvent(onExpired)

  useEffect(() => {
    let savedAt = 0
    let ended = false

    function check() {
      const status = currentIdleStatus(signedInAt)
      setSecondsLeft(status.secondsLeft)
      if (status.expired && !ended) {
        ended = true
        expire()
      }
      return status
    }

    function handleUse() {
      if (Date.now() - savedAt < SAVE_MS) return
      const { expired, secondsLeft } = check()
      if (expired || secondsLeft !== null) return
      markUsed()
      savedAt = Date.now()
    }

    handleUse()
    const timer = setInterval(check, CHECK_MS)
    document.addEventListener('visibilitychange', check)
    for (const name of USE_EVENTS) window.addEventListener(name, handleUse, { capture: true, passive: true })

    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
      for (const name of USE_EVENTS) window.removeEventListener(name, handleUse, { capture: true })
    }
  }, [signedInAt])

  function stay() {
    if (currentIdleStatus(signedInAt).expired) return
    markUsed()
    setSecondsLeft(null)
  }

  return { secondsLeft, stay }
}
