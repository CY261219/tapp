import { settingsRepository } from '@/database/repositories/settingsRepository'
import type { Settings, SettingsFormValues } from '@/types/settings.types'

export const settingsService = {
  /** Get current settings */
  getSettings(): Promise<Settings> {
    return settingsRepository.get()
  },

  /** Save updated settings */
  updateSettings(data: SettingsFormValues): Promise<void> {
    return settingsRepository.upsert(data)
  },

  /** Get just the selling price (used for transaction form auto-fill) */
  async getSellingPrice(): Promise<number> {
    const settings = await settingsRepository.get()
    return settings.selling_price
  },
}
