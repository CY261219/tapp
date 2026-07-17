import { db } from '@/database/db'
import { DEFAULT_SETTINGS } from '@/types/settings.types'
import type { Settings, SettingsFormValues } from '@/types/settings.types'

export const settingsRepository = {
  /** Get the singleton settings row (always id = 1) */
  async get(): Promise<Settings> {
    const settings = await db.settings.get(1)
    // Fallback to defaults if somehow missing (should never happen after seedDatabase)
    return settings ?? DEFAULT_SETTINGS
  },

  /** Update settings — upsert pattern (always writes to id = 1) */
  async upsert(data: SettingsFormValues): Promise<void> {
    await db.settings.put({ id: 1, ...data })
  },
}
