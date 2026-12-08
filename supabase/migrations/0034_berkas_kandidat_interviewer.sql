-- Dokumen kandidat (CV, portofolio, formulir, psikotest, hasil tes skill) diunggah HC.
-- Interviewer kandidat tersebut dan pengaju FPK-nya juga boleh membukanya.
-- Berkas dikenali dari path unik yang disimpan di data kandidat (cands.data), bukan dari nama file.
create or replace function public.upload_kandidat(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and length(coalesce(p, '')) > 20 and exists (
    select 1 from cands c
    where position(p in c.data::text) > 0
      and (exists (select 1 from jsonb_array_elements(coalesce(c.data->'invites', '[]'::jsonb)) i,
                     jsonb_array_elements_text(coalesce(i->'iv', '[]'::jsonb)) v
                   where v = auth.uid()::text)
           or exists (select 1 from fpk f where f.id = c.data->>'fpkId' and f.owner = auth.uid())))
$$;
revoke execute on function public.upload_kandidat(text) from public, anon;
grant execute on function public.upload_kandidat(text) to authenticated;

drop policy if exists u_sel on public.uploads;
create policy u_sel on public.uploads for select to authenticated using (
  owner = (select auth.uid()) or (select auth.uid()) = any (viewers) or (select is_hc()) or public.upload_kandidat(path));
