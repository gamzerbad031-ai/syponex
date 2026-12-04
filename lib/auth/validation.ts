import { z } from 'zod'
import { isValidNigerianPhone } from '@/lib/format'

export const emailField = z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address'))
const passwordField = z.string()
  .min(8, 'Use at least 8 characters')
  .max(72, 'Use no more than 72 characters')
  .refine((value) => new TextEncoder().encode(value).length <= 72, 'Password exceeds 72 bytes')
  .regex(/[A-Z]/, 'Add an uppercase letter')
  .regex(/[0-9]/, 'Add a number')

const passwordFields = { password: passwordField, confirm: z.string() }
const matches = ({ password, confirm }: { password: string; confirm: string }) => password === confirm
const matchError = { path: ['confirm'], message: 'Passwords do not match' }
export const otpPattern = '[0-9]{6,10}'
const code = z.string().trim().regex(new RegExp(`^${otpPattern}$`), 'Enter the full code from your email')

export const loginSchema = z.object({ email: emailField, password: z.string().min(1, 'Enter your password').max(72) })
export const registerSchema = z.object({
  ...passwordFields,
  firstName: z.string().trim().min(2, 'Enter your first name').max(80),
  lastName: z.string().trim().min(2, 'Enter your last name').max(80),
  email: emailField,
  phone: z.string().max(40).refine(isValidNigerianPhone, 'Enter a valid Nigerian phone number'),
  referral: z.string().trim().max(64).optional(),
  terms: z.literal('on', { error: 'You need to accept the terms to continue' }),
}).refine(matches, matchError)

export const verificationSchema = z.object({ code })
export const resetSchema = z.object({ ...passwordFields, code }).refine(matches, matchError)
