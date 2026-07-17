import { useState, useRef, useEffect } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/database/db'
import { Search, Plus } from 'lucide-react'

interface CustomerSelectProps {
  label?: string
  valueId: string
  valueName: string
  onChange: (id: string, name: string) => void
  error?: string
}

export default function CustomerSelect({ label, valueId, valueName, onChange, error }: CustomerSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState(valueName)
  const containerRef = useRef<HTMLDivElement>(null)

  // Sync external name changes (e.g. initial load or form reset)
  useEffect(() => {
    setSearch(valueName)
  }, [valueName])

  // Live query for customers matching the search
  const customers = useLiveQuery(
    async () => {
      if (!search.trim()) {
        // Return 5 most recent customers if no search
        return db.customers.orderBy('created_at').reverse().limit(5).toArray()
      }
      const q = search.toLowerCase()
      // Basic prefix/includes search
      return db.customers
        .filter((c) => c.name.toLowerCase().includes(q))
        .limit(10)
        .toArray()
    },
    [search],
    []
  )

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
        // If they typed a name but didn't pick an existing one,
        // treat it as a "New Customer" creation using the typed name.
        if (search.trim() && !valueId) {
          onChange('', search.trim())
        }
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [search, valueId, onChange])

  const exactMatch = customers?.find((c) => c.name.toLowerCase() === search.toLowerCase().trim())
  const showCreateNew = search.trim().length > 0 && !exactMatch

  const handleSelect = (id: string, name: string) => {
    setSearch(name)
    onChange(id, name)
    setIsOpen(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    // When typing, we clear the ID because it might be a new customer now
    if (valueId) onChange('', e.target.value)
    else onChange('', e.target.value) // Just update the name
    
    setIsOpen(true)
  }

  return (
    <div className="flex flex-col gap-1 relative" ref={containerRef}>
      {label && (
        <label className="text-xs font-medium text-zinc-700 leading-none">
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          type="text"
          value={search}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder="Cari atau ketik nama baru..."
          autoComplete="off"
          className={[
            'h-11 w-full rounded-xl border pl-10 pr-3.5 text-sm text-zinc-900 bg-white',
            'placeholder:text-zinc-400 outline-none transition-colors duration-150',
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
              : 'border-zinc-200 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-100',
          ].join(' ')}
        />
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-[0.75rem] text-red-600 leading-tight">
          {error}
        </p>
      )}

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-[calc(100%+0.25rem)] left-0 w-full bg-white border border-zinc-200 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto py-1">
          {customers?.map((customer) => (
            <button
              key={customer.id}
              type="button"
              className="w-full text-left px-4 py-2.5 text-sm text-zinc-900 hover:bg-zinc-50 active:bg-zinc-100"
              onClick={() => handleSelect(customer.id, customer.name)}
            >
              {customer.name}
            </button>
          ))}

          {showCreateNew && (
            <button
              type="button"
              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-zinc-900 hover:bg-zinc-50 active:bg-zinc-100 border-t border-zinc-100"
              onClick={() => handleSelect('', search.trim())}
            >
              <div className="flex items-center justify-center w-6 h-6 rounded bg-zinc-100 shrink-0">
                <Plus size={14} className="text-zinc-600" />
              </div>
              <span className="truncate">
                Tambah baru: <span className="font-semibold">{search.trim()}</span>
              </span>
            </button>
          )}

          {!showCreateNew && customers?.length === 0 && !search.trim() && (
            <div className="px-4 py-3 text-sm text-zinc-400 text-center">
              Ketik nama untuk mencari
            </div>
          )}
        </div>
      )}
    </div>
  )
}
