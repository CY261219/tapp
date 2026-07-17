export interface Settings {
  id: 1                  // Singleton — always ID 1
  selling_price: number  // Default selling price per egg (Rp)
  egg_cost: number       // Cost per egg (Rp)
  gas_cost: number       // Daily gas/fuel cost (Rp)
  packaging_cost: number // Daily packaging cost (Rp)
  other_cost: number     // Other daily costs (Rp)
}

export type SettingsFormValues = Omit<Settings, 'id'>

/** Default settings — seeded on first DB init */
export const DEFAULT_SETTINGS: Settings = {
  id: 1,
  selling_price: 0,
  egg_cost: 0,
  gas_cost: 0,
  packaging_cost: 0,
  other_cost: 0,
}
