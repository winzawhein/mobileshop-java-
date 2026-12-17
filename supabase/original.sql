begin;
create table if not exists public.original_shop_documents(
 shop uuid primary key references public.ff_shops(id) on delete cascade,
 revision bigint not null default 0, doc jsonb not null default '{}'
);
create table if not exists public.original_shop_devices(
 token text primary key, member uuid not null references public.ff_members(id) on delete cascade,
 touched timestamptz not null default now()
);
alter table public.original_shop_documents enable row level security;
alter table public.original_shop_devices enable row level security;
revoke all on public.original_shop_documents,public.original_shop_devices from public,anon,authenticated;
grant all on public.original_shop_documents,public.original_shop_devices to service_role;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values ('original-shop','original-shop',false,320000,array['image/jpeg']) on conflict do nothing;
commit;
