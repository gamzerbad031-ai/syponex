'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitFundingRequest, checkFundingRequest } from '@/lib/wallet/onboarding'
import { Button } from '@/components/ui/button'

export function LiveFundingForm({status,verifyBank,banks}:{status:string|null;verifyBank:boolean;banks:{code:string;name:string}[]}) {
  const router=useRouter()
  const [busy,setBusy]=useState(false), [message,setMessage]=useState('')
  const checking=status==='pending' || status==='assigned'
  async function send(form:FormData) {
    setBusy(true)
    setMessage('')
    try {
      setMessage(await (checking?checkFundingRequest():submitFundingRequest(form)))
      router.refresh()
    } catch {setMessage('Could not confirm your request. Refresh the wallet to see its current status.')}
    finally {setBusy(false)}
  }
  const input='mt-1 block w-full rounded-lg border bg-background p-3'
  return <form action={send} className="grid gap-4">
    {checking ? <div className="rounded-xl bg-accent p-4"><h3 className="font-semibold">Account assignment in progress</h3><p className="mt-1 text-sm">Your bank name and transfer account will appear here after confirmation.</p></div> : <>
      {status==='retry' && <p className="text-sm">The previous request was unsuccessful. Check your details before resubmitting.</p>}
      {verifyBank && <><p className="text-sm">Use a Nigerian bank account in your name that is linked to your BVN.</p>
        <label>Bank<select required name="bank" className={input} defaultValue=""><option value="" disabled>Select bank</option>{banks.map(b=><option key={b.code} value={b.code}>{b.name}</option>)}</select></label>
        <label>Your existing bank account number<input required name="account" autoComplete="off" pattern="[0-9]{10}" maxLength={10} inputMode="numeric" className={input}/></label>
        <label>BVN<input required name="bvn" type="password" autoComplete="off" pattern="[0-9]{11}" maxLength={11} inputMode="numeric" className={input}/></label></>}
      <label className="flex items-start gap-3 text-sm"><input required name="consent" type="checkbox" className="mt-1"/>I authorise Syponex to send my name, email, phone{verifyBank?' and bank verification details':''} to Paystack to create my wallet funding account.</label>
    </>}
    {message && <p role="status" className="text-sm">{message}</p>}
    <Button disabled={busy || (!checking && verifyBank && !banks.length)}>{busy?'Please wait…':checking?'Check account status':'Request funding account'}</Button>
    {!checking && verifyBank && !banks.length && <p className="text-sm">The bank list could not be loaded. Refresh the wallet to try again.</p>}
  </form>
}
