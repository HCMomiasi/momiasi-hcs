-- Fungsi HC (GA / LnD / TA) di profiles.data.fungsiHC menentukan siapa yang meng-approve tiap modul.
-- Hanya Super Admin yang boleh mengubahnya (termasuk untuk dirinya sendiri lewat kebijakan p_self).
create or replace function public.tg_fungsi_hc_guard() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (new.data->'fungsiHC') is distinct from (old.data->'fungsiHC') and not public.is_super() then
    raise exception 'Fungsi HC hanya diubah Super Admin' using errcode = '42501';
  end if;
  return new;
end $$;
drop trigger if exists fungsi_hc_guard on public.profiles;
create trigger fungsi_hc_guard before update of data on public.profiles for each row execute function public.tg_fungsi_hc_guard();
