export interface Payment {
  id: string
  customer_id: string
  payment_date: string   // ISO date YYYY-MM-DD
  total_payment: number
  created_at: number     // Unix timestamp (ms)
}

export interface PaymentDetail {
  id: string
  payment_id: string
  transaction_id: string
  paid_amount: number
}

/** A transaction row shown in the payment selection UI */
export interface DebtTransaction {
  transaction_id: string
  purchase_date: string
  quantity: number
  price_per_egg: number
  total_price: number
  paid_amount: number
  remaining_balance: number
  payment_status: 'unpaid' | 'partial'
}
