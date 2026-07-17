import { customerRepository } from '@/database/repositories/customerRepository'
import { transactionRepository } from '@/database/repositories/transactionRepository'
import { paymentDetailRepository } from '@/database/repositories/paymentDetailRepository'
import type { Customer, CustomerWithStats } from '@/types/customer.types'

export const customerService = {
  /** Get all customers ordered alphabetically */
  getAll(): Promise<Customer[]> {
    return customerRepository.getAll()
  },

  /** Search customers by name — used in CustomerSelect component */
  searchByName(query: string): Promise<Customer[]> {
    return customerRepository.searchByName(query)
  },

  /**
   * Get a customer with fully computed stats:
   * - Total number of transactions
   * - Total eggs purchased
   * - Total debt (sum of remaining_balance across unpaid/partial transactions)
   */
  async getCustomerWithStats(customerId: string): Promise<CustomerWithStats | null> {
    const customer = await customerRepository.getById(customerId)
    if (!customer) return null

    const transactions = await transactionRepository.getByCustomer(customerId)

    let totalDebt = 0
    for (const tx of transactions) {
      if (tx.payment_status !== 'paid') {
        const paid = await paymentDetailRepository.getTotalPaidForTransaction(tx.id)
        totalDebt += Math.max(0, tx.total_price - paid)
      }
    }

    return {
      ...customer,
      totalTransactions: transactions.length,
      totalEggs: transactions.reduce((sum, tx) => sum + tx.quantity, 0),
      totalDebt,
    }
  },

  /**
   * Get all customers with their computed stats.
   * Customers with debt are sorted first.
   */
  async getAllWithStats(): Promise<CustomerWithStats[]> {
    const customers = await customerRepository.getAll()
    const withStats = await Promise.all(
      customers.map((c) => this.getCustomerWithStats(c.id))
    )
    // Filter out nulls and sort: debtors first, then alphabetically
    return (withStats.filter(Boolean) as CustomerWithStats[]).sort((a, b) => {
      if (b.totalDebt !== a.totalDebt) return b.totalDebt - a.totalDebt
      return a.name.localeCompare(b.name)
    })
  },

  /** Delete a customer (and cascade-delete related data via Dexie transaction) */
  deleteCustomer(id: string): Promise<void> {
    return customerRepository.delete(id)
  },
}
