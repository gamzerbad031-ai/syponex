import { redirect } from 'next/navigation'
import { maskChallengeEmail, readChallenge } from '@/lib/auth/challenge'
import Link from 'next/link'
import type { Metadata } from 'next'
import { AuthHeading } from '@/components/auth/auth-heading'
import { OtpForm } from '@/components/auth/otp-form'

export const metadata: Metadata = { title: 'Verify your email' }

export default async function VerifyPage() {
  const email = await readChallenge('verify')
  if (!email) redirect('/login')
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading title="Check your email" description={`Enter the full code sent to ${maskChallengeEmail(email)}.`} />
      <OtpForm />
      <Link href="/login" className="text-center text-sm font-semibold text-primary hover:underline">Back to sign in</Link>
    </div>
  )
}
