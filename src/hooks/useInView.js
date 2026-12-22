import { useEffect, useRef, useState } from 'react'

export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}
