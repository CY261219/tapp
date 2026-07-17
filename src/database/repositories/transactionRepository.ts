import { db } from '@/database/db'
import type { Transaction, PaymentStatus } from '@/types/transaction.types'

function newId(): string {
  return crypto.randomUUID()
}

export const transactionRepository = {
  /** Get all transactions ordered by purchase_date desc (newest first) */
  getAll(): Promise<Transaction[]> {
    return db.transactions.orderBy('purchase_date').reverse().toArray()
  },

  /** Get a single transaction by ID */
  getById(id: string): Promise<Transaction | undefined> {
    return db.transactions.get(id)
  },

  /** Get all transactions for a specific customer */
  getByCustomer(customerId: string): Promise<Transaction[]> {
    return db.transactions
      .where('customer_id')
      .equals(customerId)
      .reverse()
      .sortBy('purchase_date')
  },

  /** Get transactions for today (ISO date string YYYY-MM-DD) */
  getByDate(date: string): Promise<Transaction[]> {
    return db.transactions.where('purchase_date').equals(date).toArray()
  },

  /** Get transactions within a date range (inclusive) */
  getByDateRange(startDate: string, endDate: string): Promise<Transaction[]> {
    return db.transactions
      .where('purchase_date')
      .between(startDate, endDate, true, true)
      .toArray()
  },

  /** Get unpaid or partial transactions for a customer (for payment form) */
  getUnpaidByCustomer(customerId: string): Promise<Transaction[]> {
    return db.transactions
      .where('customer_id')
      .equals(customerId)
      .filter((t) => t.payment_status !== 'paid')
      .sortBy('purchase_date')
  },

  /** Get all unique customer IDs that have unpaid or partial transactions */
  async getCustomersWithDebt(): Promise<string[]> {
    const txs = await db.transactions
      .where('payment_status')
      .anyOf(['unpaid', 'partial'])
      .toArray()
    const uniqueCustomerIds = new Set(txs.map((t) => t.customer_id))
    return Array.from(uniqueCustomerIds)
  },

  /** Create a new transaction */
  async create(data: Omit<Transaction, 'id' | 'created_at'>): Promise<Transaction> {
    const transaction: Transaction = {
      ...data,
      id: newId(),
      created_at: Date.now(),
    }
    await db.transactions.add(transaction)
    return transaction
  },

  /** Update specific fields of a transaction */
  update(id: string, data: Partial<Omit<Transaction, 'id' | 'created_at'>>): Promise<number> {
    return db.transactions.update(id, data)
  },

  /** Update payment_status only (called after recording a payment) */
  updateStatus(id: string, status: PaymentStatus): Promise<number> {
    return db.transactions.update(id, { payment_status: status })
  },

  /** Delete a transaction by ID */
  delete(id: string): Promise<void> {
    return db.transactions.delete(id)
  },

  /** Count distinct selling dates in a date range (for overhead calculation) */
  async countActiveDays(startDate: string, endDate: string): Promise<number> {
    const txs = await db.transactions
      .where('purchase_date')
      .between(startDate, endDate, true, true)
      .toArray()
    const uniqueDates = new Set(txs.map((t) => t.purchase_date))
    return uniqueDates.size
  },
}
