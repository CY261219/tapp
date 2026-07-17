import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useEffect } from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import Button from '@/components/ui/Button'
import { formatIDR } from '@/utils/currency'
import type { Settings, SettingsFormValues } from '@/types/settings.types'

// ─── Zod Schema ───────────────────────────────────────────────────────
const schema = z.object({
  selling_price:   z.coerce.number().min(0, 'Tidak boleh negatif'),
  egg_cost:        z.coerce.number().min(0, 'Tidak boleh negatif'),
  gas_cost:        z.coerce.number().min(0, 'Tidak boleh negatif'),
  packaging_cost:  z.coerce.number().min(0, 'Tidak boleh negatif'),
  other_cost:      z.coerce.number().min(0, 'Tidak boleh negatif'),
})

// ─── Field Group: single number input with Rp prefix ─────────────────
function AmountField({
  label,
  hint,
  id,
  error,
  ...rest
}: {
  label: string
  hint?: string
  id: string
  error?: string
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-medium text-zinc-600">
        {label}
      </label>
      {hint && <p className="text-[0.65rem] text-zinc-400 -mt-0.5 leading-tight">{hint}</p>}
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-sm font-semibold text-zinc-400 pointer-events-none select-none">
          Rp
        </span>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min="0"
          step="1"
          className={[
            'h-11 w-full rounded-xl border pl-10 pr-3.5 text-sm font-medium text-zinc-900 bg-white',
            'appearance-none outline-none transition-colors duration-150',
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
              : 'border-zinc-200 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-100',
          ].join(' ')}
          {...rest}
        />
      </div>
      {error && <p role="alert" className="text-[0.75rem] text-red-600">{error}</p>}
    </div>
  )
}

// ─── Margin Preview Card ──────────────────────────────────────────────
function MarginPreview({ sellingPrice, eggCost }: { sellingPrice: number; eggCost: number }) {
  const margin = sellingPrice - eggCost
  const isPositive = margin > 0
  const isZero = margin === 0

  const Icon = isZero ? Minus : isPositive ? TrendingUp : TrendingDown
  const colorClass = isZero
    ? 'text-zinc-400'
    : isPositive
    ? 'text-green-600'
    : 'text-red-600'
  const bgClass = isZero
    ? 'bg-zinc-50 border-zinc-200'
    : isPositive
    ? 'bg-green-50 border-green-200'
    : 'bg-red-50 border-red-200'

  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl border ${bgClass}`}>
      <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${isZero ? 'bg-zinc-100' : isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
        <Icon size={16} className={colorClass} aria-hidden="true" />
      </div>
      <div>
        <p className="text-[0.65rem] font-medium text-zinc-500 leading-none mb-0.5">
          Margin per butir
        </p>
        <p className={`text-sm font-bold ${colorClass}`}>
          {margin >= 0 ? '' : '−'}{formatIDR(Math.abs(margin))}
        </p>
      </div>
    </div>
  )
}

// ─── Section Divider ─────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-[0.7rem] font-bold uppercase tracking-widest text-zinc-400">
        {children}
      </span>
      <div className="flex-1 h-px bg-zinc-100" />
    </div>
  )
}

// ─── Main Form Component ──────────────────────────────────────────────
interface SettingsFormProps {
  defaultValues: Settings
  onSubmit: (data: SettingsFormValues) => Promise<void>
  isSaving: boolean
  savedAt: number | null
}

export default function SettingsForm({
  defaultValues,
  onSubmit,
  isSaving,
  savedAt,
}: SettingsFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isDirty },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      selling_price:  defaultValues.selling_price,
      egg_cost:       defaultValues.egg_cost,
      gas_cost:       defaultValues.gas_cost,
      packaging_cost: defaultValues.packaging_cost,
      other_cost:     defaultValues.other_cost,
    },
  })

  // Sync form when DB values change (e.g. first load)
  useEffect(() => {
    reset({
      selling_price:  defaultValues.selling_price,
      egg_cost:       defaultValues.egg_cost,
      gas_cost:       defaultValues.gas_cost,
      packaging_cost: defaultValues.packaging_cost,
      other_cost:     defaultValues.other_cost,
    })
  }, [defaultValues, reset])

  // Live watch for margin preview
  const sellingPrice = Number(watch('selling_price')) || 0
  const eggCost      = Number(watch('egg_cost'))      || 0

  const handleFormSubmit = async (data: SettingsFormValues) => {
    await onSubmit(data)
    reset(data) // reset dirty state after save
  }

  return (
    <form
      id="settings-form"
      onSubmit={handleSubmit(handleFormSubmit)}
      className="flex flex-col gap-6 px-4 pb-8 pt-5"
    >
      {/* ── Harga Penjualan ─────────────────────────────────────────── */}
      <section aria-labelledby="section-harga">
        <SectionLabel>
          <span id="section-harga">Harga Penjualan</span>
        </SectionLabel>

        <div className="flex flex-col gap-3">
          <AmountField
            id="selling_price"
            label="Harga Jual per Butir"
            hint="Harga yang kamu kenakan ke pelanggan"
            error={errors.selling_price?.message}
            {...register('selling_price')}
          />
          <AmountField
            id="egg_cost"
            label="Harga Beli per Butir"
            hint="Harga beli telur — jika beli per kg, bagi dengan jumlah butir"
            error={errors.egg_cost?.message}
            {...register('egg_cost')}
          />

          {/* Live margin preview */}
          <MarginPreview sellingPrice={sellingPrice} eggCost={eggCost} />
        </div>
      </section>

      {/* ── Biaya Operasional Harian ─────────────────────────────────── */}
      <section aria-labelledby="section-operasional">
        <SectionLabel>
          <span id="section-operasional">Biaya Operasional Harian</span>
        </SectionLabel>
        <p className="text-[0.7rem] text-zinc-400 mb-3 leading-relaxed">
          Biaya ini dikurangi dari total profit di laporan berdasarkan hari aktif berjualan.
        </p>

        <div className="flex flex-col gap-3">
          <AmountField
            id="gas_cost"
            label="Biaya Gas"
            error={errors.gas_cost?.message}
            {...register('gas_cost')}
          />
          <AmountField
            id="packaging_cost"
            label="Biaya Kemasan"
            error={errors.packaging_cost?.message}
            {...register('packaging_cost')}
          />
          <AmountField
            id="other_cost"
            label="Biaya Lain-lain"
            error={errors.other_cost?.message}
            {...register('other_cost')}
          />
        </div>
      </section>

      {/* ── Save Button ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <Button
          type="submit"
          id="btn-save-settings"
          variant="primary"
          size="lg"
          fullWidth
          loading={isSaving}
          disabled={!isDirty && savedAt === null}
        >
          {isSaving ? 'Menyimpan...' : 'Simpan Pengaturan'}
        </Button>

        {/* Save feedback */}
        {savedAt && !isDirty && (
          <p className="text-center text-xs text-green-600 font-medium">
            ✓ Pengaturan berhasil disimpan
          </p>
        )}
      </div>
    </form>
  )
}
