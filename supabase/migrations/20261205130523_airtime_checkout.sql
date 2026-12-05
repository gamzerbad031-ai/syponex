create table public.airtime_orders(
 id uuid primary key, user_id uuid not null references public.live_wallets(user_id),
 reference text not null unique, recipient text not null check(recipient ~ '^0[789][01][0-9]{8}$'),
 sku text not null, face_naira integer not null check(face_naira between 50 and 50000),
 charge_kobo bigint not null check(charge_kobo>0),
 status text not null default 'pending' check(status in ('pending','delivered','reversed')),
 provider_id text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index airtime_history on public.airtime_orders(user_id,created_at desc);
alter table public.airtime_orders enable row level security;
revoke all on public.airtime_orders from public,anon,authenticated,service_role;
grant select on public.airtime_orders to authenticated,service_role;
create policy own_airtime on public.airtime_orders for select to authenticated using(user_id=(select auth.uid()));
create or replace function public.live_wallet_balance() returns text language sql stable security invoker set search_path='' as $$
 select ((select coalesce(sum(amount_kobo),0) from public.live_wallet_deposits where user_id=auth.uid()) -
 (select coalesce(sum(charge_kobo),0) from public.airtime_orders where user_id=auth.uid() and status<>'reversed'))::text;
$$;
create function public.reserve_airtime(owner_id uuid,order_id uuid,product text,phone text,quoted bigint)
returns boolean language plpgsql security definer set search_path='' as $$
declare existing public.airtime_orders; rate public.service_rates; funds numeric; face integer;
begin
 perform 1 from public.live_wallets where user_id=owner_id for update;
 if not found then raise exception 'Wallet unavailable'; end if;
 select * into existing from public.airtime_orders where id=order_id;
 if found then
   if existing.user_id<>owner_id or existing.sku<>product or existing.recipient<>phone or existing.charge_kobo<>quoted then raise exception 'Order mismatch'; end if;
   return false;
 end if;
 if product !~ '^mtn-airtime-[1-9][0-9]{1,4}$' then raise exception 'Product unavailable'; end if;
 face:=split_part(product,'-',3)::integer;
 select * into rate from public.service_rates where sku=product and category='airtime' and published for share;
 if not found or rate.retail_kobo<>quoted or rate.retail_kobo<=0 then raise exception 'Price changed'; end if;
 select (select coalesce(sum(amount_kobo),0) from public.live_wallet_deposits where user_id=owner_id) -
 (select coalesce(sum(charge_kobo),0) from public.airtime_orders where user_id=owner_id and status<>'reversed') into funds;
 if funds<quoted then raise exception 'Insufficient balance'; end if;
 insert into public.airtime_orders(id,user_id,reference,recipient,sku,face_naira,charge_kobo) values(order_id,owner_id,to_char(now() at time zone 'Africa/Lagos','YYYYMMDDHH24MI')||replace(order_id::text,'-',''),phone,product,face,quoted);
 return true;
end $$;
create function public.settle_airtime(order_id uuid,outcome text,supplier_ref text)
returns void language plpgsql security definer set search_path='' as $$
begin
 if outcome not in ('delivered','reversed') or nullif(supplier_ref,'') is null then raise exception 'Invalid confirmation'; end if;
 update public.airtime_orders set status=outcome,provider_id=supplier_ref,updated_at=now() where id=order_id and status='pending';
end $$;
revoke all on function public.reserve_airtime(uuid,uuid,text,text,bigint),public.settle_airtime(uuid,text,text) from public,anon,authenticated,service_role;
grant execute on function public.reserve_airtime(uuid,uuid,text,text,bigint),public.settle_airtime(uuid,text,text) to service_role;
create function public.staff_airtime_orders(lookup text default '') returns setof public.airtime_orders language plpgsql stable security definer set search_path='' as $$
begin perform public.require_syponex_admin(); return query select o.* from public.airtime_orders o where lookup='' or lookup in (o.id::text,o.reference,o.recipient,o.provider_id) order by o.created_at desc limit 50; end $$;
revoke all on function public.staff_airtime_orders(text) from public,anon,authenticated;
grant execute on function public.staff_airtime_orders(text) to authenticated;
