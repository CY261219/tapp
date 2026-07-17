import Dexie, { type EntityTable } from 'dexie'
import type { Customer } from '@/types/customer.types'
import type { Transaction } from '@/types/transaction.types'
import type { Payment, PaymentDetail } from '@/types/payment.types'
import type { Settings } from '@/types/settings.types'
import { DEFAULT_SETTINGS } from '@/types/settings.types'

class TAppDatabase extends Dexie {
  customers!: EntityTable<Customer, 'id'>
  transactions!: EntityTable<Transaction, 'id'>
  payments!: EntityTable<Payment, 'id'>
  payment_details!: EntityTable<PaymentDetail, 'id'>
  settings!: EntityTable<Settings, 'id'>

  constructor() {
    super('tapp-db')

    this.version(1).stores({
      customers:       '++id, name, created_at',
      transactions:    '++id, customer_id, purchase_date, payment_status, created_at',
      payments:        '++id, customer_id, payment_date, created_at',
      payment_details: '++id, payment_id, transaction_id',
      settings:        '++id',
    })
  }
}

export const db = new TAppDatabase()

/**
 * Seed default settings row on first launch.
 * Called once at app startup — safe to call repeatedly.
 */
export async function seedDatabase(): Promise<void> {
  const existing = await db.settings.get(1)
  if (!existing) {
    await db.settings.add(DEFAULT_SETTINGS)
  }
}
