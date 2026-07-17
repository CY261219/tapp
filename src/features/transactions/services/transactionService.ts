import { db } from '@/database/db'
import { customerRepository } from '@/database/repositories/customerRepository'
import { transactionRepository } from '@/database/repositories/transactionRepository'
import { paymentDetailRepository } from '@/database/repositories/paymentDetailRepository'
import { settingsRepository } from '@/database/repositories/settingsRepository'
import { calcTotalPrice } from '@/utils/calculation'
import { today } from '@/utils/date'
import type { Transaction, TransactionFormValues, TransactionWithBalance } from '@/types/transaction.types'
import type { Customer } from '@/types/customer.types'

export const transactionService = {
  /** Get all transactions (newest first) */
  getAll(): Promise<Transaction[]> {
    return transactionRepository.getAll()
  },

  /** Get a transaction by ID */
  getById(id: string): Promise<Transaction | undefined> {
    return transactionRepository.getById(id)
  },

  /** Get the current default selling price from settings */
  async getDefaultSellingPrice(): Promise<number> {
    const settings = await settingsRepository.get()
    return settings.selling_price
  },

  /**
   * Create a new transaction.
   * - If customer_id is empty, creates a new customer from customer_name.
   * - Auto-calculates total_price.
   * - Returns the created transaction.
   */
  async createTransaction(data: TransactionFormValues): Promise<Transaction> {
    return db.transaction('rw', db.customers, db.transactions, async () => {
      let customerId = data.customer_id.trim()

      // Create new customer if one wasn't selected from the list
      if (!customerId && data.customer_name.trim()) {
        const existingCustomers = await customerRepository.searchByName(data.customer_name.trim())
        const exactMatch = existingCustomers.find((c) => c.name.toLowerCase() === data.customer_name.trim().toLowerCase())
        
        if (exactMatch) {
          customerId = exactMatch.id
        } else {
          const newCustomer: Customer = await customerRepository.create(data.customer_name.trim())
          customerId = newCustomer.id
        }
      }

      const totalPrice = calcTotalPrice(data.quantity, data.price_per_egg)

      return transactionRepository.create({
        customer_id: customerId,
        quantity: data.quantity,
        price_per_egg: data.price_per_egg,
        total_price: totalPrice,
        payment_status: data.payment_status,
        purchase_date: data.purchase_date || today(),
        notes: data.notes.trim() || null,
      })
    })
  },

  /**
   * Update an existing transaction.
   * Recalculates total_price if quantity or price_per_egg changed.
   */
  async updateTransaction(
    id: string,
    data: Partial<TransactionFormValues>
  ): Promise<void> {
    const existing = await transactionRepository.getById(id)
    if (!existing) throw new Error('Transaction not found')

    const quantity = data.quantity ?? existing.quantity
    const pricePerEgg = data.price_per_egg ?? existing.price_per_egg
    const totalPrice = calcTotalPrice(quantity, pricePerEgg)

    await transactionRepository.update(id, {
      quantity,
      price_per_egg: pricePerEgg,
      total_price: totalPrice,
      payment_status: data.payment_status ?? existing.payment_status,
      purchase_date: data.purchase_date ?? existing.purchase_date,
      notes: data.notes != null ? (data.notes.trim() || null) : existing.notes,
    })
  },

  /** Delete a transaction by ID */
  deleteTransaction(id: string): Promise<void> {
    return transactionRepository.delete(id)
  },

  /**
   * Get all transactions with their remaining balance enriched.
   * Used in payment module to show how much each transaction still owes.
   */
  async getWithBalances(transactionIds: string[]): Promise<TransactionWithBalance[]> {
    const results: TransactionWithBalance[] = []
    for (const txId of transactionIds) {
      const tx = await transactionRepository.getById(txId)
      if (!tx) continue
      const paid = await paymentDetailRepository.getTotalPaidForTransaction(txId)
      results.push({
        ...tx,
        paid_amount: paid,
        remaining_balance: Math.max(0, tx.total_price - paid),
      })
    }
    return results
  },
}
