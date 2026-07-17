import Button from './Button'
import { AlertTriangle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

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
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="presentation"
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onCancel}
          />
          
          {/* Dialog panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            aria-describedby="dialog-message"
            className="relative w-full max-w-sm bg-white rounded-3xl p-6 flex flex-col gap-4 shadow-2xl z-10"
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
