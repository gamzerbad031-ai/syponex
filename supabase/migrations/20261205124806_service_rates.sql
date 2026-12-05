create table public.service_rates(
 sku text primary key check(sku ~ '^[a-z0-9_-]{2,64}$'),
 category text not null check(category in ('data','airtime','electricity','cable-tv','education','internet')),
 label text not null check(length(trim(label)) between 2 and 100),
 cost_kobo bigint not null check(cost_kobo between 0 and 100000000000),
 retail_kobo bigint not null check(retail_kobo between cost_kobo and 100000000000),
 agent_kobo bigint not null check(agent_kobo between cost_kobo and retail_kobo),
 merchant_kobo bigint not null check(merchant_kobo between cost_kobo and retail_kobo),
 published boolean not null, public_price boolean not null
);
alter table public.service_rates enable row level security;
revoke all on public.service_rates from public,anon,authenticated;
create function public.published_rates() returns table(sku text,category text,label text,price_kobo bigint) language sql stable security definer set search_path='' as $$
 select r.sku,r.category,r.label,r.retail_kobo from public.service_rates r where r.published and (r.public_price or auth.uid() is not null) order by r.category,r.label;
$$;
create function public.staff_rate_cards() returns setof public.service_rates language plpgsql stable security definer set search_path='' as $$
begin perform public.require_syponex_admin(); return query select r.* from public.service_rates r order by category,label; end $$;
create function public.save_rate_card(product text,group_name text,title text,cost bigint,retail bigint,agent bigint,merchant bigint,enabled boolean,show_public boolean) returns void language plpgsql security definer set search_path='' as $$
declare previous public.service_rates; updated public.service_rates;
begin
 perform public.require_syponex_admin();
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(product,0));
 select * into previous from public.service_rates where sku=product;
 insert into public.service_rates values(product,group_name,trim(title),cost,retail,agent,merchant,enabled,show_public)
 on conflict(sku) do update set category=excluded.category,label=excluded.label,cost_kobo=excluded.cost_kobo,retail_kobo=excluded.retail_kobo,agent_kobo=excluded.agent_kobo,merchant_kobo=excluded.merchant_kobo,published=excluded.published,public_price=excluded.public_price returning * into updated;
 insert into public.operation_history(actor,outcome,details) values(auth.uid(),'Rate card saved',jsonb_build_object('before',to_jsonb(previous),'after',to_jsonb(updated)));
end $$;
revoke all on function public.staff_rate_cards(),public.save_rate_card(text,text,text,bigint,bigint,bigint,bigint,boolean,boolean),public.published_rates() from public,anon,authenticated;
grant execute on function public.staff_rate_cards(),public.save_rate_card(text,text,text,bigint,bigint,bigint,bigint,boolean,boolean) to authenticated;
grant execute on function public.published_rates() to anon,authenticated;
