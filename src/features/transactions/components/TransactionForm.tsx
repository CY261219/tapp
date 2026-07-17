import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useEffect } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import CustomerSelect from './CustomerSelect'
import AmountDisplay from '@/components/ui/AmountDisplay'
import { calcTotalPrice } from '@/utils/calculation'
import type { TransactionFormValues } from '@/types/transaction.types'

const schema = z.object({
  customer_id: z.string(),
  customer_name: z.string(),
  quantity: z.coerce.number().min(1, 'Jumlah minimal 1'),
  price_per_egg: z.coerce.number().min(1, 'Harga minimal 1'),
  payment_status: z.enum(['paid', 'partial', 'unpaid']),
  purchase_date: z.string().min(1, 'Tanggal wajib diisi'),
  notes: z.string(),
}).refine(
  (data) => data.customer_id || data.customer_name.trim(),
  {
    message: 'Pelanggan wajib diisi',
    path: ['customer_name'],
  }
)

interface TransactionFormProps {
  defaultValues: Partial<TransactionFormValues>
  onSubmit: (data: TransactionFormValues) => Promise<void>
  isSaving: boolean
  isEdit?: boolean
}

export default function TransactionForm({
  defaultValues,
  onSubmit,
  isSaving,
  isEdit = false,
}: TransactionFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      customer_id: '',
      customer_name: '',
      quantity: '' as unknown as number,
      price_per_egg: '' as unknown as number,
      payment_status: 'unpaid',
      purchase_date: new Date().toISOString().split('T')[0],
      notes: '',
      ...defaultValues,
    },
  })

  // Watch values for total calculation
  const quantity = Number(watch('quantity')) || 0
  const price_per_egg = Number(watch('price_per_egg')) || 0
  const total = calcTotalPrice(quantity, price_per_egg)

  // Re-sync defaults if they change (e.g. data loaded async)
  useEffect(() => {
    reset(defaultValues)
  }, [defaultValues, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 px-4 py-5">
      
      {/* ── Customer Select ── */}
      <Controller
        name="customer_name"
        control={control}
        render={({ field }) => (
          <CustomerSelect
            label="Pelanggan"
            valueId={watch('customer_id')}
            valueName={field.value}
            onChange={(id, name) => {
              field.onChange(name) // Set customer_name
              control._formValues.customer_id = id // Imperatively set ID without triggering re-render of everything
            }}
            error={errors.customer_name?.message}
          />
        )}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          type="number"
          inputMode="numeric"
          min="1"
          placeholder="0"
          label="Jumlah (Butir)"
          error={errors.quantity?.message}
          {...register('quantity')}
        />
        <Input
          type="number"
          inputMode="numeric"
          min="1"
          placeholder="0"
          label="Harga Satuan"
          error={errors.price_per_egg?.message}
          {...register('price_per_egg')}
        />
      </div>

      {/* ── Total Calculation Preview ── */}
      <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-200">
        <span className="text-sm font-semibold text-zinc-600">Total Harga</span>
        <AmountDisplay amount={total} size="lg" />
      </div>

      {/* ── Additional Info ── */}
      <div className="flex flex-col gap-4">
        <Select
          label="Status Pembayaran"
          options={[
            { value: 'unpaid', label: 'Belum Bayar' },
            { value: 'paid', label: 'Lunas' },
          ]}
          error={errors.payment_status?.message}
          {...register('payment_status')}
        />

        <Input
          type="date"
          label="Tanggal Pembelian"
          error={errors.purchase_date?.message}
          {...register('purchase_date')}
        />

        <Textarea
          label="Catatan (Opsional)"
          placeholder="Tulis catatan jika ada..."
          error={errors.notes?.message}
          {...register('notes')}
        />
      </div>

      <div className="mt-2">
        <Button type="submit" variant="primary" size="lg" fullWidth loading={isSaving}>
          {isEdit ? 'Simpan Perubahan' : 'Simpan Transaksi'}
        </Button>
      </div>
    </form>
  )
}
