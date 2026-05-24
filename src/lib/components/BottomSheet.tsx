import { useEffect, useId, type ReactNode } from 'react'

interface BottomSheetProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

export function BottomSheet({ open, title, onClose, children }: BottomSheetProps) {
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="ddt-sheet" role="presentation">
      <button
        type="button"
        className="ddt-sheet__backdrop"
        aria-label="بستن"
        onClick={onClose}
      />
      <div
        className="ddt-sheet__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="ddt-sheet__handle" aria-hidden="true" />
        <header className="ddt-sheet__header">
          <h2 id={titleId} className="ddt-sheet__title">
            {title}
          </h2>
          <button
            type="button"
            className="ddt-sheet__close"
            onClick={onClose}
            aria-label="بستن"
          >
            ×
          </button>
        </header>
        <div className="ddt-sheet__body">{children}</div>
      </div>
    </div>
  )
}
