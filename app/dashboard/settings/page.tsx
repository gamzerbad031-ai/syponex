import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { SettingsForms } from '@/components/dashboard/settings-forms'

export const metadata: Metadata = { title: 'Settings' }

export default function SettingsPage() {
  return (
    <>
      <DashboardHeading title="Settings" description="Manage your profile, security and notifications." />
      <SettingsForms />
    </>
  )
}
