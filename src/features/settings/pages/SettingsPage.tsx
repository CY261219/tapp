import PageHeader from '@/components/layout/PageHeader'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { useSettings } from '../hooks/useSettings'
import SettingsForm from '../components/SettingsForm'
import BackupRestore from '../components/BackupRestore'

export default function SettingsPage() {
  const { settings, isLoading, isSaving, savedAt, updateSettings } = useSettings()

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader title="Pengaturan" />

      {isLoading ? (
        <LoadingSpinner fullPage />
      ) : (
        <>
          <SettingsForm
            defaultValues={settings}
            onSubmit={updateSettings}
            isSaving={isSaving}
            savedAt={savedAt}
          />
          <div className="px-4 pb-6">
            <BackupRestore />
          </div>
        </>
      )}
    </div>
  )
}
