import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db } from '@/database/db'
import { settingsService } from '../services/settingsService'
import { DEFAULT_SETTINGS } from '@/types/settings.types'
import type { SettingsFormValues } from '@/types/settings.types'

export function useSettings() {
  const [isSaving, setIsSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<number | null>(null)

  // Live query — auto-updates whenever the settings row changes in IndexedDB
  const settings = useLiveQuery(() => db.settings.get(1), [], DEFAULT_SETTINGS)

  const updateSettings = async (data: SettingsFormValues): Promise<void> => {
    setIsSaving(true)
    try {
      await settingsService.updateSettings(data)
      setSavedAt(Date.now())
    } finally {
      setIsSaving(false)
    }
  }

  return {
    settings: settings ?? DEFAULT_SETTINGS,
    isLoading: settings === undefined,
    isSaving,
    savedAt,
    updateSettings,
  }
}
