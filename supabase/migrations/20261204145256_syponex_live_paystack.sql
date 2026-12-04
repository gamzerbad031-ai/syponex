create table public.live_wallets (
  user_id uuid primary key references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.live_funding_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.live_wallets(user_id),
  provider text not null check (provider = 'paystack'),
  provider_account_reference text not null unique,
  bank_name text not null,
  account_name text not null,
  account_number text not null check (account_number ~ '^[0-9]{10}$'),
  unique (provider_account_reference, account_number),
  unique (user_id, id)
);

create table public.live_wallet_deposits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  provider text not null check (provider = 'paystack'),
  funding_account_id uuid not null,
  provider_transaction_reference text not null unique,
  amount_kobo bigint not null check (amount_kobo > 0 and amount_kobo <= 1000000000000),
  created_at timestamptz not null default now(),
  foreign key (user_id, funding_account_id) references public.live_funding_accounts(user_id, id)
);

create index live_wallet_deposits_user_history on public.live_wallet_deposits(user_id, created_at desc);
create index live_wallet_deposits_funding on public.live_wallet_deposits(user_id, funding_account_id);

alter table public.live_wallets enable row level security;
alter table public.live_funding_accounts enable row level security;
alter table public.live_wallet_deposits enable row level security;

revoke all on public.live_wallets, public.live_funding_accounts, public.live_wallet_deposits
  from public, anon, authenticated, service_role;
grant select on public.live_wallets, public.live_funding_accounts, public.live_wallet_deposits
  to authenticated, service_role;
grant insert (user_id) on public.live_wallets to authenticated;
grant insert on public.live_funding_accounts, public.live_wallet_deposits to service_role;

create policy live_wallet_owner_read on public.live_wallets for select to authenticated
  using (user_id = (select auth.uid()));
create policy live_wallet_owner_create on public.live_wallets for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy live_funding_account_owner_read on public.live_funding_accounts for select to authenticated
  using (user_id = (select auth.uid()));
create policy live_deposit_owner_read on public.live_wallet_deposits for select to authenticated
  using (user_id = (select auth.uid()));

create function public.live_wallet_balance()
returns text
language sql stable security invoker
set search_path = ''
as $$
  select coalesce(sum(amount_kobo), 0)::text from public.live_wallet_deposits
  where user_id = (select auth.uid());
$$;
revoke all on function public.live_wallet_balance() from public, anon, authenticated, service_role;
grant execute on function public.live_wallet_balance() to authenticated;
