begin;
create extension if not exists pg_cron;
create extension if not exists pg_net;
create table if not exists public.original_shop_schedule(id int primary key check(id=1),nonce uuid not null default gen_random_uuid());
alter table public.original_shop_schedule enable row level security;
revoke all on public.original_shop_schedule from public,anon,authenticated;
grant select on public.original_shop_schedule to service_role;
insert into public.original_shop_schedule(id) values (1) on conflict do nothing;
select cron.schedule('original-shop-close','30,35 13 * * *',$$
 select net.http_post(
 url:='https://tzmmqezyghnigtvvyykw.supabase.co/functions/v1/original-shop/api/close',
 headers:=jsonb_build_object('Content-Type','application/json','X-Original-Cron',nonce::text),
 body:='{}'::jsonb,timeout_milliseconds:=30000)
 from public.original_shop_schedule where id=1;
$$);
commit;
