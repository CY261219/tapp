import { db } from '@/database/db'
import type { Customer } from '@/types/customer.types'

/** Generate a UUID for new records */
function newId(): string {
  return crypto.randomUUID()
}

export const customerRepository = {
  /** Get all customers ordered alphabetically by name */
  getAll(): Promise<Customer[]> {
    return db.customers.orderBy('name').toArray()
  },

  /** Get a single customer by ID */
  getById(id: string): Promise<Customer | undefined> {
    return db.customers.get(id)
  },

  /** Search customers by name (case-insensitive prefix match) */
  searchByName(query: string): Promise<Customer[]> {
    const q = query.toLowerCase()
    return db.customers
      .filter((c) => c.name.toLowerCase().includes(q))
      .toArray()
  },

  /** Create a new customer — returns the created customer */
  async create(name: string): Promise<Customer> {
    const customer: Customer = {
      id: newId(),
      name: name.trim(),
      created_at: Date.now(),
    }
    await db.customers.add(customer)
    return customer
  },

  /** Update customer name */
  update(id: string, name: string): Promise<number> {
    return db.customers.update(id, { name: name.trim() })
  },

  /** Delete a customer by ID */
  delete(id: string): Promise<void> {
    return db.customers.delete(id)
  },

  /** Count total customers */
  count(): Promise<number> {
    return db.customers.count()
  },
}
