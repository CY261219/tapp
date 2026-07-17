import { create } from 'zustand'

interface UIStore {
  /** ID of the currently open confirm dialog (null = closed) */
  confirmDialogId: string | null
  openConfirmDialog: (id: string) => void
  closeConfirmDialog: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  confirmDialogId: null,
  openConfirmDialog: (id) => set({ confirmDialogId: id }),
  closeConfirmDialog: () => set({ confirmDialogId: null }),
}))
