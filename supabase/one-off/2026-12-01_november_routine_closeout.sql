-- One-off: close out November 2026 routines before paying on Dec 1.
--
--   Landon: every weekday in November marked complete (21 days × $6.25 = $131.25)
--   Maxine: enough weekdays marked complete to reach $75.00 for November
--           ($75 ÷ $6.25 = 12 days). Days she already completed count toward the 12;
--           the earliest unfinished weekdays are filled in first.
--
-- Check-offs keep today's timestamp, so records show they were entered as a catch-up.
-- Supabase → SQL Editor → paste ALL of this → Run. Safe to run again (it won't double-enter).

do $$
declare
  k public.profiles;
  r record;
  d date;
  target_days int;
  have_days int;
begin
  -- Routines must count as due from Nov 1
  update public.routines rt set created_at = least(rt.created_at, '2026-11-01 00:00 America/Los_Angeles')
    from public.profiles p
   where rt.kid_id = p.id and lower(p.username) in ('landonb', 'maxineb');

  -- ── Landon: every November weekday ──
  select * into k from public.profiles where lower(username) = 'landonb';
  if k.id is null then raise exception 'No crew member with username landonb'; end if;
  for d in select g::date from generate_series('2026-11-01'::date, '2026-11-30'::date, interval '1 day') g loop
    if extract(isodow from d)::int <= 5 then
      for r in select * from public.routines where kid_id = k.id and active and extract(isodow from d)::int = any (days) loop
        insert into public.routine_checks (family_id, routine_id, kid_id, check_date)
        values (r.family_id, r.id, r.kid_id, d)
        on conflict (routine_id, check_date) do nothing;
      end loop;
      perform public.refresh_routine_day(k.id, d);
    end if;
  end loop;

  -- ── Maxine: fill earliest weekdays until November reaches $75 ──
  select * into k from public.profiles where lower(username) = 'maxineb';
  if k.id is null then raise exception 'No crew member with username maxineb'; end if;
  if coalesce(k.daily_rate, 0) <= 0 then raise exception 'Maxine has no daily rate set'; end if;
  target_days := floor(75.00 / k.daily_rate);   -- 12 at $6.25

  -- make sure any days she already fully checked are credited
  for d in select g::date from generate_series('2026-11-01'::date, '2026-11-30'::date, interval '1 day') g loop
    perform public.refresh_routine_day(k.id, d);
  end loop;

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

-- Show November totals
select p.display_name as crew_member,
       count(rd.id) as november_days,
       coalesce(sum(rd.amount), 0) as november_earned
  from public.profiles p
  left join public.routine_days rd on rd.kid_id = p.id and rd.day between '2026-11-01' and '2026-11-30'
 where lower(p.username) in ('landonb', 'maxineb')
 group by p.display_name
 order by p.display_name;
