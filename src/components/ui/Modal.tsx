import type { PropsWithChildren } from 'react'

type ModalProps = PropsWithChildren<{ open: boolean; onClose: () => void; title?: string }>

export function Modal({ open, onClose, title, children }: ModalProps) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true">
      <div className="card w-full max-w-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">{title}</h3>
          <button className="btn-secondary" onClick={onClose}>Fermer</button>
        </div>
        {children}
      </div>
    </div>
  )
}


