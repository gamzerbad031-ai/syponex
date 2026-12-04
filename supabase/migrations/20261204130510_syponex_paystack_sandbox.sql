alter table public.sandbox_funding_accounts
  drop constraint sandbox_funding_accounts_provider_check,
  add constraint sandbox_funding_accounts_provider_check
    check (provider in ('paystack', 'monnify', 'palmpay'));

create unique index sandbox_paystack_one_account_per_wallet
  on public.sandbox_funding_accounts (user_id)
  where provider = 'paystack';

create unique index sandbox_paystack_customer_owner
  on public.sandbox_funding_accounts (provider_account_reference)
  where provider = 'paystack';
