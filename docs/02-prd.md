# Product Requirement Document

## Core Features

1. Dashboard
2. Transactions
3. Customers
4. Payments
5. Reports
6. Settings

---

## Dashboard

Must display:

- Today's Sales
- Today's Total Eggs Sold
- Total Profit
- Total Receivables
- Total Customers with Debt
- Weekly Sales
- Monthly Sales

---

## Transactions

Required fields:

- Customer Name
- Purchase Date
- Quantity
- Price per Egg
- Total Price
- Payment Status

Business Rules:

- Auto calculate total price.
- Default purchase date is today.
- Quantity minimum is 1.
- Support paid and unpaid transactions.

---

## Customers

Customer Information:

- Name
- Total Purchases
- Total Eggs Purchased
- Total Debt
- Purchase History
- Payment History

---

## Payments

Support:

- Full Payment
- Partial Payment

Customer debt details must display:

- Purchase Date
- Day Name
- Quantity
- Price
- Payment Status

---

## Reports

Support:

- Daily
- Weekly
- Monthly
- Custom Date Range

---

## Settings

Support:

- Selling Price
- Egg Cost
- Gas Cost
- Packaging Cost
- Other Costs

---

## Non Functional Requirements

- Offline First
- Mobile First
- Single User
- No Backend
- Fast Input
- Lightweight