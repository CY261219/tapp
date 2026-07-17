import { useState, useCallback, useRef } from 'react'

interface UseConfirmReturn {
  isOpen: boolean
  open: () => void
  close: () => void
  confirm: () => void
  getConfirmProps: (onConfirmed: () => void) => {
    isOpen: boolean
    onConfirm: () => void
    onCancel: () => void
  }
}

/**
 * Reusable hook for managing confirmation dialogs.
 *
 * Usage:
 *   const confirm = useConfirm()
 *   <ConfirmDialog {...confirm.getConfirmProps(handleDelete)} title="..." message="..." />
 *   <Button onClick={confirm.open}>Delete</Button>
 */
export function useConfirm(): UseConfirmReturn {
  const [isOpen, setIsOpen] = useState(false)
  
  // Store the callback in a ref to avoid state updates during render
  const onConfirmedRef = useRef<(() => void) | null>(null)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const confirm = useCallback(() => {
    onConfirmedRef.current?.()
    setIsOpen(false)
  }, [])

  const getConfirmProps = useCallback(
    (onConfirmed: () => void) => {
      onConfirmedRef.current = onConfirmed
      return {
        isOpen,
        onConfirm: confirm,
        onCancel: close,
      }
    },
    [isOpen, close, confirm]
  )

  return { isOpen, open, close, confirm, getConfirmProps }
}
