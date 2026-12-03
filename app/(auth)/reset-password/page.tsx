import type { Metadata } from 'next'
import { AuthHeading } from '@/components/auth/auth-heading'
import { ResetPasswordForm } from '@/components/auth/password-forms'

export const metadata: Metadata = { title: 'Set a new password' }

export default function ResetPasswordPage() {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading title="Set a new password" description="Choose a strong password you haven’t used on Syponex before." />
      <ResetPasswordForm />
    </div>
  )
}
