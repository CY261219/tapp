type PaymentStatus = 'paid' | 'unpaid' | 'partial'

interface BadgeProps {
  status: PaymentStatus
}

const STATUS_CONFIG: Record<PaymentStatus, { label: string; className: string }> = {
  paid:    { label: 'Lunas',       className: 'bg-green-100 text-green-700' },
  partial: { label: 'Sebagian',    className: 'bg-amber-100 text-amber-700' },
  unpaid:  { label: 'Belum Bayar', className: 'bg-red-100 text-red-600'    },
}

export default function Badge({ status }: BadgeProps) {
  const { label, className } = STATUS_CONFIG[status]
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[0.6875rem] font-semibold tracking-wide whitespace-nowrap ${className}`}
    >
      {label}
    </span>
  )
}
