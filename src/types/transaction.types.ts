export type PaymentStatus = 'paid' | 'unpaid' | 'partial'

export interface Transaction {
  id: string
  customer_id: string
  quantity: number
  price_per_egg: number
  total_price: number
  payment_status: PaymentStatus
  purchase_date: string   // ISO date YYYY-MM-DD
  notes: string | null
  created_at: number      // Unix timestamp (ms)
}

export interface TransactionWithCustomer extends Transaction {
  customer_name: string
}

export interface TransactionWithBalance extends Transaction {
  paid_amount: number
  remaining_balance: number
  customer_name?: string
}

/** Form values for add/edit transaction */
export interface TransactionFormValues {
  customer_id: string
  customer_name: string   // used for inline customer creation
  quantity: number
  price_per_egg: number
  payment_status: PaymentStatus
  purchase_date: string
  notes: string
}
