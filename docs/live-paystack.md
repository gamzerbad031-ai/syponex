# Live Paystack funding

Production uses the live wallet tables. Preview and local development keep using
the sandbox. Account creation requires a verified Syponex email and the full
name and Nigerian phone saved in the profile. Paystack controls account
eligibility. This release uses Paystack's multi-step issue-account API and
does not collect BVN, NIN or bank identity details. If Paystack requires an
identity validation step for this merchant or customer, complete the
provider-approved workflow before enabling live account issuance.

## Production setup

1. Apply the live wallet migration to the Supabase project used by Vercel Production.
2. In Production only, set `PAYSTACK_SECRET_KEY` to the merchant's live secret key
   and `SUPABASE_SECRET_KEY` to the server-only key for the same Supabase project.
   Confirm `NEXT_PUBLIC_SUPABASE_URL` and the publishable key point to that project.
3. Set `PAYSTACK_LIVE_BANK_SLUG` to a live provider slug enabled for this merchant.
4. Deploy with account issuance disabled. In the live Paystack dashboard set
   the webhook to `https://syponex.com.ng/api/paystack/webhook`.
   If using Paystack's timestamped signing header, also configure
   `PAYSTACK_WEBHOOK_SECRET` with the live signing secret. Without it this
   endpoint accepts the legacy HMAC header signed with the live API key.
5. Confirm live account eligibility, webhook configuration and operational
   access. Then enable `PAYSTACK_LIVE_DVA_ENABLED=true` in Production and redeploy.
   Sign in with an eligible profile and select **Wallet → Get bank transfer account**.

Matched transfers credit the gross NGN amount Paystack verifies, in integer
kobo. Account creation never credits a wallet. Deposits are deduplicated by
Paystack transaction reference. A webhook for an unmatched account is rejected
so the event can be retried after the account is linked. Monitor unmatched
events in provider delivery logs while reconciliation tools are being built.
This release covers inbound bank transfers. Purchases, withdrawals, reversals,
fee accounting and manual adjustments require further ledger work.

## Staff portal

Add admin.syponex.com.ng to the same Vercel Production project and configure the
DNS record shown by Vercel. The root of that host serves the staff login.
The customer site's /admin path returns 404. Designate a confirmed staff user
through trusted Supabase app metadata (role: super_admin). Staff sign in on the
admin host and enrol or challenge an authenticator before reading live data.
The portal supports exact Paystack reference lookup and recent confirmed deposits.
