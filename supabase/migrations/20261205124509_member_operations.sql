create table public.platform_members(
 user_id uuid primary key references auth.users on delete cascade,
 code text not null unique default ('SYP-' || upper(left(replace(gen_random_uuid()::text,'-',''),20))),
 invited_by uuid references public.platform_members on delete set null check(invited_by<>user_id)
);
create index platform_inviter on public.platform_members(invited_by);
create table public.programme_terms(
 id boolean primary key default true check(id), agent_fee integer not null default 1000 check(agent_fee between 0 and 100000),
 merchant_fee integer not null default 5000 check(merchant_fee between 0 and 500000),
 reward integer not null default 50 check(reward between 0 and 10000),
 threshold integer not null default 5000 check(threshold>0 and reward<=threshold),
 announcement text not null default '' check(length(announcement)<=500)
);
insert into public.programme_terms default values;
create table public.member_requests(
 id uuid primary key, user_id uuid not null references auth.users on delete cascade,
 category text not null check(category in ('Support','Agent','Merchant')),
 details text not null check(length(trim(details)) between 5 and 1500),
 status text not null default 'Pending' check(status in ('Pending','Approved','Declined','Resolved')),
 response text, quoted_fee integer not null, created_at timestamptz not null default now()
);
create unique index one_open_application on public.member_requests(user_id,category) where category<>'Support' and status in ('Pending','Approved');
create index request_history on public.member_requests(user_id,created_at desc);
create table public.operation_history(
 id bigint generated always as identity primary key, request_id uuid references public.member_requests on delete set null,
 actor uuid not null, outcome text not null, details jsonb not null, created_at timestamptz not null default now()
);
alter table public.platform_members enable row level security;
alter table public.member_requests enable row level security;
alter table public.programme_terms enable row level security;
alter table public.operation_history enable row level security;
revoke all on public.platform_members,public.member_requests,public.programme_terms,public.operation_history from public,anon,authenticated;
grant select on public.platform_members,public.member_requests,public.programme_terms to authenticated;
grant insert(id,user_id,category,details) on public.member_requests to authenticated;
create policy own_member on public.platform_members for select to authenticated using(user_id=(select auth.uid()));
create policy own_requests on public.member_requests for select to authenticated using(user_id=(select auth.uid()));
create policy new_request on public.member_requests for insert to authenticated with check(user_id=(select auth.uid()));
create policy read_terms on public.programme_terms for select to authenticated using(true);

create function public.capture_member() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.platform_members(user_id,invited_by) values(new.id,(select user_id from public.platform_members where code=upper(trim(new.raw_user_meta_data->>'referral'))));
 return new;
end $$;
create trigger capture_member after insert on auth.users for each row execute function public.capture_member();
insert into public.platform_members(user_id) select id from auth.users where deleted_at is null on conflict do nothing;
create function public.quote_fee() returns trigger language plpgsql security definer set search_path='' as $$
begin
 select case new.category when 'Agent' then agent_fee when 'Merchant' then merchant_fee else 0 end into new.quoted_fee from public.programme_terms where id;
 return new;
end $$;
create trigger quote_fee before insert on public.member_requests for each row execute function public.quote_fee();
create function public.valid_referral(candidate text) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select from public.platform_members where code=upper(trim(candidate)));
$$;
create function public.my_verified_referrals() returns bigint language sql stable security definer set search_path='' as $$
 select count(*) from public.platform_members m join auth.users u on u.id=m.user_id where m.invited_by=auth.uid() and u.email_confirmed_at is not null and u.deleted_at is null;
$$;
create function public.require_syponex_admin() returns void language plpgsql stable security definer set search_path='' as $$
begin
 if auth.jwt()->>'aal' is distinct from 'aal2' or not exists(select from auth.users where id=auth.uid() and raw_app_meta_data->>'role'='super_admin' and email_confirmed_at is not null and deleted_at is null and (banned_until is null or banned_until<=now())) then raise insufficient_privilege; end if;
end $$;
create function public.review_member_request(request_id uuid,decision text,reply text) returns void language plpgsql security definer set search_path='' as $$
declare item public.member_requests;
begin
 perform public.require_syponex_admin();
 select * into strict item from public.member_requests where id=request_id for update;
 if item.status=decision and item.response=trim(reply) then return; end if;
 if item.status<>'Pending' or decision is null or (item.category='Support' and decision<>'Resolved') or (item.category<>'Support' and decision not in ('Approved','Declined')) or reply is null or length(trim(reply)) not between 3 and 800 then raise exception 'Invalid review'; end if;
 update public.member_requests set status=decision,response=trim(reply) where id=request_id;
 insert into public.operation_history(request_id,actor,outcome,details) values(item.id,auth.uid(),decision,jsonb_build_object('reply',trim(reply)));
end $$;
create function public.save_programme_terms(agent integer,merchant integer,bonus integer,minimum_spend integer,notice text) returns void language plpgsql security definer set search_path='' as $$
declare old public.programme_terms; updated public.programme_terms;
begin
 perform public.require_syponex_admin();
 select * into strict old from public.programme_terms for update;
 update public.programme_terms set agent_fee=agent,merchant_fee=merchant,reward=bonus,threshold=minimum_spend,announcement=trim(notice) where id returning * into updated;
 if updated is distinct from old then insert into public.operation_history(actor,outcome,details) values(auth.uid(),'Settings published',jsonb_build_object('before',to_jsonb(old),'after',to_jsonb(updated))); end if;
end $$;
create function public.member_operations(lookup text default '',page_number integer default 0) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare term text:=lower(trim(lookup));
begin
 perform public.require_syponex_admin();
 return jsonb_build_object(
 'customers',(select coalesce(jsonb_agg(to_jsonb(c)),'[]') from (
 select u.email,u.id,m.code,u.raw_user_meta_data->>'phone' as phone,(select count(*) from public.platform_members i where i.invited_by=u.id) as invitations
 from auth.users u join public.platform_members m on m.user_id=u.id where term<>'' and
 (lower(u.email)=term or u.id::text=term or lower(m.code)=term or u.raw_user_meta_data->>'phone'=term or exists(select from public.live_funding_accounts a where a.user_id=u.id and a.account_number=term)) limit 20) c),
 'requests',(select coalesce(jsonb_agg(to_jsonb(s) order by created_at desc,id desc),'[]') from
 (select r.*,u.email from public.member_requests r join auth.users u on u.id=r.user_id where term='' or lower(u.email)=term or r.user_id::text=term or r.id::text=term order by r.created_at desc,r.id desc limit 25 offset greatest(0,least(page_number,100000))*25) s),
 'history',(select coalesce(jsonb_agg(to_jsonb(h) order by id desc),'[]') from
 (select a.id,a.created_at,a.outcome,a.request_id,u.email as reviewer from public.operation_history a left join auth.users u on u.id=a.actor order by a.id desc limit 20) h));
end $$;
revoke all on function public.capture_member(),public.quote_fee(),public.require_syponex_admin(),public.valid_referral(text),public.my_verified_referrals(),public.save_programme_terms(integer,integer,integer,integer,text),public.member_operations(text,integer),public.review_member_request(uuid,text,text) from public,anon,authenticated;
grant execute on function public.valid_referral(text) to anon,authenticated;
grant execute on function public.my_verified_referrals(),public.save_programme_terms(integer,integer,integer,integer,text),public.member_operations(text,integer),public.review_member_request(uuid,text,text) to authenticated;
