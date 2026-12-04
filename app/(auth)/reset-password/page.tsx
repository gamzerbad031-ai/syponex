import { redirect } from 'next/navigation'
import { maskChallengeEmail, readChallenge } from '@/lib/auth/challenge'
import type { Metadata } from 'next'
import { AuthHeading } from '@/components/auth/auth-heading'
import { ResetPasswordForm } from '@/components/auth/password-forms'

export const metadata: Metadata = { title: 'Set a new password' }

export default async function ResetPasswordPage() {
  const email = await readChallenge('recovery')
  if (!email) redirect('/forgot-password')
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading title="Set a new password" description={`If an account exists for this address, a reset code will arrive at ${maskChallengeEmail(email)}.`} />
      <ResetPasswordForm />
    </div>
  )
}
