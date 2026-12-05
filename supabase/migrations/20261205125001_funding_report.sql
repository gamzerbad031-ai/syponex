create function public.staff_funding_report(start_day date,end_day date)
returns table(day date, deposits bigint, wallets bigint, amount_kobo text)
language plpgsql stable security definer set search_path='' as $$
begin
 perform public.require_syponex_admin();
 if start_day is null or end_day is null or end_day<start_day or end_day-start_day>365 then raise exception 'Choose up to 366 days'; end if;
 return query select (d.created_at at time zone 'Africa/Lagos')::date, count(*), count(distinct d.user_id),sum(d.amount_kobo)::text
 from public.live_wallet_deposits d where d.created_at >= (start_day::timestamp at time zone 'Africa/Lagos')
 and d.created_at < ((end_day+1)::timestamp at time zone 'Africa/Lagos')
 group by 1 order by 1 desc;
end $$;
revoke all on function public.staff_funding_report(date,date) from public,anon,authenticated;
grant execute on function public.staff_funding_report(date,date) to authenticated;
