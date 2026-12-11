create extension if not exists pg_trgm;
create table faculties(id uuid primary key default gen_random_uuid(),name_ar text not null,name_en text,created_at timestamptz default now());
create table doctors(id uuid primary key default gen_random_uuid(),name_ar text not null check(length(name_ar) between 2 and 150),name_en text,title text,
 faculty_id uuid references faculties(id) on delete set null,department text,specialization text,specialization_detail text,bio text,
 photo_url text,cv_url text,email text,website text,linkedin text,sections jsonb not null default '{}',published boolean not null default false,created_at timestamptz default now(),
 search text generated always as (translate(lower(coalesce(name_ar,'')||' '||coalesce(name_en,'')||' '||coalesce(title,'')||' '||coalesce(department,'')||' '||coalesce(specialization,'')||' '||coalesce(specialization_detail,'')),'أإآةى','اااهي')) stored);
create index doctors_search_trgm on doctors using gin(search gin_trgm_ops);
create index doctors_pub on doctors(published,created_at desc);
create table university_settings(id int primary key default 1 check(id=1),name_ar text default 'جامعة البطانة',name_en text default 'University of Butana',logo_url text,
 wm_opacity real default .06 check(wm_opacity between 0 and 1),wm_size int default 60,wm_pos text default 'center',email text,phone text);
insert into university_settings(id) values(1);
create table admin_profiles(user_id uuid primary key references auth.users on delete cascade,role text default 'admin',active boolean default true);
create table page_views(id bigserial primary key,visitor_id text not null check(length(visitor_id)<=64),session_id text check(length(session_id)<=64),
 page text not null check(page in('home','doctor')),doctor_id uuid references doctors(id) on delete cascade,created_at timestamptz default now());
create index page_views_time on page_views(created_at desc);
