-- Users
create table profiles (
  id uuid references auth.users on delete cascade,
  role text,
  stage int,
  primary key (id)
);

-- Materials
create table materials (
  id bigint generated always as identity,
  title text,
  stage int,
  created_at timestamp default now()
);

-- Videos
create table videos (
  id bigint generated always as identity,
  title text,
  stage int,
  url text,
  created_at timestamp default now()
);

-- Schedule
create table schedule (
  id bigint generated always as identity,
  title text,
  stage int,
  lesson_date date
);
