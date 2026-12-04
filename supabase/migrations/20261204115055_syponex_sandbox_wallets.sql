create table public.sandbox_wallets (
  user_id uuid primary key references auth.users (id),
  created_at timestamptz not null default now()
);

create table public.sandbox_funding_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.sandbox_wallets (user_id),
  provider text not null check (provider in ('monnify', 'palmpay')),
  provider_account_reference text not null check (length(provider_account_reference) > 0),
  bank_name text not null,
  account_name text not null,
  account_number text not null check (account_number ~ '^[0-9]{10}$'),
  unique (provider, provider_account_reference, account_number),
  unique (provider, bank_name, account_number),
  unique (user_id, provider, id)
);

create table public.sandbox_wallet_deposits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  provider text not null,
  funding_account_id uuid not null,
  provider_transaction_reference text not null check (length(provider_transaction_reference) > 0),
  amount_kobo bigint not null check (amount_kobo > 0 and amount_kobo <= 1000000000000),
  created_at timestamptz not null default now(),
  foreign key (user_id, provider, funding_account_id)
    references public.sandbox_funding_accounts (user_id, provider, id),
  unique (provider, provider_transaction_reference)
);

create index sandbox_wallet_deposits_user_history
  on public.sandbox_wallet_deposits (user_id, created_at desc);
create index sandbox_wallet_deposits_funding_account
  on public.sandbox_wallet_deposits (user_id, provider, funding_account_id);

alter table public.sandbox_wallets enable row level security;
alter table public.sandbox_funding_accounts enable row level security;
alter table public.sandbox_wallet_deposits enable row level security;

revoke all on public.sandbox_wallets, public.sandbox_funding_accounts,
  public.sandbox_wallet_deposits from public, anon, authenticated, service_role;
grant select on public.sandbox_wallets, public.sandbox_funding_accounts,
  public.sandbox_wallet_deposits to authenticated, service_role;
grant insert (user_id) on public.sandbox_wallets to authenticated, service_role;
grant insert on public.sandbox_funding_accounts, public.sandbox_wallet_deposits to service_role;

create policy wallet_owner_read on public.sandbox_wallets
  for select to authenticated using (user_id = (select auth.uid()));
create policy wallet_owner_create on public.sandbox_wallets
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy funding_account_owner_read on public.sandbox_funding_accounts
  for select to authenticated using (user_id = (select auth.uid()));
create policy deposit_owner_read on public.sandbox_wallet_deposits
  for select to authenticated using (user_id = (select auth.uid()));

-- Deriving the balance from the ledger avoids a separate balance update.
create function public.sandbox_wallet_balance()
returns text
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce(sum(amount_kobo), 0)::text
  from public.sandbox_wallet_deposits
  where user_id = (select auth.uid());
$$;

revoke all on function public.sandbox_wallet_balance() from public, anon, authenticated, service_role;
grant execute on function public.sandbox_wallet_balance() to authenticated;
