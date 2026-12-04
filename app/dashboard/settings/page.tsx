import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { requireProfile } from '@/lib/auth/profile'
import { SettingsForms } from '@/components/dashboard/settings-forms'

export const metadata: Metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const profile = await requireProfile()
  return (
    <>
      <DashboardHeading title="Settings" description="Manage your profile, security and notifications." />
      <SettingsForms profile={profile} />
    </>
  )
}
