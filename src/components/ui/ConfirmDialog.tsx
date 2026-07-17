import Button from './Button'
import { AlertTriangle } from 'lucide-react'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: 'danger' | 'primary'
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = 'Ya, lanjutkan',
  cancelLabel = 'Batal',
  variant = 'danger',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null

  return (
    /* Backdrop */
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm px-4 pb-8"
      onClick={onCancel}
    >
      {/* Dialog panel */}
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-message"
        className="w-full max-w-sm bg-white rounded-3xl p-6 flex flex-col gap-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <span className="flex items-center justify-center w-10 h-10 rounded-2xl bg-red-50 shrink-0">
            <AlertTriangle size={20} className="text-red-500" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 id="dialog-title" className="text-sm font-bold text-zinc-900">
              {title}
            </h2>
            <p id="dialog-message" className="text-sm text-zinc-500 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" size="md" fullWidth onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={variant} size="md" fullWidth onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
