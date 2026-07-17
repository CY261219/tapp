import { useState, useRef } from 'react'
import { Download, Upload } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { db } from '@/database/db'
import 'dexie-export-import'

export default function BackupRestore() {
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = async () => {
    setIsExporting(true)
    setMessage(null)
    try {
      const blob = await db.export({ prettyJson: true })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `tapp-backup-${new Date().toISOString().split('T')[0]}.json`
      a.click()
      URL.revokeObjectURL(url)
      setMessage({ type: 'success', text: 'Backup berhasil diunduh.' })
    } catch (err) {
      console.error('Export error:', err)
      setMessage({ type: 'error', text: 'Gagal melakukan backup data.' })
    } finally {
      setIsExporting(false)
    }
  }

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!confirm('Peringatan: Mengimpor backup akan MENGHAPUS semua data yang ada saat ini dan menggantinya dengan data dari file backup. Apakah Anda yakin?')) {
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    setIsImporting(true)
    setMessage(null)
    try {
      await db.delete() // Clear current DB
      await db.open() // Reopen clean DB
      await db.import(file) // Import data
      setMessage({ type: 'success', text: 'Restore data berhasil. Silakan muat ulang aplikasi.' })
      setTimeout(() => window.location.reload(), 1500)
    } catch (err) {
      console.error('Import error:', err)
      setMessage({ type: 'error', text: 'Gagal melakukan restore data.' })
    } finally {
      setIsImporting(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  return (
    <Card className="flex flex-col gap-4 p-4 mt-6">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-bold text-zinc-900">Backup & Restore</h3>
        <p className="text-xs text-zinc-500">
          Amankan data Anda dengan menyimpannya ke file JSON, atau pulihkan data dari file backup.
        </p>
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={handleExport}
          disabled={isExporting || isImporting}
          className="flex-1 text-xs"
        >
          {isExporting ? 'Memproses...' : <><Download size={16} className="mr-1.5" /> Backup</>}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={handleImportClick}
          disabled={isExporting || isImporting}
          className="flex-1 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          {isImporting ? 'Memproses...' : <><Upload size={16} className="mr-1.5" /> Restore</>}
        </Button>
      </div>

      <input
        type="file"
        accept=".json"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {message && (
        <div className={`p-3 rounded-lg text-xs font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {message.text}
        </div>
      )}
    </Card>
  )
}
