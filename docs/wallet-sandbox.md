# Syponex sandbox wallet

One signed-in user has one sandbox wallet. Paystack, Monnify and PalmPay can each supply bank accounts linked to that wallet. The balance is calculated from deposits in integer kobo. The database rejects duplicate transaction references from the same provider and prevents a deposit from being linked to another user's funding account.

The wallet, funding accounts and ledger are sandbox tables. The application provisions Paystack test accounts when configured. Webhook crediting and the Monnify and PalmPay integrations are pending. The wallet opens at ₦0.00 and creates its database row on the user's first wallet or dashboard visit.

## Paystack sandbox

In Vercel set these variables as **Secrets** for **Preview** only, then redeploy:

- `PAYSTACK_SECRET_KEY` — the Paystack test secret key starting with `sk_test_`.
- `SUPABASE_SECRET_KEY` — the server-only secret key from the same sandbox Supabase project as `NEXT_PUBLIC_SUPABASE_URL`. It is required to save the provider-issued account while RLS prevents ordinary users from inserting funding accounts.

Use a dedicated merchant sandbox and a test Syponex profile with a Nigerian phone number. Open **Wallet → Create Paystack test account**. Verify the result is labelled as a test account and persists on reload. No production key is accepted by the provisioning code. Automatic crediting requires a future verified webhook endpoint.

[Paystack Dedicated Virtual Accounts](https://paystack.com/docs/payments/dedicated-virtual-accounts/)

## Monnify

1. Sign in to the merchant dashboard, select Sandbox, and locate the API Key, Secret Key and Contract Code.
2. Keep those values server-side. The integration uses a sandbox access token and the Customer Reserved Accounts API. The actual bank options depend on the merchant's available banks.
3. Connect a sandbox transaction webhook after the Syponex endpoint exists. Verify the signature and confirm the transaction directly with Monnify before recording a deposit.

- [Customer Reserved Accounts](https://developers.monnify.com/docs/collections/recurring-payments/reserved-accounts)
- [Webhooks](https://developers.monnify.com/docs/webhooks)
- [Verify transactions](https://developers.monnify.com/docs/collections/manage-payments/verify-transactions)

## PalmPay

1. Open the PalmPay merchant platform and request access to the Nigeria Virtual Account product and test environment.
2. Obtain the merchant application credentials and follow PalmPay's key registration instructions. Upload the merchant public key to PalmPay and retain the private key in a server-side secret.
3. Use PalmPay-issued test identities if required. Confirm the account assignment and payment notification contract for the product before connecting the provider.

- [Virtual Account product](https://docs.palmpay.com/en/value-added-services-virtual-account-va-instruction)
- [Merchant key setup](https://docs.palmpay.com/en/basics-of-access-generate-a-private-key)

## Acceptance test for the provider integrations

Use a verified test user. Provision collection accounts and simulate one deposit per provider. Replay each notification and confirm each transfer appears once and credits the same wallet. Sign in as a second user and confirm neither funding details nor deposits are visible. A production ledger and provider-approved onboarding are separate from this sandbox.
