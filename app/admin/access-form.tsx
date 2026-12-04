'use client'

import { useActionState } from 'react'
import { staffAccess } from './access'

export function StaffAccess({ mode }: { mode: 'login' | 'verify' | 'enrol' | 'logout' }) {
  const [state, submit, pending] = useActionState(staffAccess, { message: '' })
  const action = state.factor ? 'verify' : mode
  return <form action={submit} className="grid max-w-sm gap-4">
    <input type="hidden" name="action" value={action} />
    {action === 'login' && <>
      <label>Staff email<input required type="email" name="email" autoComplete="username" className="mt-1 w-full rounded-md border p-2" /></label>
      <label>Password<input required type="password" name="password" autoComplete="current-password" className="mt-1 w-full rounded-md border p-2" /></label>
    </>}
    {state.message && <p role="status">{state.message}</p>}
    {state.qr && <img src={state.qr} width="180" height="180" alt="Authenticator setup QR code" />}
    {action === 'verify' && <>
      <input type="hidden" name="factor" value={state.factor ?? ''} />
      <label>Authenticator code<input required pattern="[0-9]{6}" name="code" autoComplete="one-time-code" inputMode="numeric" className="mt-1 w-full rounded-md border p-2" /></label>
    </>}
    <button disabled={pending} className="w-fit rounded-md bg-primary px-4 py-2 text-primary-foreground">{ {login:'Sign in', verify:'Verify code', enrol:'Set up authenticator', logout:'Sign out'}[action] }</button>
  </form>
}
