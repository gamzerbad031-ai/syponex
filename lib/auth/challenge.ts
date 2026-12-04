import { cookies } from 'next/headers'
import { authCookieOptions } from './config'
import { emailField } from './validation'

type Flow = 'verify' | 'recovery'

const options = { ...authCookieOptions, path: '/' }
const name = (flow: Flow) => `syponex-auth-${flow}`

export async function readChallenge(flow: Flow) {
  const value = (await cookies()).get(name(flow))?.value
  const email = emailField.safeParse(value)
  return email.success ? email.data : null
}

export async function saveChallenge(flow: Flow, email: string) {
  (await cookies()).set(name(flow), email, { ...options, maxAge: 3600 })
}

export async function clearChallenge(flow: Flow) {
  (await cookies()).set(name(flow), '', { ...options, maxAge: 0 })
}

export function maskChallengeEmail(email: string) {
  const [local, domain] = email.split('@')
  return `${local[0]}•••@${domain}`
}
