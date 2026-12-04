import { cache } from 'react'
import { redirect } from 'next/navigation'
import { authClient } from './server'

export type AccountProfile = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
}

export const requireProfile = cache(async (): Promise<AccountProfile> => {
  const client = await authClient({ readOnly: true })
  const user = (await client?.auth.getUser())?.data.user

  if (!user?.email || !user.email_confirmed_at) redirect('/login')

  const { firstName, lastName, phone } = user.user_metadata
  return {
    id: user.id,
    firstName: typeof firstName === 'string' && firstName.trim() ? firstName : 'there',
    lastName: typeof lastName === 'string' ? lastName : '',
    email: user.email,
    phone: typeof phone === 'string' ? phone : '',
  }
})
