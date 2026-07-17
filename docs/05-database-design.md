# Database Design
Database Type:
- IndexedDB
- Dexie.js

## Customer Table
Fields:

- id
- name
- created_at

## Transaction Table
Fields:
- id
- customer_id
- quantity
- price_per_egg
- total_price
- payment_status
- purchase_date
- notes
- created_at

## Payment Table
Fields:
- id
- customer_id
- payment_date
- total_payment
- created_at

## Payment Detail Table
Fields:
- id
- payment_id
- transaction_id
- paid_amount

Supports:
- Partial Payment
- Full Payment

## Settings Table
Fields:

- id
- selling_price
- egg_cost
- gas_cost
- packaging_cost
- other_cost

## Profit Formula
Profit = Total Sales - Total Costs

## Relationships
Customer
1 -> many Transactions
Customer
1 -> many Payments
Payment
1 -> many Payment Details
Transaction
1 -> many Payment Details