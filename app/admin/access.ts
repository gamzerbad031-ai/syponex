'use server'

import { headers } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { authClient } from '@/lib/auth/server'

export async function staffAccess(_previous: { message: string; qr?: string; factor?: string }, form: FormData) {
  if ((await headers()).get('host') !== 'admin.syponex.com.ng') notFound()
  const client = await authClient()
  if (!client) return { message: 'Staff authentication is unavailable.' }
  const action = form.get('action')
  if (action === 'logout') {
    await client.auth.signOut({ scope: 'local' })
    redirect('/')
  }
  if (action === 'login') {
    const { error } = await client.auth.signInWithPassword({
      email: String(form.get('email') ?? '').trim(), password: String(form.get('password') ?? ''),
    })
    if (error) return { message: 'Unable to sign in with these details.' }
  }
  const { data: { user } } = await client.auth.getUser()
  if (!user?.email_confirmed_at || user.app_metadata.role !== 'super_admin') {
    await client.auth.signOut({ scope: 'local' })
    return { message: 'Unable to sign in with these details.' }
  }
  if (action === 'login') redirect('/')
  const { data: factors, error } = await client.auth.mfa.listFactors()
  if (error) return { message: 'Authenticator information is unavailable.' }
  if (action === 'enrol' && !factors.all.some(f => f.status === 'verified')) {
    const { data, error } = await client.auth.mfa.enroll({ factorType: 'totp', issuer: 'Syponex Staff' })
    if (error) return { message: 'Unable to set up the authenticator.' }
    return { message: 'Scan this code with your authenticator, then enter the six digits.', qr: data.totp.qr_code, factor: data.id }
  }
  const factorId = String(form.get('factor') || factors.totp[0]?.id || '')
  if (action === 'verify' && factors.all.some(f => f.id === factorId && f.factor_type === 'totp')) {
    const { error } = await client.auth.mfa.challengeAndVerify({ factorId, code: String(form.get('code') ?? '').trim() })
    if (!error) redirect('/')
    return { message: 'That code was rejected. Enter the current authenticator code.', factor: factorId }
  }
  return { message: 'Sign in again to continue.' }
}
