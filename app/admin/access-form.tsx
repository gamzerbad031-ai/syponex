'use client'

import { useActionState } from 'react'
import { staffAccess } from './access'

export function StaffAccess({ mode }: { mode: 'login' | 'verify' | 'enrol' | 'logout' }) {
  const [state, submit, pending] = useActionState(staffAccess, { message: '' })
  const action = state.factor ? 'verify' : mode
  return <form action={submit} className="grid max-w-sm gap-4">
    <input type="hidden" name="action" value={action} />
    {action === 'login' && <>
      <label>Staff email<input required type="email" name="email" autoComplete="username" className="mt-2 w-full rounded-lg border border-[#bdcdc4] bg-white px-3 py-2.5 outline-emerald-700" /></label>
      <label>Password<input required type="password" name="password" autoComplete="current-password" className="mt-2 w-full rounded-lg border border-[#bdcdc4] bg-white px-3 py-2.5 outline-emerald-700" /></label>
    </>}
    {state.message && <p role="status">{state.message}</p>}
    {state.qr && <img src={state.qr} width="180" height="180" alt="Authenticator setup QR code" />}
    {action === 'verify' && <>
      <input type="hidden" name="factor" value={state.factor ?? ''} />
      <label>Authenticator code<input required pattern="[0-9]{6}" name="code" autoComplete="one-time-code" inputMode="numeric" className="mt-2 w-full rounded-lg border border-[#bdcdc4] bg-white px-3 py-2.5 outline-emerald-700" /></label>
    </>}
    <button disabled={pending} className={action === 'logout' ? 'rounded-lg border border-[#cddbd1] px-4 py-2 text-sm font-medium' : 'w-full rounded-lg bg-[#126341] px-4 py-3 font-semibold text-white disabled:opacity-60'}>{ {login:'Sign in', verify:'Verify code', enrol:'Set up authenticator', logout:'Sign out'}[action] }</button>
  </form>
}
