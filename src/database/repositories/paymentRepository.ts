import { db } from '@/database/db'
import type { Payment } from '@/types/payment.types'

function newId(): string {
  return crypto.randomUUID()
}

export const paymentRepository = {
  /** Get all payments ordered by date desc */
  getAll(): Promise<Payment[]> {
    return db.payments.orderBy('payment_date').reverse().toArray()
  },

  /** Get a single payment by ID */
  getById(id: string): Promise<Payment | undefined> {
    return db.payments.get(id)
  },

  /** Get all payments for a specific customer */
  getByCustomer(customerId: string): Promise<Payment[]> {
    return db.payments
      .where('customer_id')
      .equals(customerId)
      .reverse()
      .sortBy('payment_date')
  },

  /** Create a new payment record */
  async create(data: Omit<Payment, 'id' | 'created_at'>): Promise<Payment> {
    const payment: Payment = {
      ...data,
      id: newId(),
      created_at: Date.now(),
    }
    await db.payments.add(payment)
    return payment
  },

  /** Delete a payment by ID */
  delete(id: string): Promise<void> {
    return db.payments.delete(id)
  },
}
