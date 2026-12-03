import Link from 'next/link'
import type { Metadata } from 'next'
import { AuthHeading } from '@/components/auth/auth-heading'
import { OtpForm } from '@/components/auth/otp-form'

export const metadata: Metadata = { title: 'Verify your account' }

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ email?: string; next?: string }> }) {
  const { email, next } = await searchParams
  const redirectTo = next === 'reset' ? '/reset-password' : '/dashboard'

  return (
    <div className="flex flex-col gap-8">
      <AuthHeading
        title="Check your phone"
        description={
          <>
            We sent a 6-digit code to your phone number
            {email ? (
              <>
                {' '}and <span className="font-medium text-foreground">{email}</span>
              </>
            ) : null}
            . Enter it below to continue.
          </>
        }
      />
      <OtpForm redirectTo={redirectTo} />
      <p className="text-center text-sm text-muted-foreground">
        Wrong details?{' '}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Go back
        </Link>
      </p>
    </div>
  )
}
