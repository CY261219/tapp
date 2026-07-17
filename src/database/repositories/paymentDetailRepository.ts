import { db } from '@/database/db'
import type { PaymentDetail } from '@/types/payment.types'

function newId(): string {
  return crypto.randomUUID()
}

export const paymentDetailRepository = {
  /** Get all details for a specific payment */
  getByPayment(paymentId: string): Promise<PaymentDetail[]> {
    return db.payment_details.where('payment_id').equals(paymentId).toArray()
  },

  /** Get all payment detail records for a specific transaction */
  getByTransaction(transactionId: string): Promise<PaymentDetail[]> {
    return db.payment_details
      .where('transaction_id')
      .equals(transactionId)
      .toArray()
  },

  /** Sum of all paid amounts for a transaction across all payments */
  async getTotalPaidForTransaction(transactionId: string): Promise<number> {
    const details = await db.payment_details
      .where('transaction_id')
      .equals(transactionId)
      .toArray()
    return details.reduce((sum, d) => sum + d.paid_amount, 0)
  },

  /** Create a single payment detail record */
  async create(data: Omit<PaymentDetail, 'id'>): Promise<PaymentDetail> {
    const detail: PaymentDetail = { ...data, id: newId() }
    await db.payment_details.add(detail)
    return detail
  },

  /** Bulk create multiple payment detail records (used when recording a payment) */
  async createMany(details: Omit<PaymentDetail, 'id'>[]): Promise<PaymentDetail[]> {
    const records: PaymentDetail[] = details.map((d) => ({ ...d, id: newId() }))
    await db.payment_details.bulkAdd(records)
    return records
  },

  /** Delete all details for a given payment (used when deleting a payment) */
  deleteByPayment(paymentId: string): Promise<number> {
    return db.payment_details.where('payment_id').equals(paymentId).delete()
  },
}
