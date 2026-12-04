create function public.staff_wallet_overview(deposit_reference text default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if (auth.jwt()->>'aal') is distinct from 'aal2' or not exists (
    select 1 from auth.users where id = auth.uid() and email_confirmed_at is not null
    and deleted_at is null and raw_app_meta_data->>'role' = 'super_admin'
    and (banned_until is null or banned_until <= now())
  ) then
    raise insufficient_privilege using message = 'Verified staff session required';
  end if;
  return jsonb_build_object(
    'wallets', (select count(*) from public.live_wallets),
    'accounts', (select count(*) from public.live_funding_accounts),
    'volume', (select coalesce(sum(amount_kobo), 0)::text from public.live_wallet_deposits),
    'deposits', (select coalesce(jsonb_agg(to_jsonb(d) order by created_at desc, id desc), '[]'::jsonb)
      from (select id, user_id, provider_transaction_reference, amount_kobo, created_at
        from public.live_wallet_deposits where deposit_reference is null or provider_transaction_reference = deposit_reference
        order by created_at desc, id desc limit 25) d)
  );
end;
$$;
revoke all on function public.staff_wallet_overview(text) from public, anon, authenticated, service_role;
grant execute on function public.staff_wallet_overview(text) to authenticated;
