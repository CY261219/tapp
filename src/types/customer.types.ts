export interface Customer {
  id: string
  name: string
  created_at: number
}

export interface CustomerWithStats extends Customer {
  totalTransactions: number
  totalEggs: number
  totalDebt: number
}
