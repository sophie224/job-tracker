import { useEffect, useRef } from 'react'
import Icon from './Icon'

export default function Modal({ open, onClose, title, description, size = 'md', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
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
      aria-labelledby="modal-title"
      className={`m-auto w-[calc(100%-2rem)] rounded-xl bg-canvas p-0 text-ink backdrop:bg-[#080d20]/80 open:animate-[pop_180ms_ease-out] ${
        size === 'sm' ? 'max-w-md' : 'max-w-2xl'
      }`}
    >
      {open && (
        <div className="p-6 sm:p-9">
          <header className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id="modal-title" className="text-4xl leading-none font-extrabold tracking-tight">{title}</h2>
              {description && <p className="mt-2 text-sm text-muted">{description}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="-m-1.5 cursor-pointer rounded-lg p-1.5 text-muted hover:bg-sunken hover:text-ink"
              aria-label="Close"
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
