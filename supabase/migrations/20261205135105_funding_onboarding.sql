create table public.live_account_requests (
 user_id uuid primary key references public.live_wallets(user_id),
 customer_code text unique not null check(customer_code ~ '^CUS_[a-zA-Z0-9]+$'),
 email text not null, bank_slug text not null,
 status text not null check(status in ('pending','retry','assigned')),
 consent_at timestamptz not null default now()
);
alter table public.live_account_requests enable row level security;
revoke all on public.live_account_requests from public,anon,authenticated,service_role;
grant select(status,user_id) on public.live_account_requests to authenticated;
grant select,insert,update on public.live_account_requests to service_role;
create policy own_account_request on public.live_account_requests for select to authenticated using(user_id=(select auth.uid()));
create function public.claim_account_request(owner_id uuid, code text, address text, bank text)
returns boolean language plpgsql security definer set search_path='' as $$
declare claimed uuid;
begin
 if not exists(select from auth.users where id=owner_id and lower(email)=lower(address) and email_confirmed_at is not null and deleted_at is null) then raise exception 'Account mismatch'; end if;
 insert into public.live_account_requests(user_id,customer_code,email,bank_slug,status) values(owner_id,code,lower(address),bank,'pending')
 on conflict(user_id) do update set status='pending',consent_at=now() where live_account_requests.status='retry' and live_account_requests.customer_code=excluded.customer_code and live_account_requests.email=excluded.email and live_account_requests.bank_slug=excluded.bank_slug
 returning user_id into claimed;
 return claimed is not null;
end $$;
create function public.link_assigned_account(code text, bank text, title text, number_value text)
returns void language plpgsql security definer set search_path='' as $$
declare req public.live_account_requests;
begin
 select * into strict req from public.live_account_requests where customer_code=code for update;
 insert into public.live_funding_accounts(user_id,provider,provider_account_reference,bank_name,account_name,account_number) values(req.user_id,'paystack',code,bank,title,number_value) on conflict(user_id) do nothing;
 if not exists(select from public.live_funding_accounts where user_id=req.user_id and provider_account_reference=code and account_number=number_value) then raise exception 'Conflicting account assignment'; end if;
 update public.live_account_requests set status='assigned' where user_id=req.user_id;
end $$;
revoke all on function public.claim_account_request(uuid,text,text,text),public.link_assigned_account(text,text,text,text) from public,anon,authenticated,service_role;
grant execute on function public.claim_account_request(uuid,text,text,text),public.link_assigned_account(text,text,text,text) to service_role;
