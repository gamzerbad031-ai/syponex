import Link from 'next/link'
import type { Metadata } from 'next'
import { AuthHeading } from '@/components/auth/auth-heading'
import { OtpForm } from '@/components/auth/otp-form'

export const metadata: Metadata = { title: 'Verify your email' }

export default function VerifyPage() {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading title="Check your email" description="Enter the six-digit code sent to the email address you used to register." />
      <OtpForm />
      <Link href="/login" className="text-center text-sm font-semibold text-primary hover:underline">Back to sign in</Link>
    </div>
  )
}
