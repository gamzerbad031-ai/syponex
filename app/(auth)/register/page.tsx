import Link from 'next/link'
import type { Metadata } from 'next'
import { AuthHeading } from '@/components/auth/auth-heading'
import { RegisterForm } from '@/components/auth/register-form'

export const metadata: Metadata = { title: 'Create account', description: 'Create your free Syponex account.' }

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ ref?:string }> }) {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading title="Create your free account" description="It takes less than a minute. No card required." />
      <RegisterForm referral={String((await searchParams).ref ?? '').slice(0,64)} />
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
