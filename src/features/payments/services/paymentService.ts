import { db } from '@/database/db'
import { paymentRepository } from '@/database/repositories/paymentRepository'
import { paymentDetailRepository } from '@/database/repositories/paymentDetailRepository'
import { transactionRepository } from '@/database/repositories/transactionRepository'
import { customerRepository } from '@/database/repositories/customerRepository'
import { today } from '@/utils/date'
import type { Payment, PaymentDetail, DebtTransaction } from '@/types/payment.types'
import type { CustomerWithStats } from '@/types/customer.types'

/** A payment selection: which transaction to pay and how much */
export interface PaymentSelection {
  transactionId: string
  amount: number        // Amount to apply to this transaction
}

export const paymentService = {
  /** Get all payments for a customer (sorted newest first) */
  getByCustomer(customerId: string): Promise<Payment[]> {
    return paymentRepository.getByCustomer(customerId)
  },

  /**
   * Get all unpaid/partial transactions for a customer,
   * enriched with paid_amount and remaining_balance.
   * Sorted by purchase_date ASC (oldest debt first).
   */
  async getCustomerDebt(customerId: string): Promise<DebtTransaction[]> {
    const unpaid = await transactionRepository.getUnpaidByCustomer(customerId)
    const result: DebtTransaction[] = []

    for (const tx of unpaid) {
      const paid = await paymentDetailRepository.getTotalPaidForTransaction(tx.id)
      const remaining = Math.max(0, tx.total_price - paid)
      if (remaining > 0) {
        result.push({
          transaction_id: tx.id,
          purchase_date: tx.purchase_date,
          quantity: tx.quantity,
          price_per_egg: tx.price_per_egg,
          total_price: tx.total_price,
          paid_amount: paid,
          remaining_balance: remaining,
          payment_status: tx.payment_status as 'unpaid' | 'partial',
        })
      }
    }

    return result
  },

  /**
   * Get all customers who have any outstanding debt.
   * Returns customers with their totalDebt sorted descending.
   */
  async getDebtList(): Promise<CustomerWithStats[]> {
    const customerIds = await transactionRepository.getCustomersWithDebt()
    const result: CustomerWithStats[] = []

    for (const customerId of customerIds) {
      const customer = await customerRepository.getById(customerId as string)
      if (!customer) continue

      const debts = await paymentService.getCustomerDebt(customerId as string)
      const totalDebt = debts.reduce((sum, d) => sum + d.remaining_balance, 0)

      if (totalDebt > 0) {
        const allTx = await transactionRepository.getByCustomer(customerId as string)
        result.push({
          ...customer,
          totalTransactions: allTx.length,
          totalEggs: allTx.reduce((s, t) => s + t.quantity, 0),
          totalDebt,
        })
      }
    }

    return result.sort((a, b) => b.totalDebt - a.totalDebt)
  },

  /**
   * Record a payment for a customer.
   * - Creates one Payment record.
   * - Creates one PaymentDetail per selected transaction.
   * - Updates each transaction's payment_status.
   * All operations are atomic (Dexie transaction).
   */
  async recordPayment(
    customerId: string,
    selections: PaymentSelection[],
    paymentDate: string = today()
  ): Promise<Payment> {
    const totalPayment = selections.reduce((sum, s) => sum + s.amount, 0)

    return db.transaction(
      'rw',
      db.payments,
      db.payment_details,
      db.transactions,
      async () => {
        // 1. Create the parent payment record
        const payment = await paymentRepository.create({
          customer_id: customerId,
          payment_date: paymentDate,
          total_payment: totalPayment,
        })

        // 2. Create payment details + update each transaction status
        const details: Omit<PaymentDetail, 'id'>[] = []

        for (const sel of selections) {
          const tx = await transactionRepository.getById(sel.transactionId)
          if (!tx) continue

          details.push({
            payment_id: payment.id,
            transaction_id: sel.transactionId,
            paid_amount: sel.amount,
          })

          // Determine new status for this transaction
          const previouslyPaid = await paymentDetailRepository.getTotalPaidForTransaction(
            sel.transactionId
          )
          const totalNowPaid = previouslyPaid + sel.amount
          const newStatus =
            totalNowPaid >= tx.total_price ? 'paid'
            : totalNowPaid > 0 ? 'partial'
            : 'unpaid'

          await transactionRepository.updateStatus(sel.transactionId, newStatus)
        }

        await paymentDetailRepository.createMany(details)

        return payment
      }
    )
  },

  /** Get the total outstanding debt amount for a customer */
  async getTotalDebt(customerId: string): Promise<number> {
    const debts = await paymentService.getCustomerDebt(customerId)
    return debts.reduce((sum, d) => sum + d.remaining_balance, 0)
  },
}
