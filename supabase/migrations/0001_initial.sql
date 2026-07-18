create extension if not exists pgcrypto;

create type public.robot_status as enum ('draft', 'published');
create type public.inquiry_status as enum ('new', 'contacting', 'qualified', 'won', 'lost');

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name_en text not null,
  name_zh text not null,
  created_at timestamptz not null default now()
);

create table public.robots (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  brand text not null,
  model text not null,
  category_id uuid not null references public.categories(id) on delete restrict,
  name_en text not null default '',
  name_zh text not null default '',
  summary_en text not null default '',
  summary_zh text not null default '',
  description_en text not null default '',
  description_zh text not null default '',
  capabilities jsonb not null default '[]'::jsonb,
  use_cases jsonb not null default '[]'::jsonb,
  industries jsonb not null default '[]'::jsonb,
  specs jsonb not null default '[]'::jsonb,
  main_image_url text not null default '',
  gallery_urls jsonb not null default '[]'::jsonb,
  manufacturer_url text,
  status public.robot_status not null default 'draft',
  featured boolean not null default false,
  featured_order integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  robot_id uuid references public.robots(id) on delete set null,
  robot_name_snapshot text not null,
  robot_model_snapshot text not null,
  full_name text not null,
  company text not null,
  email text not null,
  phone text,
  country text not null,
  quantity_range text not null check (quantity_range in ('1', '2-5', '6-20', '21-50', '50+')),
  requirements text not null,
  status public.inquiry_status not null default 'new',
  internal_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger robots_touch_updated_at before update on public.robots
for each row execute function public.touch_updated_at();
create trigger inquiries_touch_updated_at before update on public.inquiries
for each row execute function public.touch_updated_at();

alter table public.categories enable row level security;
alter table public.robots enable row level security;
alter table public.inquiries enable row level security;

create policy "Public categories are readable" on public.categories for select using (true);
create policy "Published robots are readable" on public.robots for select using (status = 'published' or auth.role() = 'authenticated');
create policy "Admins manage categories" on public.categories for all to authenticated using (true) with check (true);
create policy "Admins manage robots" on public.robots for all to authenticated using (true) with check (true);
create policy "Admins manage inquiries" on public.inquiries for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('robot-images', 'robot-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Robot images are public" on storage.objects for select using (bucket_id = 'robot-images');
create policy "Admins upload robot images" on storage.objects for insert to authenticated with check (bucket_id = 'robot-images');
create policy "Admins update robot images" on storage.objects for update to authenticated using (bucket_id = 'robot-images');
create policy "Admins delete robot images" on storage.objects for delete to authenticated using (bucket_id = 'robot-images');
