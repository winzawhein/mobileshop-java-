begin;
create table if not exists original_shops(
 id uuid primary key default gen_random_uuid(), name text not null,enabled boolean not null default true,
 valid_until date,plan text not null default 'Free',features jsonb not null default '{}',
 staff_limit int not null default 5 check(staff_limit between 0 and 500),
 device_limit int not null default 5 check(device_limit between 1 and 500),
 revision bigint not null default 0,reminder date);
create table if not exists original_members(
 id uuid primary key references auth.users,shop uuid not null references original_shops,
 login text not null,name text not null,role text not null check(role in ('manager','staff')),
 enabled boolean not null default true,admin_blocked boolean not null default false,legacy boolean not null default false);
do $$begin
 if not exists(select from original_shops) then
 insert into original_shops(id,name,enabled,valid_until,features,plan)
 select id,name,enabled,valid_until,coalesce(features,'{}'),coalesce(plan,'Free') from ff_shops;
 insert into original_members(id,shop,login,name,role,enabled,admin_blocked,legacy)
 select id,shop,login,name,role,enabled,coalesce(admin_blocked,false),true from ff_members;
 end if;
end$$;
alter table original_shop_documents drop constraint if exists original_shop_documents_shop_fkey,
 add constraint original_shop_documents_shop_fkey foreign key(shop) references original_shops;
alter table original_shop_devices drop constraint if exists original_shop_devices_member_fkey,
 add constraint original_shop_devices_member_fkey foreign key(member) references original_members on delete cascade;
alter table original_shop_devices add column if not exists install text;
create table if not exists original_config(id int primary key check(id=1),revision int not null default 0,config jsonb not null);
insert into original_config values(1,0,'{"name":"FAST FIX","color":"#492c76","button":"#f4e5a2","radius":12,"font":14,"prices":[15000,40000,150000],"wallets":[],"latest":0,"minimum":0}') on conflict do nothing;
create table if not exists original_sessions(install text primary key,shop uuid references original_shops,member uuid references original_members, sid uuid unique, touched timestamptz default now());
create table if not exists original_payments(id uuid primary key default gen_random_uuid(),shop uuid references original_shops,member uuid references original_members,months int not null,amount bigint not null,wallet text not null,proof text not null,status text not null default 'pending',created timestamptz default now(),reviewer uuid,reviewed timestamptz);
create unique index if not exists original_one_pending on original_payments(shop) where status='pending';
create table if not exists original_admin_log(id bigint generated always as identity primary key,actor uuid,action text,shop uuid,at timestamptz default now());
do $$declare t text;begin
 foreach t in array array['original_shops','original_members','original_sessions','original_config','original_payments','original_admin_log'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from public,anon,authenticated',t);
 execute format('grant all on public.%I to service_role',t);
 end loop;
end$$;
create or replace function original_limit() returns trigger language plpgsql set search_path=public as $$
declare s original_shops;
begin
 select * into s from original_shops where id=new.shop for update;
 if tg_table_name='original_sessions' then
  if (select count(*) from original_sessions where shop=s.id and install<>new.install)>=s.device_limit then raise exception 'device_limit';end if;
 elsif new.role='staff' and new.enabled and not new.admin_blocked then
  if (select count(*) from original_members where shop=s.id and role='staff' and enabled and not admin_blocked and id<>new.id)>=s.staff_limit then raise exception 'staff_limit';end if;
 end if;return new;
end$$;
create or replace trigger original_devices_check before insert or update of shop on original_sessions for each row execute function original_limit();
create or replace trigger original_staff_check before insert or update of enabled,admin_blocked on original_members for each row execute function original_limit();
create or replace function original_review(payment uuid,admin_id uuid,ok boolean) returns uuid language plpgsql set search_path=public as $$
declare p original_payments; today date:=(now() at time zone 'Asia/Yangon')::date;
begin
 update original_payments set status=case when ok then 'approved' else 'rejected' end,reviewer=admin_id,reviewed=now()
 where id=payment and status='pending' returning * into p;
 if not found then raise exception 'conflict';end if;
 if ok then update original_shops set valid_until=(greatest(today,valid_until+1)+make_interval(months=>p.months))::date-1,
 plan=case p.months when 1 then 'Basic' when 3 then 'Pro' else 'Premium' end,revision=revision+1,reminder=null where id=p.shop;end if;
 return p.shop;
end$$;
revoke execute on function original_review(uuid,uuid,boolean) from public,anon,authenticated;
grant execute on function original_review(uuid,uuid,boolean) to service_role;
commit;
