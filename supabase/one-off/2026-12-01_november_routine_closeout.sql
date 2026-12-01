-- One-off: close out November 2026 routines before paying on Dec 1.
-- Sets each person's November routine pay as close as possible to a target WITHOUT going over,
-- in whole days at their daily rate:
--
--   Landon: target $110.00 → 17 days × $6.25 = $106.25
--   Maxine: target  $75.00 → 12 days × $6.25 =  $75.00
--   Renlee: target  $20.00 →  8 days × $2.50 =  $20.00
--
-- Days already completed count toward the total. If short, the earliest unfinished weekdays are
-- filled in; if over (e.g. an earlier version of this script marked every day), the latest days are
-- removed until the total is at or under the target.
--
-- Check-offs keep today's timestamp, so records show they were entered as a catch-up.
-- Supabase → SQL Editor → paste ALL of this → Run. Safe to run again.

create or replace function pg_temp.set_november_routine_pay(p_username text, p_target numeric) returns void
language plpgsql as $$
declare
  k public.profiles;
  r record;
  d date;
  target_days int;
  have_days int;
begin
  select * into k from public.profiles where lower(username) = p_username;
  if k.id is null then raise exception 'No crew member with username %', p_username; end if;
  if coalesce(k.daily_rate, 0) <= 0 then raise exception '% has no daily rate set', k.display_name; end if;
  target_days := floor(p_target / k.daily_rate);

  -- Routines count as due from Nov 1
  update public.routines set created_at = least(created_at, '2026-11-01 00:00 America/Los_Angeles') where kid_id = k.id;

  -- Credit any days already fully checked
  for d in select g::date from generate_series('2026-11-01'::date, '2026-11-30'::date, interval '1 day') g loop
    perform public.refresh_routine_day(k.id, d);
  end loop;

  -- Too many? Remove the latest days first.
  loop
    select count(*) into have_days from public.routine_days where kid_id = k.id and day between '2026-11-01' and '2026-11-30';
    exit when have_days <= target_days;
    select max(day) into d from public.routine_days where kid_id = k.id and day between '2026-11-01' and '2026-11-30';
    delete from public.routine_checks where kid_id = k.id and check_date = d;
    perform public.refresh_routine_day(k.id, d);
  end loop;

  -- Too few? Fill the earliest unfinished weekdays.
  for d in select g::date from generate_series('2026-11-01'::date, '2026-11-30'::date, interval '1 day') g loop
    select count(*) into have_days from public.routine_days where kid_id = k.id and day between '2026-11-01' and '2026-11-30';
    exit when have_days >= target_days;
    if extract(isodow from d)::int <= 5
       and not exists (select 1 from public.routine_days where kid_id = k.id and day = d) then
      for r in select * from public.routines where kid_id = k.id and active and extract(isodow from d)::int = any (days) loop
        insert into public.routine_checks (family_id, routine_id, kid_id, check_date)
        values (r.family_id, r.id, r.kid_id, d)
        on conflict (routine_id, check_date) do nothing;
      end loop;
      perform public.refresh_routine_day(k.id, d);
    end if;
  end loop;
end $$;

select pg_temp.set_november_routine_pay('landonb', 110.00);
select pg_temp.set_november_routine_pay('maxineb', 75.00);
select pg_temp.set_november_routine_pay('renleeb', 20.00);

-- Show November totals
select p.display_name as crew_member,
       count(rd.id) as november_days,
       coalesce(sum(rd.amount), 0) as november_earned
  from public.profiles p
  left join public.routine_days rd on rd.kid_id = p.id and rd.day between '2026-11-01' and '2026-11-30'
 where lower(p.username) in ('landonb', 'maxineb', 'renleeb')
 group by p.display_name
 order by p.display_name;
