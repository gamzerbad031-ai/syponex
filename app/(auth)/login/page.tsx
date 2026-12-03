import Link from 'next/link'
import type { Metadata } from 'next'
import { AuthHeading } from '@/components/auth/auth-heading'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = { title: 'Sign in', description: 'Sign in to your Syponex account.' }

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading title="Welcome back" description="Sign in to buy data, airtime and pay bills from your wallet." />
      <LoginForm />
      <p className="text-center text-sm text-muted-foreground">
        New to Syponex?{' '}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Create a free account
        </Link>
      </p>
    </div>
  )
}
