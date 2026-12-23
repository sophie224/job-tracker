import { useEffect, useId, useRef, useState } from 'react'
import Icon from './Icon'
import { t } from '../i18n'

const CLOSE_MS = 250

export default function Modal({ open, onClose, title, description, size = 'md', children }) {
  const ref = useRef(null)
  const titleId = useId()
  const [rendered, setRendered] = useState(open)

  if (open && !rendered) setRendered(true)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (open) return
    const timer = setTimeout(() => setRendered(false), CLOSE_MS)
    return () => clearTimeout(timer)
  }, [open])

  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  function handleBackdropClick(event) {
    if (event.target === ref.current) onClose()
  }

  return (
    <dialog
      ref={ref}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-labelledby={titleId}
      className={`m-auto w-[calc(100%-2rem)] rounded-xl bg-canvas p-0 text-ink transition-[opacity,translate,display,overlay] duration-250 ease-glide transition-discrete backdrop:bg-[#080d20]/80 backdrop:transition-[opacity,display,overlay] backdrop:duration-250 backdrop:transition-discrete not-open:pointer-events-none not-open:translate-y-5 not-open:opacity-0 not-open:backdrop:opacity-0 starting:open:translate-y-5 starting:open:opacity-0 starting:open:backdrop:opacity-0 ${
        size === 'sm' ? 'max-w-md' : 'max-w-2xl'
      }`}
    >
      {rendered && (
        <div className="p-6 sm:p-9">
          <header className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id={titleId} className="text-4xl leading-none font-extrabold tracking-tight">{title}</h2>
              {description && <p className="mt-2 text-sm text-muted">{description}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="-m-1.5 cursor-pointer rounded-lg p-1.5 text-muted hover:bg-sunken hover:text-ink"
              aria-label={t('common.close')}
            >
              <Icon name="close" className="size-5" />
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  )
}
