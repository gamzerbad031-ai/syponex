'use server'

import { redirect } from 'next/navigation'
import { clearChallenge, readChallenge, saveChallenge } from './challenge'
import { authClient } from './server'
import { emailField, loginSchema, registerSchema, resetSchema, verificationSchema } from './validation'

const unavailable = 'Account services are temporarily unavailable. Please try again later.'

export async function register(input: unknown) {
  const result = registerSchema.safeParse(input)
  if (!result.success) return { error: 'Check your registration details and try again.' }
  const client = await authClient()
  if (!client) return { error: unavailable }

  const { email, password, firstName, lastName, phone, referral } = result.data
  if (referral) {
    const check = await client.rpc('valid_referral', { candidate: referral })
    if (check.error) return { error: 'Referral verification is unavailable. Please try again.' }
    if (!check.data) return { error: 'That referral code was not found. Check it or leave it blank.' }
  }
  const digits = phone.replace(/\D/g, '')
  const normalizedPhone = digits.startsWith('234') ? `+${digits}` : `+234${digits.slice(1)}`
  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: { data: { firstName, lastName, phone: normalizedPhone, referral: referral || null } },
  })
  if (error && error.code !== 'user_already_exists') {
    return { error: 'We couldn’t send a verification email. Please wait a moment and try again.' }
  }
  if (data?.session) {
    await client.auth.signOut({ scope: 'local' })
    return { error: unavailable }
  }
  await saveChallenge('verify', email)
  return {}
}

export async function login(input: unknown) {
  const result = loginSchema.safeParse(input)
  if (!result.success) return { error: 'Enter a valid email address and password.' }
  const client = await authClient()
  if (!client) return { error: unavailable }

  const { data, error } = await client.auth.signInWithPassword(result.data)
  if (error?.code === 'email_not_confirmed') {
    await saveChallenge('verify', result.data.email)
    return { unconfirmed: true }
  }
  if (error || !data.user) return { error: 'We couldn’t sign you in. Check your email and password and try again.' }
  return {}
}

export async function verifyEmail(input: unknown) {
  const result = verificationSchema.safeParse(input)
  if (!result.success) return { error: 'Enter the full code from your email.' }
  const email = await readChallenge('verify')
  if (!email) return { error: 'This verification page expired. Sign in to resume verification.' }
  const client = await authClient()
  if (!client) return { error: unavailable }

  const { error } = await client.auth.verifyOtp({ email, token: result.data.code, type: 'email' })
  if (error?.status === 429) return { error: 'Too many attempts. Please wait a moment and try again.' }
  if (error) return { error: 'This code is invalid or expired. Use the latest code or request a new one.' }
  await clearChallenge('verify')
  return {}
}

export async function resendVerification() {
  const email = await readChallenge('verify')
  if (!email) return { error: 'This verification page expired. Sign in to resume verification.' }
  const client = await authClient()
  if (!client) return { error: unavailable }

  const { error } = await client.auth.resend({ type: 'signup', email })
  if (error?.status === 429) return { error: 'Please wait before requesting another code.' }
  if (error && error.code !== 'user_not_found' && error.code !== 'email_address_not_authorized') return { error: unavailable }
  await saveChallenge('verify', email)
  return {}
}

export async function requestPasswordReset(input: unknown) {
  const result = emailField.safeParse(input)
  if (!result.success) return { error: 'Enter a valid email address.' }
  return sendRecoveryCode(result.data)
}

export async function resendPasswordReset() {
  const email = await readChallenge('recovery')
  if (!email) return { error: 'This reset page expired. Start a new password reset.' }
  return sendRecoveryCode(email)
}

async function sendRecoveryCode(email: string) {
  const client = await authClient()
  if (!client) return { error: unavailable }

  const { error } = await client.auth.resetPasswordForEmail(email)
  if (error?.status === 429) return { error: 'Please wait before requesting another code.' }
  if (error && error.code !== 'user_not_found' && error.code !== 'email_address_not_authorized') return { error: unavailable }
  await saveChallenge('recovery', email)
  return {}
}

export async function resetPassword(input: unknown) {
  const result = resetSchema.safeParse(input)
  if (!result.success) return { error: 'Check your reset details and try again.' }
  const client = await authClient()
  if (!client) return { error: unavailable }

  const email = await readChallenge('recovery')
  if (!email) return { error: 'This reset page expired. Start a new password reset.' }
  const { code, password } = result.data
  const { data, error } = await client.auth.verifyOtp({ email, token: code, type: 'recovery' })
  if (error || !data.session) return { error: 'This code is invalid or expired. Request a new code and try again.' }

  const updated = await client.auth.updateUser({ password })
  const signedOut = await client.auth.signOut({ scope: updated.error ? 'local' : 'global' })
  if (updated.error) return { error: 'We couldn’t update your password. Request a new code and choose a different password.' }
  await clearChallenge('recovery')
  if (signedOut.error) return { error: 'Your password changed, but we couldn’t end your session. Sign out and sign in again.' }
  return {}
}

export async function logout() {
  const client = await authClient()
  const result = await client?.auth.signOut({ scope: 'local' })
  if (result?.error) redirect('/dashboard?signout=failed')
  redirect('/login')
}
