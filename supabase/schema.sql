-- Lesson timetable for MathWise tutor admin.
-- Run this in the Supabase SQL editor if the lessons table is missing.

create extension if not exists pgcrypto;

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  tutor_id text not null,
  student_name text not null,
  year text not null,
  lesson_date date not null,
  start_time time not null,
  duration_minutes integer not null default 60,
  session_type text not null check (session_type in ('Online', 'In person')),
  suburb text,
  status text not null default 'scheduled'
    check (status in ('scheduled', 'happened', 'cancelled', 'no-show')),
  topics text,
  homework text,
  progress text,
  notes text,
  follow_up boolean not null default false,
  confirmed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists lessons_date_idx on public.lessons (lesson_date);
create index if not exists lessons_tutor_date_idx on public.lessons (tutor_id, lesson_date);

alter table public.lessons enable row level security;

revoke all on table public.lessons from anon, authenticated;
