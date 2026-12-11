create or replace function is_admin() returns boolean language sql security definer stable set search_path=public as
$$ select exists(select 1 from admin_profiles where user_id=auth.uid() and active) $$;
alter table faculties enable row level security;alter table doctors enable row level security;alter table university_settings enable row level security;
alter table admin_profiles enable row level security;alter table page_views enable row level security;
create policy "public read faculties" on faculties for select using(true);
create policy "admin faculties" on faculties for all using(is_admin()) with check(is_admin());
create policy "public read published" on doctors for select using(published or is_admin());
create policy "admin doctors" on doctors for all using(is_admin()) with check(is_admin());
create policy "public read settings" on university_settings for select using(true);
create policy "admin settings" on university_settings for update using(is_admin()) with check(is_admin());
create policy "own admin row" on admin_profiles for select using(user_id=auth.uid() or is_admin());
create policy "admin manage admins" on admin_profiles for all using(is_admin()) with check(is_admin());
-- الزوار: يمكن لأي أحد إضافة مشاهدة فقط، ولا يقرأها إلا المشرف
create policy "anyone insert view" on page_views for insert with check(true);
create policy "admin read views" on page_views for select using(is_admin());
-- التخزين
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values
('doctor-photos','doctor-photos',true,2097152,array['image/png','image/jpeg','image/webp']),
('doctor-cvs','doctor-cvs',true,10485760,array['application/pdf']),
('university-assets','university-assets',true,3145728,array['image/png','image/jpeg','image/svg+xml','image/webp']);
create policy "admin upload" on storage.objects for insert with check(bucket_id in('doctor-photos','doctor-cvs','university-assets') and is_admin());
create policy "admin update" on storage.objects for update using(bucket_id in('doctor-photos','doctor-cvs','university-assets') and is_admin());
create policy "admin delete" on storage.objects for delete using(bucket_id in('doctor-photos','doctor-cvs','university-assets') and is_admin());
